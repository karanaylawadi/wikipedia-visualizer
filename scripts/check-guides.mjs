import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {join} from 'node:path'
const root='.next/server/app'
const sitemap=readFileSync(join(root,'sitemap.xml.body'),'utf8')
const guides=readdirSync(join(root,'guide')).filter(file=>file.endsWith('.html'))
assert(guides.length>=6)
assert(!sitemap.includes('/results'))
const catalogue=readFileSync(join(root,'featured.html'),'utf8')
for(const file of guides){
 const html=readFileSync(join(root,'guide',file),'utf8')
 const path='/guide/'+file.slice(0,-5)
 const url='https://www.visualizer.wiki'+path
 assert(html.includes('rel="canonical" href="'+url+'"'),file)
 assert(sitemap.includes('<loc>'+url+'</loc>'),file)
 assert(catalogue.includes('href="'+path+'"'),file)
 assert.equal((html.match(/<h1>/g)??[]).length,1)
 assert(html.includes('<p class="lead">'))
 assert(html.includes('aria-pressed="true"'))
 assert(html.includes('application/ld+json'))
 assert(!html.includes('adsbygoogle'))
 for(const link of html.matchAll(/href="\/guide\/([^"]+)"/g))assert(guides.includes(link[1]+'.html'))
}
console.log(guides.length+' pre-rendered guides checked')
