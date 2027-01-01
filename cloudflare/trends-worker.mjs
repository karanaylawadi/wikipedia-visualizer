/**
 * Standalone Cloudflare Worker for V29 Google Trends RSS ingestion.
 * Uses official public Trending Now RSS feeds for US, IN, GB, AE, CA
 * on a configurable 30-60 minute Cron Trigger.
 *
 * Security & persistence:
 * - Persists cross-poll state and the ranked editorial queue privately in Workers KV (`TRENDS_KV`).
 * - Editorial handoff endpoints (/queue, /queue.md, /state, /ingest) require a Bearer token
 *   configured via `TRENDS_HANDOFF_TOKEN` secret and fail closed when unconfigured.
 * - Never auto-publishes articles or exposes queue contents unauthenticated.
 */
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

export const TRENDS_STATE_KEY = "trends:state:v1";
export const TRENDS_QUEUE_KEY = "trends:queue:v1";

const PRIVATE_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "private, no-store",
};

let latestReport = null;

function loadWorkerCatalog() {
  return guides.map((g) => ({
    kind: "guide",
    slug: g.slug,
    title: g.title,
    topic: g.topic,
    category: g.category,
  }));
}

async function constantTimeBearerMatch(authHeader, expectedToken) {
  if (!authHeader || !expectedToken) return false;
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) return false;
  const provided = match[1].trim();
  if (!provided) return false;

  const encoder = new TextEncoder();
  const [aHash, bHash] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(provided)),
    crypto.subtle.digest("SHA-256", encoder.encode(expectedToken)),
  ]);
  const a = new Uint8Array(aHash);
  const b = new Uint8Array(bHash);
  if (typeof crypto.subtle.timingSafeEqual === "function") {
    return crypto.subtle.timingSafeEqual(a, b);
  }
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function requireEditorialAuth(request, env) {
  const expected = env?.TRENDS_HANDOFF_TOKEN;
  if (!expected || typeof expected !== "string" || expected.trim().length === 0) {
    return Response.json(
      { ok: false, error: "Editorial handoff token not configured" },
      { status: 503, headers: PRIVATE_HEADERS },
    );
  }
  const authorized = await constantTimeBearerMatch(
    request.headers.get("Authorization"),
    expected.trim(),
  );
  if (!authorized) {
    return Response.json(
      { ok: false, error: "Unauthorized" },
      {
        status: 401,
        headers: {
          ...PRIVATE_HEADERS,
          "WWW-Authenticate": 'Bearer realm="visualizer-trends-handoff"',
        },
      },
    );
  }
  return null;
}

