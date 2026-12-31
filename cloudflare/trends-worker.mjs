/**
 * Standalone Cloudflare Worker for V29 Google Trends RSS ingestion.
 * Uses official public Trending Now RSS feeds for US, IN, GB, AE, CA
 * on a configurable 30-60 minute Cron Trigger. Never auto-publishes.
 */
import {
  TREND_GEOS,
  buildEditorialQueue,
  buildTrendingFeedUrl,
  clampPollIntervalMinutes,
  mergeTrendObservations,
  parseTrendsRss,
} from "../src/lib/trends/ingestion.ts";

let latestReport = null;

async function runIngestion(env) {
  const nowIso = new Date().toISOString();
  const pollMinutes = clampPollIntervalMinutes(Number(env?.TRENDS_POLL_MINUTES ?? 45));
  const rawItems = [];

  for (const geo of TREND_GEOS) {
    const res = await fetch(buildTrendingFeedUrl(geo), {
      headers: { "User-Agent": "VisualizerWiki-TrendsIngest/1.0 (+https://www.visualizer.wiki)" },
    });
    if (res.ok) {
      const xml = await res.text();
      rawItems.push(...parseTrendsRss(xml, geo, nowIso));
    }
  }

  const merged = mergeTrendObservations(rawItems, []);
  latestReport = buildEditorialQueue(merged, [], {
    nowIso,
    pollIntervalMinutes: pollMinutes,
    geosPolled: [...TREND_GEOS],
    totalRawItems: rawItems.length,
  });
  return latestReport;
}

const worker = {
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(runIngestion(env));
  },

  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json(
        {
          ok: true,
          pollIntervalMinutes: clampPollIntervalMinutes(Number(env?.TRENDS_POLL_MINUTES ?? 45)),
          lastGeneratedAt: latestReport?.generatedAt ?? null,
          queuedCount: latestReport?.queuedCount ?? 0,
        },
        { headers: { "X-Robots-Tag": "noindex, nofollow" } },
      );
    }
    return new Response("Not Found", {
      status: 404,
      headers: { "X-Robots-Tag": "noindex, nofollow" },
    });
  },
};

export default worker;
