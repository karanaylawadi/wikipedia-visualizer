#!/usr/bin/env node
// Records the date each guide's reader-visible content last changed, taken
// from git history, in content/guides/updated-dates.json. Guide pages show
// it as "Updated <date>" and in the JSON-LD dateModified; the sitemap uses it
// as lastmod.
//
// Only reader-visible fields count as an update: title, answer, body, facts,
// FAQ, common mistake, sources and the visual. Changes to related links,
// SEO titles, readiness flags or review metadata do not move the date.
//
//   node scripts/update-guide-dates.mjs          rewrite the file
//   node scripts/update-guide-dates.mjs --check  exit 1 if the file is stale
//
// Run it after any content PR merges to main, then commit the file.
// Dates are UTC calendar days of the commit that changed the content.

import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "content/guides/updated-dates.json");
const LEGACY_FILE = "src/field/guides.ts";
const VISIBLE_KEYS = [
  "title",
  "answer",
  "body",
  "facts",
  "faq",
  "commonMistake",
  "sources",
  "visual",
];

function git(args) {
  return execFileSync("git", args, {
    cwd: ROOT,
    stdio: ["ignore", "pipe", "ignore"],
    encoding: "utf8",
    env: { ...process.env, TZ: "UTC" },
    maxBuffer: 64 * 1024 * 1024,
  });
}

// Newest first: [{ sha, date, path }], following renames.
function history(file) {
  const out = git([
    "log",
    "--follow",
    "--date=format-local:%Y-%m-%d",
    "--format=@@%H %cd",
    "--name-only",
    "--",
    file,
  ]);
  const rows = [];
  for (const chunk of out.split("@@").filter(Boolean)) {
    const [head, ...names] = chunk.trim().split("\n").filter(Boolean);
    const [sha, date] = head.split(" ");
    rows.push({ sha, date, path: names.at(-1) ?? file });
  }
  return rows;
}

function show(sha, file) {
  try {
    return git(["show", `${sha}:${file}`]);
  } catch {
    return null;
  }
}

// The date of the newest commit whose version differs from its first parent.
// Comparing against the parent, not the next row of the log, keeps side
// branches of a merge from counting as changes.
function lastChange(rows, snapshot) {
  for (const row of rows) {
    const current = snapshot(show(row.sha, row.path));
    if (current === null) continue;
    if (snapshot(show(row.sha + "^", row.path)) !== current) return row.date;
  }
  return null;
}

function visibleJson(text) {
  if (text === null) return null;
  try {
    const raw = JSON.parse(text);
    return JSON.stringify(VISIBLE_KEYS.map((k) => raw[k] ?? null));
  } catch {
    return null;
  }
}

// A legacy guide's object literal, minus its related-links line.
function legacyBlock(slug) {
  return (text) => {
    if (text === null) return null;
    const start = text.indexOf(`slug: "${slug}"`);
    if (start < 0) return null;
    const next = text.indexOf("\n    slug: ", start + 1);
    const end = next < 0 ? text.indexOf("\n];", start) : next;
    return text
      .slice(start, end < 0 ? undefined : end)
      .split("\n")
      .filter((line) => !/^\s*links:/.test(line))
      .join("\n");
  };
}

function compute() {
  const dates = {};
  const dir = path.join(ROOT, "content/guides");
  for (const batch of readdirSync(dir, { withFileTypes: true })) {
    if (!batch.isDirectory()) continue;
    for (const name of readdirSync(path.join(dir, batch.name))) {
      if (!name.endsWith(".json")) continue;
      const rel = `content/guides/${batch.name}/${name}`;
      const { slug } = JSON.parse(readFileSync(path.join(ROOT, rel), "utf8"));
      const date = lastChange(history(rel), visibleJson);
      if (slug && date) dates[slug] = date;
    }
  }
  const legacyText = readFileSync(path.join(ROOT, LEGACY_FILE), "utf8");
  const legacyEnd = legacyText.indexOf("\n];");
  const legacySlugs = [...legacyText.slice(0, legacyEnd).matchAll(/\n {4}slug: "([^"]+)"/g)].map(
    (m) => m[1],
  );
  const legacyHistory = history(LEGACY_FILE);
  for (const slug of legacySlugs) {
    const date = lastChange(legacyHistory, legacyBlock(slug));
    if (date) dates[slug] = date;
  }
  return Object.fromEntries(Object.entries(dates).sort(([a], [b]) => a.localeCompare(b)));
}

if (git(["rev-parse", "--is-shallow-repository"]).trim() === "true") {
  console.warn("Shallow clone: git history is incomplete, so guide dates cannot be checked.");
  process.exit(0);
}

const next = JSON.stringify(compute(), null, 2) + "\n";
if (process.argv.includes("--check")) {
  let current = "";
  try {
    current = readFileSync(OUT, "utf8");
  } catch {
    /* treated as stale */
  }
  if (current !== next) {
    console.error(
      "content/guides/updated-dates.json is stale. Run: node scripts/update-guide-dates.mjs",
    );
    process.exit(1);
  }
  console.log("Guide updated dates match git history.");
} else {
  writeFileSync(OUT, next);
  console.log(`Wrote ${Object.keys(JSON.parse(next)).length} guide dates to ${path.relative(ROOT, OUT)}`);
}
