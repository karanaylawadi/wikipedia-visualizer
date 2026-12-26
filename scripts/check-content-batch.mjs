// Validates draft guide batches in content/guides/<batch>/*.json.
// Usage: node scripts/check-content-batch.mjs [content/guides/batch-01]
// Drafts here are not imported by the app, so nothing is routed or indexed
// until an entry is added to src/field/guides.ts after review.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const errors = [];
const assert = (ok, msg) => {
  if (!ok) errors.push(msg);
};
assert.equal = (a, b, msg) => assert(a === b, msg);
assert.match = (s, re, msg) => assert(re.test(s), msg);

const dir = process.argv[2] ?? "content/guides/batch-01";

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

const words = (s) => s.trim().split(/\s+/).length;
const sentences = (s) => s.split(/(?<=[.!?])\s+(?=[A-Z0-9"“])/).length;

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
  assert(g.faq.length >= 1, at("needs an FAQ"));
  for (const q of g.faq) {
    assert(q.q.endsWith("?"), at("FAQ question must end with ?"));
    cites(q, "FAQ");
  }

  const v = g.visual;
  assert(v && v.type && v.description && v.altText, at("visual spec"));
  assert(v.controls.length >= 2, at("visual needs 2+ states"));
  assert.equal(v.controls.length, v.notes.length, at("one note per control"));

  const allLinks = [...g.links.live, ...g.links.batch];
  assert(allLinks.length >= 2, at("needs 2+ internal links"));
  assert(!allLinks.includes(g.slug), at("links to itself"));
  for (const l of g.links.live) assert(live.includes(l), at("unknown live link " + l));
  for (const l of g.links.batch) assert(batchSlugs.includes(l), at("unknown batch link " + l));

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

for (const w of warnings) console.warn("warning: " + w);
if (errors.length) {
  for (const e of errors) console.error("error: " + e);
  process.exit(1);
}
console.log(guides.length + " draft guides checked in " + dir);
