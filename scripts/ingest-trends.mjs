#!/usr/bin/env node
/**
 * V29 Google Trends RSS ingestion runner (zero paid APIs).
 * Polls official Trending Now RSS feeds for US, IN, GB, AE, CA,
 * deduplicates across geos and existing guides/explainers, scores
 * topic relevance & opportunity, and emits a ranked editorial queue for Claude.
 *
 * Usage:
 *   node scripts/ingest-trends.mjs [--interval-minutes=60] [--out-json=...] [--out-md=...] [--state=...]
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import {
  TREND_GEOS,
  buildEditorialQueue,
  buildTrendingFeedUrl,
  clampPollIntervalMinutes,
  formatEditorialQueueMarkdown,
  mergeTrendObservations,
  parseTrendsRss,
} from "../src/lib/trends/ingestion.ts";
import { guides } from "../src/field/guides.ts";

function parseArgs(argv) {
  const args = {
    intervalMinutes: 60,
    stateFile: ".trends-cache/trends-state.json",
    outJson: ".trends-cache/trends-queue.json",
    outMd: ".trends-cache/trends-queue.md",
    offlineDir: null,
  };
  for (const a of argv) {
    if (a.startsWith("--interval-minutes=")) {
      args.intervalMinutes = clampPollIntervalMinutes(Number(a.split("=")[1]));
    } else if (a.startsWith("--state=")) {
      args.stateFile = a.slice("--state=".length);
    } else if (a.startsWith("--out-json=")) {
      args.outJson = a.slice("--out-json=".length);
    } else if (a.startsWith("--out-md=")) {
      args.outMd = a.slice("--out-md=".length);
    } else if (a.startsWith("--offline-dir=")) {
      args.offlineDir = a.slice("--offline-dir=".length);
    }
  }
  return args;
}

function loadCatalog() {
  const catalog = guides.map((g) => ({
    kind: "guide",
    slug: g.slug,
    title: g.title,
    topic: g.topic,
    category: g.category,
  }));

  const root = "content/explained";
  for (const month of existsSync(root) ? readdirSync(root, { withFileTypes: true }).filter((e) => e.isDirectory() && /^\d{4}-\d{2}$/.test(e.name)) : []) {
    const expDir = join(root, month.name);
    for (const f of readdirSync(expDir).sort()) {
      if (!f.endsWith(".json")) continue;
      const raw = JSON.parse(readFileSync(join(expDir, f), "utf8"));
      if (raw.slug && raw.title) {
        catalog.push({
          kind: "explainer",
          slug: raw.slug,
          title: raw.title,
          topic: raw.topic,
          category: raw.category,
        });
      }
    }
  }
  return catalog;
}

async function fetchGeoXml(geo, offlineDir) {
  if (offlineDir) {
    const filePath = join(offlineDir, `${geo}.xml`);
    return readFileSync(filePath, "utf8");
  }
  const url = buildTrendingFeedUrl(geo);
  const res = await fetch(url, {
    signal: AbortSignal.timeout(12_000),
    headers: { "User-Agent": "VisualizerWiki-TrendsIngest/1.0 (+https://www.visualizer.wiki)" },
  });
  if (!res.ok) {
    throw new Error(`Trends RSS fetch failed for ${geo}: HTTP ${res.status}`);
  }
  return res.text();
}

function atomicWrite(path, content) {
  mkdirSync(dirname(path), { recursive: true });
  const temporary = `${path}.${process.pid}.tmp`;
  writeFileSync(temporary, content, { mode: 0o600 });
  renameSync(temporary, path);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const nowIso = new Date().toISOString();

  let priorTopics = [];
  if (opts.stateFile && existsSync(opts.stateFile)) {
    const saved = JSON.parse(readFileSync(opts.stateFile, "utf8"));
    if (Array.isArray(saved.topics)) priorTopics = saved.topics;
  }

  const rawItems = [];
  const geosPolled = [];
  const failedGeos = [];
  const observations = await Promise.allSettled(TREND_GEOS.map(async (geo) => {
    const xml = await fetchGeoXml(geo, opts.offlineDir);
    if (!/<rss\b/i.test(xml) || !/<\/rss\s*>/i.test(xml)) throw new Error("Invalid RSS");
    return parseTrendsRss(xml, geo, nowIso);
  }));
  observations.forEach((result, i) => {
    const geo = TREND_GEOS[i];
    if (result.status === "fulfilled") {
      geosPolled.push(geo);
      rawItems.push(...result.value);
    } else {
      failedGeos.push(geo);
      console.warn(`Trends RSS unavailable for ${geo}`);
    }
  });
  if (!geosPolled.length) throw new Error("All Trends feeds failed; previous queue and state preserved");
  const cutoff = Date.parse(nowIso) - 72 * 60 * 60 * 1000;
  const merged = mergeTrendObservations(rawItems, priorTopics)
    .filter((topic) => Date.parse(topic.lastSeenAt) >= cutoff);
  const catalog = loadCatalog();
  const report = buildEditorialQueue(merged, catalog, {
    nowIso,
    pollIntervalMinutes: opts.intervalMinutes,
    geosPolled,
    totalRawItems: rawItems.length,
  });

  const status = { failedGeos, degraded: failedGeos.length > 0 };
  if (opts.stateFile) atomicWrite(opts.stateFile,
    JSON.stringify({ updatedAt: nowIso, pollIntervalMinutes: opts.intervalMinutes, ...status, topics: merged }, null, 2) + "\n");
  if (opts.outJson) atomicWrite(opts.outJson, JSON.stringify({ ...report, ...status }, null, 2) + "\n");
  if (opts.outMd) atomicWrite(opts.outMd, formatEditorialQueueMarkdown(report) +
    (failedGeos.length ? `\n> Partial scan: unavailable regions: ${failedGeos.join(", ")}. Treat this queue as incomplete.\n` : ""));

  console.log(
    JSON.stringify({
      ...status,
      generatedAt: report.generatedAt,
      pollIntervalMinutes: report.pollIntervalMinutes,
      geosPolled: report.geosPolled,
      totalRawItems: report.totalRawItems,
      dedupedTopics: report.dedupedTopics,
      queuedCount: report.queuedCount,
      alreadyCoveredCount: report.alreadyCoveredCount,
      filteredCount: report.filteredCount,
      topQueued: report.queue
        .filter((q) => q.status === "queued-for-claude")
        .slice(0, 5)
        .map((q) => ({ rank: q.rank, topic: q.topic, score: q.opportunityScore, volume: q.volumeBand, geos: q.geos })),
    }, null, 2),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
