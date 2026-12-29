import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {join} from 'node:path'
import {guides as sourceGuides} from '../src/field/guides.ts'
const root='.next/server/app'
const sitemap=readFileSync(join(root,'sitemap.xml.body'),'utf8')
const guides=readdirSync(join(root,'guide')).filter(file=>file.endsWith('.html'))
const sourceBySlug=new Map(sourceGuides.map(guide=>[guide.slug,guide]))
assert(guides.length>=6)
assert(!sitemap.includes('/results'))
const catalogue=readFileSync(join(root,'featured.html'),'utf8')
const covers=[...catalogue.matchAll(/<svg\b[^>]*data-guide-cover="([^"]+)"[^>]*>([\s\S]*?)<\/svg>/g)]
const coverSlugs=new Set(covers.map(match=>match[1]))
const coverBodies=new Set(covers.map(match=>match[2]))
assert.equal(covers.length,guides.length,'Each guide needs a cover in the directory')
assert.equal(coverSlugs.size,guides.length,'Duplicate/missing guide cover slug')
assert.equal(coverBodies.size,guides.length,'Duplicate cover artwork')
for(const file of guides){
 assert(coverSlugs.has(file.slice(0,-5)),`Missing guide cover: ${file}`)
 const html=readFileSync(join(root,'guide',file),'utf8')
 const path='/guide/'+file.slice(0,-5)
 const url='https://www.visualizer.wiki'+path
 const source=sourceBySlug.get(file.slice(0,-5))
 assert(source,`Missing source guide: ${file}`)
 assert(html.includes('rel="canonical" href="'+url+'"'),file)
 assert(sitemap.includes('<loc>'+url+'</loc>'),file)
 assert(catalogue.includes('href="'+path+'"'),file)
 assert.equal((html.match(/<h1>/g)??[]).length,1)
 assert(html.includes('<p class="lead">'))
 const structuredData=html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
 assert(structuredData,`Missing Article JSON-LD: ${file}`)
 const article=JSON.parse(structuredData[1])
 assert.equal(article.headline,source.title,`${file} JSON-LD headline`)
 assert.equal(article.description,source.answer,`${file} JSON-LD description`)
 assert(html.includes('aria-pressed="true"'))
 assert(html.includes('application/ld+json'))
 assert(!html.includes('adsbygoogle'))
 for(const link of html.matchAll(/href="\/guide\/([^"]+)"/g))assert(guides.includes(link[1]+'.html'))
}
console.log(guides.length+' pre-rendered guides checked')
