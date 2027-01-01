/**
 * Standalone Cloudflare Worker for V29 Google Trends RSS ingestion.
 * Uses official public Trending Now RSS feeds for US, IN, GB, AE, CA
 * on a configurable 30-60 minute Cron Trigger.
 *
 * Security & persistence:
 * - Persists a coherent single snapshot (`trends:snapshot:v1`) containing both
 *   cross-poll state and ranked editorial queue in Workers KV (`TRENDS_KV`).
 * - Deduplicates against all evergreen guides AND all explainers (approved + held drafts)
 *   without exposing held draft contents publicly.
 * - Serializes in-isolate runs and re-merges against latest KV snapshot before writing
 *   to prevent concurrent manual/cron runs from clobbering observations or mismatching state/queue.
 * - Editorial handoff endpoints (/queue, /queue.md, /state, /ingest) require a Bearer token
 *   configured via `TRENDS_HANDOFF_TOKEN` secret and fail closed when unconfigured.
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
import { ALL_EXPLAINER_CATALOG } from "../src/lib/trends/explainerCatalog.ts";

export const TRENDS_SNAPSHOT_KEY = "trends:snapshot:v1";

const PRIVATE_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "private, no-store",
};

let latestSnapshot = null;
let inFlightChain = Promise.resolve();

export function loadWorkerCatalog() {
  return [
    ...guides.map((g) => ({
      kind: "guide",
      slug: g.slug,
      title: g.title,
      topic: g.topic,
      category: g.category,
    })),
    ...ALL_EXPLAINER_CATALOG,
  ];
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

async function executeIngestion(env, options = {}) {
  const fetchImpl = options.fetchImpl ?? fetch;
  const nowIso = options.nowIso ?? new Date().toISOString();
  const pollMinutes = clampPollIntervalMinutes(Number(env?.TRENDS_POLL_MINUTES ?? 45));
  const kv = env?.TRENDS_KV ?? null;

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

  // Re-read the coherent KV snapshot immediately before merging & committing
  // so overlapping runs never drop another run's observations or mismatch state/queue.
  const previousSnapshot = kv ? await kv.get(TRENDS_SNAPSHOT_KEY, "json") : latestSnapshot;
  const previousRecords = Array.isArray(previousSnapshot?.state?.topics)
    ? previousSnapshot.state.topics
    : [];
  const nextVersion = Number(previousSnapshot?.version ?? 0) + 1;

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
  const report = { ...baseReport, ...status, snapshotVersion: nextVersion };

  const snapshot = {
    version: nextVersion,
    updatedAt: nowIso,
    state: {
      version: nextVersion,
      updatedAt: nowIso,
      pollIntervalMinutes: pollMinutes,
      geosPolled,
      ...status,
      topics: merged,
    },
    queue: report,
  };

  if (kv) {
    await kv.put(TRENDS_SNAPSHOT_KEY, JSON.stringify(snapshot));
  }
  latestSnapshot = snapshot;

  return {
    ok: true,
    preservedPrevious: false,
    persisted: Boolean(kv),
    version: nextVersion,
    report,
  };
}

export function runIngestion(env, options = {}) {
  if (options.bypassQueue) {
    return executeIngestion(env, options);
  }
  const next = inFlightChain.then(() => executeIngestion(env, options));
  inFlightChain = next.catch(() => {});
  return next;
}

async function readSnapshot(env) {
  if (env?.TRENDS_KV) {
    return env.TRENDS_KV.get(TRENDS_SNAPSHOT_KEY, "json");
  }
  return latestSnapshot;
}

const worker = {
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(runIngestion(env));
  },

  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health" && request.method === "GET") {
      const snapshot = latestSnapshot ?? (await readSnapshot(env));
      return Response.json(
        {
          ok: true,
          pollIntervalMinutes: clampPollIntervalMinutes(Number(env?.TRENDS_POLL_MINUTES ?? 45)),
          storageConfigured: Boolean(env?.TRENDS_KV),
          handoffConfigured: Boolean(env?.TRENDS_HANDOFF_TOKEN),
          snapshotVersion: snapshot?.version ?? 0,
          lastGeneratedAt: snapshot?.queue?.generatedAt ?? null,
          queuedCount: snapshot?.queue?.queuedCount ?? 0,
          degraded: Boolean(snapshot?.queue?.degraded),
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
            snapshotVersion: result.version,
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

      const snapshot = await readSnapshot(env);
      if (!snapshot) {
        return Response.json(
          { ok: false, error: "No trends snapshot persisted yet" },
          { status: 404, headers: PRIVATE_HEADERS },
        );
      }

      if (url.pathname === "/state") {
        return Response.json(snapshot.state, { headers: PRIVATE_HEADERS });
      }

      if (url.pathname === "/queue.md") {
        return new Response(formatEditorialQueueMarkdown(snapshot.queue), {
          status: 200,
          headers: {
            ...PRIVATE_HEADERS,
            "Content-Type": "text/markdown; charset=utf-8",
          },
        });
      }

      return Response.json(snapshot.queue, { headers: PRIVATE_HEADERS });
    }

    return new Response("Not Found", {
      status: 404,
      headers: PRIVATE_HEADERS,
    });
  },
};

export default worker;
