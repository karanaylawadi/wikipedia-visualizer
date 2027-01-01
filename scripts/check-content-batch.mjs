// Validates draft guide batches in content/guides/<batch>/*.json.
// Usage: node scripts/check-content-batch.mjs [content/guides/batch-01] [--siblings <dir>]
// --siblings sets the folder of batches to dedupe and link against (default:
// the parent of the checked folder). Timely explainers pass content/guides.
// Drafts here are not imported by the app, so nothing is routed or indexed
// until an entry is added to src/field/guides.ts after review.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { basename, dirname, join } from "node:path";

const errors = [];
const assert = (ok, msg) => {
  if (!ok) errors.push(msg);
};
assert.equal = (a, b, msg) => assert(a === b, msg);
assert.match = (s, re, msg) => assert(re.test(s), msg);

const args = process.argv.slice(2);
const flagAt = args.indexOf("--siblings");
const siblingsRoot = flagAt >= 0 ? args[flagAt + 1] : undefined;
if (flagAt >= 0) args.splice(flagAt, 2);
const dir = args[0] ?? "content/guides/batch-01";

// Slugs already live in src/field/guides.ts.
const liveSource = readFileSync("src/field/guides.ts", "utf8");
const live = [...liveSource.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const liveTopics = [...liveSource.matchAll(/topic:\s*"([^"]+)"/g)].map((m) =>
  m[1].toLowerCase(),
);

// Slugs reserved by open work (PR #18 drafts and PR #20), so a batch never
// duplicates them.
const reserved = [
  "why-is-the-ocean-blue",
  "why-is-the-moon-red-in-a-lunar-eclipse",
  "why-does-the-moon-look-bigger-on-the-horizon",
  "why-do-stars-twinkle-but-planets-dont",
  "why-are-days-shorter-in-winter",
];

// Phrases banned by CLAUDE.md writing and timeline rules.
const banned = [
  "records verify",
  "data confirms",
  "subsequent investigations",
  "motivating factors behind",
  "fundamental lessons",
  "framework",
  "collectively",
  "this demonstrates",
  "this indicates",
  "compiled evidence",
  "industry practitioners",
  "our team selected",
  "pivotal era",
  "significant milestone",
  "core changes",
  "major development",
  "lorem",
  "todo",
  "tbd",
];

