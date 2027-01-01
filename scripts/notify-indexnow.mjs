import { execFileSync } from "node:child_process";
import { guides } from "../src/field/guides.ts";
import approvedSlugsData from "../src/field/approvedExplainers.json" with { type: "json" };
import { hubs } from "../src/field/hubs.ts";
import { PILOT_IMAGE_SLUGS } from "../src/field/pilotImages.ts";
import {
  buildAllowedUrls,
  mapChangedFilesToUrls,
  submitIndexNow,
} from "../src/lib/indexnow.ts";

function parseArgs(argv) {
  const opts = {
    since: "",
    head: "",
    dryRun: false,
    urls: [],
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--no-verify-live") {
      throw new Error("--no-verify-live is disallowed; live HTTP 200 verification is mandatory.");
    } else if (arg === "--since" && argv[i + 1]) opts.since = argv[++i];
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

function readJsonAtRef(ref, filePath) {
  try {
    const raw = execFileSync("git", ["show", `${ref}:${filePath}`], {
      encoding: "utf8",
      stdio: ["pipe", "pipe", "ignore"],
    });
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function collectChangedLinkSlugs(since, head, changedFiles) {
  const changed = new Set();
  for (const [file, key] of [
    ["content/hubs/related-links.json", "related"],
    ["content/hubs/contextual-links.json", "contextual"],
  ]) {
    if (!changedFiles.includes(file)) continue;
    const prev = readJsonAtRef(since, file)?.[key] ?? {};
    const next = readJsonAtRef(head, file)?.[key] ?? {};
    for (const slug of new Set([...Object.keys(prev), ...Object.keys(next)])) {
      if (JSON.stringify(prev[slug] ?? null) !== JSON.stringify(next[slug] ?? null)) {
        changed.add(slug);
      }
    }
  }
  return changed;
}

const opts = parseArgs(process.argv.slice(2));
const catalog = {
  guideSlugs: new Set(guides.map((g) => g.slug)),
  approvedExplainerSlugs: new Set(approvedSlugsData),
  hubPaths: hubs.map((h) => h.path),
  pilotImageSlugs: new Set(PILOT_IMAGE_SLUGS),
};
const allowedUrls = buildAllowedUrls(catalog);

let targetUrls = opts.urls;
if (targetUrls.length === 0) {
  if (!opts.since || !opts.head) {
    throw new Error(
      "Explicit --since <last_deployed_sha> and --head <verified_deployed_sha> (or --urls) are required.",
    );
  }
  const diffOut = execFileSync(
    "git",
    ["diff", "--name-only", opts.since, opts.head],
    { encoding: "utf8" },
  );
  const changedFiles = diffOut.split(/\r?\n/).filter(Boolean);
  const changedLinkSlugs = collectChangedLinkSlugs(opts.since, opts.head, changedFiles);
  targetUrls = mapChangedFilesToUrls(changedFiles, catalog, { changedLinkSlugs });
}

const result = await submitIndexNow(targetUrls, {
  allowedUrls,
  dryRun: opts.dryRun,
});

console.log(JSON.stringify(result, null, 2));
