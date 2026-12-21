import test from "node:test";
import assert from "node:assert/strict";
import { destination, findGuide, guides } from "../src/field/guides.ts";

test("findGuide resolves by title, topic, slug, and underscores", () => {
  assert.equal(findGuide("Why is the sky blue?")?.slug, "why-is-the-sky-blue");
  assert.equal(findGuide("lunar_phase")?.slug, "why-does-the-moon-change-shape");
  assert.equal(findGuide("spring-tides-vs-neap-tides")?.topic, "Tide");
  assert.equal(findGuide("Black holes"), undefined);
});

test("destination routes matching guides to /guide/ and others to /results", () => {
  assert.equal(destination("Solar eclipse"), "/guide/why-not-a-solar-eclipse-every-month");
  assert.equal(destination("  Marie Curie  "), "/results?topic=Marie%20Curie");
});

test("all guides satisfy editorial, diagram, and word-count contracts", () => {
  const slugs = new Set();
  for (const g of guides) {
    assert.ok(!slugs.has(g.slug), `Duplicate slug: ${g.slug}`);
    slugs.add(g.slug);

    assert.ok(g.title.trim().length > 0);
    assert.ok(g.answer.trim().length > 0);
    assert.ok(g.body.trim().length > 0);
    assert.ok(g.source.startsWith("https://"));
    assert.ok(g.publisher.trim().length > 0);

    assert.ok(g.controls.length >= 2);
    assert.equal(g.controls.length, g.notes.length);

    assert.ok(g.facts.length >= 1 && g.facts.length <= 5);

    const words = [g.answer, g.body, ...g.facts]
      .join(" ")
      .trim()
      .split(/\s+/).length;
    assert.ok(words <= 250, `${g.slug} exceeds 250 words (${words})`);

    for (const idx of g.links) {
      assert.ok(idx >= 0 && idx < guides.length, `Invalid link index ${idx}`);
    }
  }
});

test("directory categories cover all guides without empty groups", () => {
  const categories = [...new Set(guides.map((g) => g.category))];
  assert.ok(categories.length >= 2);
  for (const category of categories) {
    const matches = guides.filter((g) => g.category === category);
    assert.ok(matches.length > 0);
  }
});

test("results search lives only in the persistent layout, not streamed pages", async () => {
  const { readFile } = await import("node:fs/promises");
  const page = await readFile(new URL("../src/app/results/page.tsx", import.meta.url), "utf8");
  const layout = await readFile(new URL("../src/app/results/layout.tsx", import.meta.url), "utf8");
  const search = await readFile(new URL("../src/field/Search.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(page, /<\s*(?:ResultsSearch|Search)\b/);
  assert.equal((layout.match(/<ResultsSearch\s*\/>/g) || []).length, 1);
  assert.match(search, /useSearchParams\(\)/);
  assert.match(search, /<Search key=\{q\} initialQuery=\{q\}/);
});

test("eclipse comparison has distinct routing and reciprocal related guides", () => {
  const comparison = findGuide("solar vs lunar eclipses");
  assert.equal(comparison?.topic, "Lunar eclipse");
  assert.equal(findGuide("How are solar and lunar eclipses different"), comparison);
  assert.equal(destination("Lunar eclipse"), "/guide/solar-vs-lunar-eclipses");
  assert.equal(destination("Solar eclipse"), "/guide/why-not-a-solar-eclipse-every-month");
  assert.deepEqual(comparison.controls, ["Solar eclipse", "Lunar eclipse"]);
  const index = guides.indexOf(comparison);
  for (const topic of ["Solar eclipse", "Lunar phase"]) {
    const related = findGuide(topic);
    assert.ok(related.links.includes(index));
    assert.ok(comparison.links.includes(guides.indexOf(related)));
  }
});
