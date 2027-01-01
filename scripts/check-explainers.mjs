// Validates timely explainer drafts in content/explained/<yyyy-mm>/*.json.
// Usage: node scripts/check-explainers.mjs [content/explained/2026-12]
//
// Drafts are not imported by the app: nothing is routed, listed in the
// sitemap or indexed until a reviewed /explained/ section exists.
// This script runs the shared guide checks (lengths, sources, banned
// phrases, VisualSpec contract, dedupe and links against content/guides)
// and then the explainer-only rules below.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2] ?? "content/explained/2026-12";
const errors = [];
const assert = (ok, msg) => {
  if (!ok) errors.push(msg);
};

// 1. Shared guide checks, deduped and linked against the published batches.
try {
  const out = execFileSync(
    process.execPath,
    ["scripts/check-content-batch.mjs", dir, "--siblings", "content/guides"],
    { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
  );
  process.stdout.write(out.split("\n").filter((l) => !/no inbound link/.test(l)).join("\n"));
} catch (e) {
  process.stdout.write(e.stdout ?? "");
  process.stderr.write(e.stderr ?? "");
  process.exit(1);
}

// 2. Explainer-only rules.
const DAY = 86_400_000;
const isDate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);
const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;
// Same budget as tests/field.test.mjs applies to live guides (FAQ excluded).
const WORD_CAP = 250;
// Public attribution is the team, never a person.
const BYLINE = "Team Visualizer.wiki";
const personal = [/karan/i, /aylawadi/i];

const files = readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
const guides = files.map((f) => ({ file: f, g: JSON.parse(readFileSync(join(dir, f), "utf8")) }));

for (const { file, g } of guides) {
  const at = (m) => file + ": " + m;
  assert(g.contentType === "timely-explainer", at("contentType must be timely-explainer"));
  assert(g.byline === BYLINE, at("byline must be " + BYLINE));
  assert(
    g.readiness?.status === "ready" ? isDate(g.published) : g.published === null,
    at(g.readiness?.status === "ready"
      ? "published must be a valid YYYY-MM-DD date when readiness is ready"
      : "published must stay null until a reviewed release"),
  );
  assert(isDate(g.updated) && isDate(g.reviewed), at("updated and reviewed must be dates"));
  assert(g.proposedCanonicalPath === "/explained/" + g.slug, at("proposedCanonicalPath"));

  const total = words(g.answer) + g.body.reduce((n, p) => n + words(p), 0) +
    g.facts.reduce((n, f) => n + words(f.text), 0);
  assert(total <= WORD_CAP, at("answer+body+facts is " + total + " words (cap " + WORD_CAP + ")"));

  const d = g.development;
  assert(d && d.event && d.whyNow, at("development needs event and whyNow"));
  assert(isDate(d?.eventDate), at("development.eventDate must be a date"));
  const age = (Date.parse(g.reviewed) - Date.parse(d?.eventDate)) / DAY;
  assert(age >= 0 && age <= 90, at("development must be 0-90 days before review, is " + age));
  const primary = g.sources[d?.primarySource];
  assert(primary, at("development.primarySource must index a source"));
  assert(isDate(primary?.published), at("primary source needs a publication date"));

  // Event dates and publication dates are kept apart: the timeline records
  // when things happened, each source records when it was published.
  const tl = d?.timeline ?? [];
  assert(tl.length >= 1, at("development.timeline needs at least one dated event"));
  for (const e of tl) {
    assert(isDate(e.date) && e.event, at("timeline entry needs date and event"));
    assert(e.date <= g.reviewed, at("timeline event after review: " + e.event));
    assert(g.sources[e.source], at("timeline entry cites missing source: " + e.event));
  }
  const latest = tl.map((e) => e.date).sort().at(-1);
  assert(d?.eventDate === latest, at("development.eventDate must be the latest timeline date"));

  for (const s of g.sources) {
    assert("published" in s, at("source must state published (date or null): " + s.url));
    if (s.updated !== undefined) assert(isDate(s.updated) && (s.published === null || s.updated >= s.published), at("bad updated date: " + s.url));
    if (s.published !== null) {
      assert(isDate(s.published), at("bad published date: " + s.url));
      assert(s.published <= g.reviewed, at("source published after review: " + s.url));
    }
  }

  const text = JSON.stringify(g);
  for (const re of personal) assert(!re.test(text), at("personal name in public content"));
}

// 3. Covers: one original cover per draft, distinct from each other and
// from every live guide cover. Static SVG only.
const coversPath = join(dir, "covers", "covers.json");
assert(existsSync(coversPath), "missing " + coversPath);
if (existsSync(coversPath)) {
  const covers = JSON.parse(readFileSync(coversPath, "utf8"));
  const liveCovers = readFileSync("src/field/guideCovers.ts", "utf8");
  const slugs = guides.map(({ g }) => g.slug);
  assert(
    Object.keys(covers).sort().join() === [...slugs].sort().join(),
    "covers.json must have exactly one cover per draft",
  );
  const bodies = new Set();
  for (const [slug, c] of Object.entries(covers)) {
    assert(/^#[0-9a-f]{6}$/i.test(c.bg) && typeof c.body === "string", slug + ": cover bg/body");
    assert(!/<script|\son\w+=|href=|<image|<foreignObject/i.test(c.body), slug + ": cover must be static SVG");
    assert(!bodies.has(c.body), slug + ": duplicate cover");
    bodies.add(c.body);
    assert(!liveCovers.includes('"' + slug + '"'), slug + ": slug already has a live cover");
    assert(!liveCovers.includes(JSON.stringify(c.body).slice(1, -1)), slug + ": cover copies a live cover");
  }
}

if (errors.length) {
  for (const e of errors) console.error("error: " + e);
  process.exit(1);
}
console.log(guides.length + " timely explainers passed explainer checks in " + dir);
