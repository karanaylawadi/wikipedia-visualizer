import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { guides } from "../src/field/guides.ts";

// Node's type-stripping runner does not resolve extensionless TS imports;
// Next's bundler does. Scope the test-only resolver to this module's import.
const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "./guides" && context.parentURL?.includes("/src/field/explainers.ts")) {
      return nextResolve("./guides.ts", context);
    }
    return nextResolve(specifier, context);
  },
});

test("reciprocal guide links reach every released explainer and never held drafts, including in preview", async () => {
  const original = process.env.EXPLAINERS_PREVIEW;
  try {
    delete process.env.EXPLAINERS_PREVIEW;
    const production = await import("../src/field/explainers.ts?test=public");
    process.env.EXPLAINERS_PREVIEW = "1";
    const preview = await import("../src/field/explainers.ts?test=preview");
    assert.equal(production.EXPLAINERS_PREVIEW, false);
    assert.equal(preview.EXPLAINERS_PREVIEW, true);

    const approved = production.approvedExplainers;
    const approvedSlugs = new Set(approved.map((e) => e.slug));
    const held = preview.explainers.filter((e) => !approvedSlugs.has(e.slug));
    assert.ok(approved.length > 0, "Expected released explainers");
    assert.ok(held.length > 0, "Expected held preview drafts");
    assert.deepEqual(production.explainers.map((e) => e.slug), [...approvedSlugs]);
    assert.ok(held.some((e) => e.links.length > 0), "Held-draft test must exercise real guide links");
    const reached = new Set();
    for (let i = 0; i < guides.length; i++) {
      const expected = approved.filter((e) => e.links.includes(i)).map((e) => e.slug);
      for (const mode of [production, preview]) {
        const actual = mode.relatedExplainersForGuide(i).map((e) => e.slug);
        assert.deepEqual(actual, expected, guides[i].slug);
        assert.ok(actual.every((slug) => approvedSlugs.has(slug)));
        actual.forEach((slug) => reached.add(slug));
      }
    }
    assert.deepEqual([...reached].sort(), [...approvedSlugs].sort());
    for (const e of held) assert.ok(!reached.has(e.slug), e.slug);
    assert.deepEqual(production.relatedExplainersForGuide(-1), []);
    assert.deepEqual(preview.relatedExplainersForGuide(guides.length), []);
  } finally {
    if (original === undefined) delete process.env.EXPLAINERS_PREVIEW;
    else process.env.EXPLAINERS_PREVIEW = original;
    hooks.deregister();
  }
});
