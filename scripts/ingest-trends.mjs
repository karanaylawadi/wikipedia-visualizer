#!/usr/bin/env node
/**
 * V29 Google Trends RSS ingestion runner (zero paid APIs).
 * Polls official Trending Now RSS feeds for US, IN, GB, AE, CA,
 * deduplicates across geos and existing guides/explainers, scores
 * topic relevance & opportunity, and emits a ranked editorial queue for Claude.
 *
 * Usage:
 *   node scripts/ingest-trends.mjs [--interval-minutes=45] [--out-json=...] [--out-md=...] [--state=...]
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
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
    intervalMinutes: 45,
    stateFile: "docs/editorial/trends-state.json",
    outJson: "docs/editorial/trends-queue.json",
    outMd: "docs/editorial/trends-queue.md",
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

  const expDir = "content/explained/2026-12";
  if (existsSync(expDir)) {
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
    return existsSync(filePath) ? readFileSync(filePath, "utf8") : "";
  }
  const url = buildTrendingFeedUrl(geo);
  const res = await fetch(url, {
    headers: { "User-Agent": "VisualizerWiki-TrendsIngest/1.0 (+https://www.visualizer.wiki)" },
  });
  if (!res.ok) {
    throw new Error(`Trends RSS fetch failed for ${geo}: HTTP ${res.status}`);
  }
  return res.text();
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
  for (const geo of TREND_GEOS) {
    const xml = await fetchGeoXml(geo, opts.offlineDir);
    if (xml) {
      rawItems.push(...parseTrendsRss(xml, geo, nowIso));
    }
  }

  const merged = mergeTrendObservations(rawItems, priorTopics);
  const catalog = loadCatalog();
  const report = buildEditorialQueue(merged, catalog, {
    nowIso,
    pollIntervalMinutes: opts.intervalMinutes,
    geosPolled: [...TREND_GEOS],
    totalRawItems: rawItems.length,
  });

  if (opts.stateFile) {
    mkdirSync(dirname(opts.stateFile), { recursive: true });
    writeFileSync(
      opts.stateFile,
      JSON.stringify({ updatedAt: nowIso, pollIntervalMinutes: opts.intervalMinutes, topics: merged }, null, 2) + "\n",
    );
  }
  if (opts.outJson) {
    mkdirSync(dirname(opts.outJson), { recursive: true });
    writeFileSync(opts.outJson, JSON.stringify(report, null, 2) + "\n");
  }
  if (opts.outMd) {
    mkdirSync(dirname(opts.outMd), { recursive: true });
    writeFileSync(opts.outMd, formatEditorialQueueMarkdown(report));
  }

  console.log(
    JSON.stringify({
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
