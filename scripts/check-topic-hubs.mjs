// Validates content/hubs/*.json against the live guide list.
// Usage: node scripts/check-topic-hubs.mjs
import { readFileSync } from "node:fs";
import { guides } from "../src/field/guides.ts";

const read = (p) => JSON.parse(readFileSync(new URL("../content/hubs/" + p, import.meta.url), "utf8"));
const hubs = read("topic-hubs.json");
const { related, maxRelated } = read("related-links.json");
const { contextual } = read("contextual-links.json");

const bySlug = new Map(guides.map((g) => [g.slug, g]));
const errors = [];
const err = (m) => errors.push(m);

// Hubs: every live guide has exactly one primary hub or is listed as unassigned.
const primary = new Map();
for (const hub of hubs.hubs) {
  const members = hub.sections.flatMap((s) => s.guides);
  for (const slug of [...members, ...hub.alsoSee]) {
    if (!bySlug.has(slug)) err(`hub ${hub.slug}: unknown guide ${slug}`);
  }
  for (const slug of members) {
    if (primary.has(slug)) err(`guide ${slug} is primary in ${primary.get(slug)} and ${hub.slug}`);
    primary.set(slug, hub.slug);
  }
  for (const slug of hub.alsoSee) {
    if (members.includes(slug)) err(`hub ${hub.slug}: ${slug} is both primary and alsoSee`);
  }
  const total = members.length + hub.alsoSee.length;
  if (total < 12 || total > 30) err(`hub ${hub.slug}: ${total} guides, expected 12–30`);
  if (!hub.intro || hub.intro.split(/\s+/).length < 50) err(`hub ${hub.slug}: intro under 50 words`);
}
const unassigned = new Set(hubs.unassigned.map((u) => u.slug));
for (const g of guides) {
  if (!primary.has(g.slug) && !unassigned.has(g.slug)) err(`guide ${g.slug} has no hub`);
}

// Related links.
const inbound = new Map(guides.map((g) => [g.slug, 0]));
for (const g of guides) {
  const list = related[g.slug];
  if (!list) { err(`related: missing ${g.slug}`); continue; }
  if (list.length > maxRelated) err(`related: ${g.slug} has ${list.length} > ${maxRelated}`);
  const seen = new Set();
  for (const { slug } of list) {
    if (!bySlug.has(slug)) err(`related: ${g.slug} -> unknown ${slug}`);
    if (slug === g.slug) err(`related: ${g.slug} links to itself`);
    if (seen.has(slug)) err(`related: ${g.slug} repeats ${slug}`);
    seen.add(slug);
    inbound.set(slug, (inbound.get(slug) ?? 0) + 1);
  }
}

// Contextual links: anchor must appear verbatim in the named paragraph.
let contextualCount = 0;
for (const [slug, list] of Object.entries(contextual)) {
  const g = bySlug.get(slug);
  if (!g) { err(`contextual: unknown ${slug}`); continue; }
  const paragraphs = g.paragraphs ?? g.body.split("\n\n");
  for (const c of list) {
    contextualCount++;
    if (!bySlug.has(c.target)) err(`contextual: ${slug} -> unknown ${c.target}`);
    if (!paragraphs[c.paragraph]?.includes(c.anchor)) err(`contextual: ${slug} anchor "${c.anchor}" not in paragraph ${c.paragraph}`);
  }
}

const outs = guides.map((g) => related[g.slug]?.length ?? 0);
console.log(JSON.stringify({
  guides: guides.length,
  hubs: hubs.hubs.length,
  guidesWithHub: primary.size,
  unassigned: [...unassigned],
  relatedLinks: outs.reduce((a, b) => a + b, 0),
  guidesWithSixPlusRelated: outs.filter((n) => n >= 6).length,
  guidesUnderThreeInbound: guides.filter((g) => inbound.get(g.slug) < 3).map((g) => g.slug),
  contextualLinks: contextualCount,
}, null, 2));
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
