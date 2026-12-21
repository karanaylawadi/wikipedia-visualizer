import assert from "node:assert/strict";
import { destination, findGuide, guides } from "../src/field/guides.ts";

// Run on Node 22.18+ with: node scripts/check-guide-routing.mjs
for (const g of guides) {
  for (const alias of [g.title, g.topic, g.slug]) {
    assert.equal(findGuide(alias)?.slug, g.slug, alias);
    assert.equal(destination(alias), "/guide/" + g.slug, alias);
  }
}
const cases = [
  ["why is the sky blue", "why-is-the-sky-blue"],
  ["  WHY  ARE CLOUDS WHITE?  ", "why-are-clouds-white"],
  ["why_are_clouds_white", "why-are-clouds-white"],
  ["Why isn't there a solar eclipse every month?", "why-not-a-solar-eclipse-every-month"],
  ["spring tides vs neap tides", "spring-tides-vs-neap-tides"],
];
for (const [query, slug] of cases) {
  assert.equal(destination(query), "/guide/" + slug, query);
}
for (const query of ["cloud formation", "blue", "lunar eclipses", "Marie Curie", ""]) {
  assert.equal(findGuide(query), undefined, query);
  assert.equal(destination(query), "/results?topic=" + encodeURIComponent(query.trim()));
}
console.log("Guide aliases, natural questions, and exact lookup fallback verified.");
