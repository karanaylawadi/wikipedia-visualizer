import test from "node:test";
import assert from "node:assert/strict";
import { guides, RAW_BATCH_GUIDES, PUBLISHED_BATCH_SLUGS } from "../src/field/guides.ts";
import { visualExamples } from "../src/field/visuals/examples.ts";
import { ACCENT_COLORS } from "../src/field/visuals/types.ts";
import { wrapLines } from "../src/field/visuals/svgText.ts";
import { computeChartGeometry } from "../src/field/visuals/chartGeometry.ts";
import { validateVisualSpec } from "../src/field/visuals/validate.ts";

test("all 8 visual primitive kinds are represented and pass validateVisualSpec", () => {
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
    assert.deepEqual(validateVisualSpec(ex), []);
  }
});

test("ChartVisual handles zero values without a fake 4px bar", () => {
  const geo = computeChartGeometry(
    {
      kind: "chart",
      chartType: "bar",
      states: [
        {
          data: [
            { label: "Zero", value: 0 },
            { label: "Ten", value: 10 },
          ],
        },
      ],
    },
    0,
  );
  assert.ok(geo);
  assert.equal(geo.yZero, geo.baselineY);
  assert.equal(geo.bars[0].height, 0);
  assert.ok(geo.bars[1].height > 100);
});

test("ChartVisual handles negative values with signed zero baseline for bar and line", () => {
  const spec = {
    kind: "chart",
    chartType: "line",
    states: [
      {
        data: [
          { label: "Pole", value: -40 },
          { label: "Zero", value: 0 },
          { label: "Equator", value: 40 },
        ],
      },
    ],
  };
  const geo = computeChartGeometry(spec, 0);
  assert.ok(geo);
  assert.ok(geo.yZero > geo.topY && geo.yZero < geo.baselineY);
  // Negative bar extends downward from yZero; line point stays within [topY, baselineY]
  assert.equal(geo.bars[0].y, geo.yZero);
  assert.ok(geo.bars[0].height > 0);
  assert.ok(geo.points[0].y <= geo.baselineY);
  assert.ok(geo.points[2].y >= geo.topY);
});

test("ChartVisual uses shared scale across states for unequal maxima", () => {
  const spec = {
    kind: "chart",
    chartType: "bar",
    states: [
      { data: [{ label: "A", value: 20 }] },
      { data: [{ label: "B", value: 100 }] },
    ],
  };
  const geo0 = computeChartGeometry(spec, 0);
  const geo1 = computeChartGeometry(spec, 1);
  assert.ok(geo0 && geo1);
  assert.equal(geo0.maxVal, 100);
  assert.equal(geo1.maxVal, 100);
  assert.ok(Math.abs(geo0.bars[0].height * 5 - geo1.bars[0].height) < 0.01);
});

test("ChartVisual and validateVisualSpec handle invalid/non-finite numbers", () => {
  const badGuide = {
    ...visualExamples[7],
    visual: {
      kind: "chart",
      chartType: "bar",
      states: [
        { data: [{ label: "Bad", value: Number.NaN }] },
        { data: [{ label: "Inf", value: Number.POSITIVE_INFINITY }] },
      ],
    },
  };
  const errs = validateVisualSpec(badGuide);
  assert.ok(errs.length >= 2);

  const geo = computeChartGeometry(badGuide.visual, 0);
  assert.ok(geo);
  assert.equal(geo.bars[0].value, 0);
  assert.equal(geo.bars[0].height, 0);
  assert.ok(Number.isFinite(geo.points[0].y));
});

test("validateVisualSpec catches cardinality and coordinate bound errors", () => {
  const badCardinality = {
    ...visualExamples[0],
    controls: ["One", "Two"],
    notes: ["Note 1", "Note 2"],
  };
  assert.ok(validateVisualSpec(badCardinality).some((e) => e.includes("timeline events")));

  const badCoords = {
    ...visualExamples[6],
    visual: {
      kind: "labelled-diagram",
      shapes: [],
      callouts: [
        { x: 999, y: 50, labelX: 100, labelY: 50, label: "Out" },
        { x: 50, y: 50, labelX: 100, labelY: 50, label: "In" },
        { x: 60, y: 60, labelX: 120, labelY: 60, label: "In2" },
      ],
    },
  };
  assert.ok(validateVisualSpec(badCoords).some((e) => e.includes("out of canvas bounds")));
});

test("all 210 integrated guides pass validateVisualSpec, unique aliases, and link integrity", () => {
  assert.equal(guides.length, 210);
  assert.ok(guides.length >= 35);
  const slugs = new Set();
  const topics = new Set();
  for (let i = 0; i < guides.length; i++) {
    const g = guides[i];
    assert.ok(!slugs.has(g.slug), `Duplicate slug: ${g.slug}`);
    slugs.add(g.slug);
    const topicKey = g.topic.toLowerCase();
    assert.ok(!topics.has(topicKey), `Duplicate topic: ${g.topic}`);
    topics.add(topicKey);
    assert.deepEqual(validateVisualSpec(g), []);
    for (const target of g.links) {
      assert.ok(target >= 0 && target < guides.length, `${g.slug} invalid link ${target}`);
      assert.notEqual(target, i, `${g.slug} self-link`);
    }
  }
});

test("batch guides maintain 100% content parity with canonical JSON sources", () => {
  const rawBySlug = new Map(RAW_BATCH_GUIDES.map((r) => [r.slug, r]));
  for (const slug of PUBLISHED_BATCH_SLUGS) {
    const raw = rawBySlug.get(slug);
    const g = guides.find((item) => item.slug === slug);
    assert.ok(raw, `Missing raw JSON for ${slug}`);
    assert.ok(g, `Missing published guide for ${slug}`);
    assert.equal(g.answer, raw.answer);
    assert.deepEqual(g.paragraphs, raw.body);
    assert.deepEqual(g.facts, raw.facts.map((f) => f.text));
    assert.deepEqual(g.faq, raw.faq);
    assert.deepEqual(g.sources, raw.sources);
    assert.equal(g.seoTitle, raw.seoTitle);
    assert.equal(g.metaDescription, raw.metaDescription);
    assert.equal(g.wikipediaTitle, raw.wikipediaTitle);
    assert.deepEqual(g.controls, raw.visual.controls);
    assert.deepEqual(g.notes, raw.visual.notes);
    assert.deepEqual(g.visual, raw.visual.spec);
  }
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
