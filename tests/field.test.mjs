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