export async function runIngestion(env, options = {}) {
  const fetchImpl = options.fetchImpl ?? fetch;
  const nowIso = options.nowIso ?? new Date().toISOString();
  const pollMinutes = clampPollIntervalMinutes(Number(env?.TRENDS_POLL_MINUTES ?? 45));
  const kv = env?.TRENDS_KV ?? null;

  const previousState = kv ? await kv.get(TRENDS_STATE_KEY, "json") : null;
  const previousRecords = Array.isArray(previousState?.topics) ? previousState.topics : [];

  const rawItems = [];
  const geosPolled = [];
  const failedGeos = [];

  const settled = await Promise.allSettled(
    TREND_GEOS.map(async (geo) => {
      const res = await fetchImpl(buildTrendingFeedUrl(geo), {
        signal: AbortSignal.timeout(12_000),
        headers: { "User-Agent": "VisualizerWiki-TrendsIngest/1.0 (+https://www.visualizer.wiki)" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const xml = await res.text();
      if (!/<rss\b/i.test(xml) || !/<\/rss\s*>/i.test(xml)) throw new Error("Invalid RSS");
      return parseTrendsRss(xml, geo, nowIso);
    }),
  );

  settled.forEach((result, i) => {
    const geo = TREND_GEOS[i];
    if (result.status === "fulfilled") {
      geosPolled.push(geo);
      rawItems.push(...result.value);
    } else {
      failedGeos.push(geo);
    }
  });

  if (geosPolled.length === 0) {
    return {
      ok: false,
      preservedPrevious: true,
      failedGeos,
      persisted: false,
      generatedAt: nowIso,
    };
  }

  const cutoff = Date.parse(nowIso) - 72 * 60 * 60 * 1000;
  const merged = mergeTrendObservations(rawItems, previousRecords).filter(
    (topic) => Date.parse(topic.lastSeenAt) >= cutoff,
  );
  const catalog = options.catalog ?? loadWorkerCatalog();
  const baseReport = buildEditorialQueue(merged, catalog, {
    nowIso,
    pollIntervalMinutes: pollMinutes,
    geosPolled,
    totalRawItems: rawItems.length,
  });
  const status = { failedGeos, degraded: failedGeos.length > 0 };
  const report = { ...baseReport, ...status };

  const nextState = {
    updatedAt: nowIso,
    pollIntervalMinutes: pollMinutes,
    geosPolled,
    ...status,
    topics: merged,
  };

  if (kv) {
    await Promise.all([
      kv.put(TRENDS_STATE_KEY, JSON.stringify(nextState)),
      kv.put(TRENDS_QUEUE_KEY, JSON.stringify(report)),
    ]);
  }
  latestReport = report;

  return {
    ok: true,
    preservedPrevious: false,
    persisted: Boolean(kv),
    report,
  };
}

const worker = {
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(runIngestion(env));
  },

  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health" && request.method === "GET") {
      const storedQueue =
        latestReport ?? (env?.TRENDS_KV ? await env.TRENDS_KV.get(TRENDS_QUEUE_KEY, "json") : null);
      return Response.json(
        {
          ok: true,
          pollIntervalMinutes: clampPollIntervalMinutes(Number(env?.TRENDS_POLL_MINUTES ?? 45)),
          storageConfigured: Boolean(env?.TRENDS_KV),
          handoffConfigured: Boolean(env?.TRENDS_HANDOFF_TOKEN),
          lastGeneratedAt: storedQueue?.generatedAt ?? null,
          queuedCount: storedQueue?.queuedCount ?? 0,
          degraded: Boolean(storedQueue?.degraded),
        },
        { headers: PRIVATE_HEADERS },
      );
    }

    if (
      url.pathname === "/queue" ||
      url.pathname === "/queue.md" ||
      url.pathname === "/state" ||
      url.pathname === "/ingest"
    ) {
      const authError = await requireEditorialAuth(request, env);
      if (authError) return authError;

      if (!env?.TRENDS_KV) {
        return Response.json(
          { ok: false, error: "Durable KV storage not configured" },
          { status: 503, headers: PRIVATE_HEADERS },
        );
      }

      if (url.pathname === "/ingest") {
        if (request.method !== "POST") {
          return Response.json(
            { ok: false, error: "Method Not Allowed" },
            { status: 405, headers: { ...PRIVATE_HEADERS, Allow: "POST" } },
          );
        }
        const result = await runIngestion(env);
        if (!result.ok) {
          return Response.json(result, { status: 502, headers: PRIVATE_HEADERS });
        }
        return Response.json(
          {
            ok: true,
            persisted: result.persisted,
            generatedAt: result.report.generatedAt,
            queuedCount: result.report.queuedCount,
            degraded: result.report.degraded,
            failedGeos: result.report.failedGeos,
          },
          { headers: PRIVATE_HEADERS },
        );
      }

      if (request.method !== "GET") {
        return Response.json(
          { ok: false, error: "Method Not Allowed" },
          { status: 405, headers: { ...PRIVATE_HEADERS, Allow: "GET" } },
        );
      }

      if (url.pathname === "/state") {
        const state = await env.TRENDS_KV.get(TRENDS_STATE_KEY, "json");
        if (!state) {
          return Response.json(
            { ok: false, error: "No trends state persisted yet" },
            { status: 404, headers: PRIVATE_HEADERS },
          );
        }
        return Response.json(state, { headers: PRIVATE_HEADERS });
      }

      const queue = await env.TRENDS_KV.get(TRENDS_QUEUE_KEY, "json");
      if (!queue) {
        return Response.json(
          { ok: false, error: "No editorial queue persisted yet" },
          { status: 404, headers: PRIVATE_HEADERS },
        );
      }

      if (url.pathname === "/queue.md") {
        return new Response(formatEditorialQueueMarkdown(queue), {
          status: 200,
          headers: {
            ...PRIVATE_HEADERS,
            "Content-Type": "text/markdown; charset=utf-8",
          },
        });
      }

      return Response.json(queue, { headers: PRIVATE_HEADERS });
    }

    return new Response("Not Found", {
      status: 404,
      headers: PRIVATE_HEADERS,
    });
  },
};

export default worker;
