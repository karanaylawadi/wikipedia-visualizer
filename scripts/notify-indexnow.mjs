import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { guides } from "../src/field/guides.ts";
import { hubs } from "../src/field/hubs.ts";
import { mapChangedFilesToUrls, submitIndexNow } from "../src/lib/indexnow.ts";

function readApprovedExplainerSlugs() {
  const src = fs.readFileSync("src/field/explainers.ts", "utf8");
  const m = src.match(/APPROVED_EXPLAINER_SLUGS\s*=\s*new Set<string>\(\[([\s\S]*?)\]\)/);
  if (!m) return new Set();
  return new Set([...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]));
}

function parseArgs(argv) {
  const opts = {
    since: "HEAD~1",
    head: "HEAD",
    dryRun: false,
    verifyLive: true,
    urls: [],
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--no-verify-live") opts.verifyLive = false;
    else if (arg === "--since" && argv[i + 1]) opts.since = argv[++i];
    else if (arg === "--head" && argv[i + 1]) opts.head = argv[++i];
    else if (arg === "--urls" && argv[i + 1]) {
      opts.urls = argv[++i]
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return opts;
}

const opts = parseArgs(process.argv.slice(2));
let targetUrls = opts.urls;

if (targetUrls.length === 0) {
  const diffOut = execFileSync(
    "git",
    ["diff", "--name-only", opts.since, opts.head],
    { encoding: "utf8" },
  );
  const changedFiles = diffOut.split(/\r?\n/).filter(Boolean);
  targetUrls = mapChangedFilesToUrls(changedFiles, {
    guideSlugs: new Set(guides.map((g) => g.slug)),
    approvedExplainerSlugs: readApprovedExplainerSlugs(),
    hubPaths: hubs.map((h) => h.path),
  });
}

const result = await submitIndexNow(targetUrls, {
  dryRun: opts.dryRun,
  verifyLive: opts.verifyLive,
});

console.log(JSON.stringify(result, null, 2));
