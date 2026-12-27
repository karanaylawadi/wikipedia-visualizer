import test from "node:test";
import assert from "node:assert/strict";
import { guides } from "../src/field/guides.ts";
import { visualExamples } from "../src/field/visuals/examples.ts";
import { ACCENT_COLORS } from "../src/field/visuals/types.ts";
import { wrapLines } from "../src/field/visuals/svgText.ts";

test("all 8 visual primitive kinds are represented and aligned with controls/notes", () => {
  const kinds = new Set(visualExamples.map((e) => e.visual?.kind));
  assert.deepEqual(
    [...kinds].sort(),
    [
      "astronomy",
      "cause-effect",
      "chart",
      "comparison",
      "geography",
      "labelled-diagram",
      "process",
      "timeline",
    ],
  );

  for (const ex of visualExamples) {
    assert.ok(ex.controls.length >= 2, `${ex.slug} needs >= 2 controls`);
    assert.equal(ex.controls.length, ex.notes.length, `${ex.slug} controls/notes mismatch`);
    assert.ok(ex.visual, `${ex.slug} missing visual`);
    if ("states" in ex.visual) {
      assert.equal(ex.visual.states.length, ex.controls.length, `${ex.slug} states length mismatch`);
    }
    if (ex.visual.kind === "timeline") {
      assert.equal(ex.visual.events.length, ex.controls.length);
    }
    if (ex.visual.kind === "process") {
      assert.equal(ex.visual.steps.length, ex.controls.length);
    }
    if (ex.visual.kind === "labelled-diagram") {
      assert.equal(ex.visual.callouts.length, ex.controls.length);
    }
  }
});

test("existing 8 production guides remain intact", () => {
  assert.equal(guides.length, 8);
});

test("wrapLines respects maxChars and maxLines", () => {
  assert.deepEqual(wrapLines("", 12, 2), []);
  assert.deepEqual(wrapLines("Short title", 15, 2), ["Short title"]);
  const wrapped = wrapLines("A very long title that should wrap and truncate cleanly", 14, 2);
  assert.equal(wrapped.length, 2);
  assert.ok(wrapped[1].endsWith("…"));
});

test("ACCENT_COLORS defines Concept C tokens", () => {
  assert.equal(ACCENT_COLORS.cobalt.fill, "#1C3D82");
  assert.equal(ACCENT_COLORS.sage.fill, "#26604D");
  assert.equal(ACCENT_COLORS.terracotta.fill, "#A8411B");
});
