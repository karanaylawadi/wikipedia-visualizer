// Run against a staging Worker only. No real user queries, AI generation, or writes.
import assert from "node:assert/strict";
import { guides } from "../src/field/guides.ts";
const base = new URL(process.argv[2] || "http://localhost:8791");
assert.ok(!["visualizer.wiki", "www.visualizer.wiki"].includes(base.hostname), "Never run staging checks against production");
const canonical = "https://www.visualizer.wiki";
async function get(path, status = 200, init, requireNoindex = true) {
  const start = performance.now();
  const response = await fetch(new URL(path, base), { ...init, redirect: "manual", signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, status, path);
  if (requireNoindex) {
    assert.match(response.headers.get("x-robots-tag") || "", /\bnoindex\b/i, path);
  }
  const body = await response.text();
  console.log(`${response.status} ${path.split("?")[0]} ${Math.round(performance.now() - start)}ms`);
  return body;
}
const home = await get("/");
assert.match(home, /Visualizer/);
assert.match(home, /google-site-verification/);
assert.match(home, /google-adsense-account/);
assert.doesNotMatch(home, /pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle/);
const featured = await get("/featured");
const covers = [...featured.matchAll(/<svg\b[^>]*data-guide-cover="([^"]+)"[^>]*>([\s\S]*?)<\/svg>/g)];
assert.equal(covers.length, guides.length, "Every published guide must have a cover");
assert.equal(new Set(covers.map(c => c[1])).size, guides.length, "Unique cover slugs");
assert.equal(new Set(covers.map(c => c[2])).size, guides.length, "Distinct cover art");
for (const { slug } of guides) assert.ok(covers.some(c => c[1] === slug), slug);
for (const path of ["/about", "/privacy"]) await get(path);
const sitemap = await get("/sitemap.xml");
assert.doesNotMatch(sitemap, /\/results/);
assert.match(await get("/robots.txt"), /https:\/\/www\.visualizer\.wiki\/sitemap\.xml/);
assert.match(await get("/ads.txt"), /google\.com, pub-4829369000566167, DIRECT/);
for (const { slug } of guides) {
  const path = `/guide/${slug}`;
  const html = await get(path);
  assert.ok(html.includes(`rel="canonical" href="${canonical}${path}"`), path);
  assert.ok(sitemap.includes(`<loc>${canonical}${path}</loc>`), path);
  assert.match(html, /application\/ld\+json/, path);
  assert.doesNotMatch(html, /pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle/, path);
}
await get("/guide/nonexistent-staging-check", 404);
const ai = await get("/api/analyze", 503, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ topic: "Clouds" }) });
assert.match(ai, /ai_unavailable/);
// Public Wikipedia lookup must actually work, not just return an error page.
const result = await get("/results?topic=Marie%20Curie");
assert.match(result, /Marie Curie/);
assert.match(result, /en\.wikipedia\.org\/wiki\/Marie_Curie/);
assert.match(result, /Wikipedia contributors/);
assert.doesNotMatch(result, /Wikipedia is taking too long|Wikipedia could not answer right now/i);
const suggestions = JSON.parse(await get("/api/autocomplete?q=Marie%20Curie"));
assert.ok(suggestions.some(item => item.title === "Marie Curie"));
const css = home.match(/href="(\/_next\/static\/[^" ]+\.css)"/);
assert.ok(css, "home must reference a stylesheet");
await get(css[1], 200, undefined, false);
console.log("Staging HTTP checks passed. Browser/mobile, GA4, and deployed CPU/cache checks remain separate gates.");