// Mirrors wrapLines in src/field/visuals/svgText.ts (PR #23): returns true
// when text fits in maxLines lines of maxChars without truncation.
function fits(text, maxChars, maxLines = 2) {
  const ws = text.trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  for (const w of ws) {
    const next = current ? current + " " + w : w;
    if (next.length <= maxChars) current = next;
    else {
      if (current) lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines.length <= maxLines && lines.every((l) => l.length <= maxChars);
}

const ACCENTS = ["cobalt", "sage", "terracotta"];
const KINDS = [
  "timeline",
  "process",
  "comparison",
  "cause-effect",
  "astronomy",
  "geography",
  "labelled-diagram",
  "chart",
];
const inCanvas = (x, y) => x >= 0 && x <= 430 && y >= 0 && y <= 204;

// Checks a guide's visual against the VisualSpec contract in PR #23
// (docs/GUIDE_VISUAL_SCHEMA.md): 2-4 controls, one note per control,
// per-kind cardinality, accent tokens, canvas bounds and label fit.
function checkVisual(v, at) {
  assert(v && v.spec && v.altText && v.brief, at("visual needs spec, altText and brief"));
  if (!v?.spec) return;
  const n = v.controls.length;
  assert(n >= 2 && n <= 4, at("visual needs 2-4 controls"));
  assert(v.notes.length === n, at("one note per control"));
  if ("defaultState" in v) assert(v.defaultState >= 0 && v.defaultState < n, at("defaultState out of range"));
  for (const c of v.controls) assert(c.length <= 24, at("control label too long: " + c));
  const s = v.spec;
  assert(KINDS.includes(s.kind), at("unknown visual kind " + s.kind));
  const tone = (t) => t === undefined || ACCENTS.includes(t);
  const fit = (text, chars, label) => {
    if (text !== undefined) assert(fits(text, chars), at(label + " does not fit: " + text));
  };
  if ("states" in s) assert(s.states.length === n, at("states must match controls"));
  switch (s.kind) {
    case "timeline":
      assert(s.events.length === n, at("events must match controls"));
      for (const e of s.events) assert(e.date && e.title && tone(e.accent), at("timeline event"));
      break;
    case "process":
      assert(s.steps.length === n && n <= 5, at("steps must match controls"));
      for (const st of s.steps) {
        fit(st.label, 12, "process label");
        fit(st.sublabel, 14, "process sublabel");
        assert(tone(st.accent), at("accent"));
      }
      break;
    case "comparison":
      for (const st of s.states) {
        assert(st.leftPoints.length <= 3 && st.rightPoints.length <= 3, at("max 3 points"));
        for (const p of [...st.leftPoints, ...st.rightPoints]) fit(p, 24, "comparison point");
      }
      break;
    case "cause-effect":
      for (const st of s.states) {
        fit(st.cause, 18, "cause");
        fit(st.causeDetail, 20, "causeDetail");
        fit(st.bridge, 14, "bridge");
        fit(st.effect, 18, "effect");
        fit(st.effectDetail, 20, "effectDetail");
        assert(tone(st.tone), at("tone"));
      }
      break;
    case "astronomy":
      for (const st of s.states)
        for (const b of st.bodies) assert(inCanvas(b.x, b.y), at("body outside canvas"));
      break;
    case "geography":
      for (const st of s.states)
        for (const l of st.layers) assert(l.y >= 0 && l.y + l.height <= 204, at("layer outside canvas"));
      break;
    case "labelled-diagram":
      assert(s.callouts.length === n, at("callouts must match controls"));
      for (const c of s.callouts)
        assert(inCanvas(c.x, c.y) && inCanvas(c.labelX, c.labelY), at("callout outside canvas"));
      break;
    case "chart":
      assert(["bar", "line"].includes(s.chartType), at("chartType"));
      for (const st of s.states) {
        assert(st.data.length >= 2 && st.data.length <= 6, at("chart needs 2-6 points"));
        for (const d of st.data) assert(Number.isFinite(d.value) && tone(d.accent), at("chart datum"));
      }
      break;
  }
}

const words = (s) => s.trim().split(/\s+/).length;
const contentWords = (s) =>
  new Set(s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w.length > 3));
// Share of the smaller text's content words that also appear in the other.
const overlap = (a, b) => {
  const A = contentWords(a);
  const B = contentWords(b);
  let shared = 0;
  for (const w of A) if (B.has(w)) shared++;
  return shared / Math.max(1, Math.min(A.size, B.size));
};
const sentences = (s) => s.split(/(?<=[.!?])\s+(?=[A-Z0-9"“])/).length;

// Slugs and topics in sibling batches (content/guides/batch-*), so a new
// batch never repeats an earlier one and may link to its guides.
const root = siblingsRoot ?? dirname(dir);
const siblings = readdirSync(root)
  .filter((d) => d !== basename(dir) && statSync(join(root, d)).isDirectory())
  .flatMap((d) =>
    readdirSync(join(root, d))
      .filter((f) => f.endsWith(".json"))
      .map((f) => JSON.parse(readFileSync(join(root, d, f), "utf8"))),
  );
const siblingSlugs = siblings.map((g) => g.slug);
const siblingTopics = siblings.map((g) => g.topic.toLowerCase());

const files = readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
assert(files.length > 0, "no guide files in " + dir);
const guides = files.map((f) => ({
  file: f,
  g: JSON.parse(readFileSync(join(dir, f), "utf8")),
}));
const batchSlugs = guides.map(({ g }) => g.slug);
const warnings = [];

assert.equal(new Set(batchSlugs).size, batchSlugs.length, "duplicate slug in batch");
const topics = guides.map(({ g }) => g.topic.toLowerCase());
assert.equal(new Set(topics).size, topics.length, "duplicate topic in batch");
const titles = guides.map(({ g }) => g.seoTitle.toLowerCase());
assert.equal(new Set(titles).size, titles.length, "duplicate SEO title");
const metas = guides.map(({ g }) => g.metaDescription);
assert.equal(new Set(metas).size, metas.length, "duplicate meta description");

for (const { file, g } of guides) {
  const at = (msg) => file + ": " + msg;
  assert.match(g.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, at("slug format"));
  assert(file.endsWith("-" + g.slug + ".json"), at("file name must end with slug"));
  assert(!live.includes(g.slug), at("slug already live"));
  assert(!reserved.includes(g.slug), at("slug reserved by open PR"));
  assert(!siblingSlugs.includes(g.slug), at("slug already in another batch"));
  assert(!siblingTopics.includes(g.topic.toLowerCase()), at("topic already in another batch"));
  assert(!liveTopics.includes(g.topic.toLowerCase()), at("topic alias already live"));
  assert.equal(g.status, "draft-for-review", at("status"));

  for (const key of [
    "topic",
    "wikipediaTitle",
    "category",
    "cluster",
    "title",
    "seoTitle",
    "metaDescription",
    "primaryQuery",
    "answer",
    "commonMistake",
  ]) {
    assert(typeof g[key] === "string" && g[key].trim().length > 0, at("missing " + key));
  }

  assert(g.seoTitle.length <= 65, at("seoTitle over 65 chars: " + g.seoTitle.length));
  assert(
    g.metaDescription.length >= 120 && g.metaDescription.length <= 160,
    at("meta description length " + g.metaDescription.length),
  );
  assert(g.relatedQueries.length >= 3, at("needs 3+ related queries"));
  assert(words(g.answer) <= 60, at("answer over 60 words"));
  assert(sentences(g.answer) <= 3, at("answer over 3 sentences"));

  assert(g.body.length >= 2 && g.body.length <= 4, at("body needs 2-4 paragraphs"));
  for (const p of g.body) {
    const n = sentences(p);
    assert(n >= 2 && n <= 4, at("paragraph has " + n + " sentences: " + p.slice(0, 50)));
  }

  // Sources: https, authoritative, each with claims it supports.
  assert(g.sources.length >= 1, at("needs a source"));
  for (const s of g.sources) {
    assert(s.url.startsWith("https://"), at("source must be https"));
    assert(!/wikipedia\.org/.test(s.url), at("Wikipedia is not a primary source"));
    assert(s.publisher && s.title && s.accessed, at("source metadata"));
    assert(s.supports.length > 0, at("source must list claims it supports"));
  }
  if (g.sources.length < 2) warnings.push(at("only one source"));

  const cites = (item, label) => {
    assert(
      Number.isInteger(item.source) && item.source >= 0 && item.source < g.sources.length,
      at(label + " cites missing source"),
    );
  };

  assert(g.facts.length >= 2 && g.facts.length <= 5, at("2-5 facts"));
  for (const f of g.facts) {
    assert(f.headline && words(f.headline) <= 6, at("fact headline over 6 words"));
    assert(words(f.text) <= 60, at("fact over 60 words"));
    cites(f, "fact");
  }
  // FAQs are optional: an FAQ that only restates the answer or body is a
  // low-value signal, so it is better to have none than a repeated one.
  assert(Array.isArray(g.faq), at("faq must be an array"));
  const prose = [g.answer, ...g.body].join(" ");
  for (const q of g.faq) {
    assert(q.q.endsWith("?"), at("FAQ question must end with ?"));
    cites(q, "FAQ");
    if (overlap(q.a, prose) >= 0.6) {
      warnings.push(`${g.slug}: FAQ "${q.q}" restates the answer or body`);
    }
  }

  // Body provenance: each paragraph lists the sources that support it.
  assert(
    Array.isArray(g.bodySources) && g.bodySources.length === g.body.length,
    at("bodySources must have one entry per paragraph"),
  );
  for (const list of g.bodySources ?? []) {
    assert(Array.isArray(list) && list.length > 0, at("paragraph without a source"));
    for (const i of list) cites({ source: i }, "paragraph");
  }
  assert(!("reviewNote" in g), at("unresolved reviewNote"));

  const r = g.readiness;
  assert(r && ["ready", "checked", "blocked"].includes(r.status), at("readiness status"));
  if (r?.status === "ready") assert(r.blockers.length === 0, at("ready guide has blockers"));
  else assert(r?.blockers?.length > 0, at("non-ready guide must name its blockers"));

  checkVisual(g.visual, at);

  const allLinks = [...g.links.live, ...g.links.batch];
  assert(allLinks.length >= 2, at("needs 2+ internal links"));
  assert(!allLinks.includes(g.slug), at("links to itself"));
  for (const l of g.links.live) assert(live.includes(l), at("unknown live link " + l));
  for (const l of g.links.batch)
    assert(batchSlugs.includes(l) || siblingSlugs.includes(l), at("unknown batch link " + l));

  const text = JSON.stringify(g).toLowerCase();
  for (const b of banned) {
    assert(!new RegExp("\\b" + b + "\\b").test(text), at("banned phrase: " + b));
  }
}

// Every guide should be reachable from at least one other guide in the batch.
for (const slug of batchSlugs) {
  const inbound = guides.filter(({ g }) => g.links.batch.includes(slug)).length;
  if (inbound === 0) warnings.push(slug + ": no inbound link from this batch");
}

const counts = {};
for (const { g } of guides) counts[g.readiness?.status] = (counts[g.readiness?.status] ?? 0) + 1;
console.log("readiness: " + JSON.stringify(counts));
for (const w of warnings) console.warn("warning: " + w);
if (errors.length) {
  for (const e of errors) console.error("error: " + e);
  process.exit(1);
}
console.log(guides.length + " draft guides checked in " + dir);
