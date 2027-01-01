/**
 * Standalone Cloudflare Worker for V29 Google Trends RSS ingestion.
 * Uses official public Trending Now RSS feeds for US, IN, GB, AE, CA
 * on a configurable 30-60 minute Cron Trigger.
 *
 * Security & persistence:
 * - Uses Cloudflare D1 (`TRENDS_DB`) as the sole authoritative store with atomic
 *   compare-and-swap (CAS) on a coherent single snapshot (`trends_snapshots` id=1).
 * - `/health` and all editorial handoff routes read directly from D1 rather than
 *   isolate-local memory, eliminating stale-mirror and cross-isolate drift.
 * - Deduplicates against all evergreen guides AND all explainers (approved + held drafts)
 *   without exposing held draft contents publicly.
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

const PRIVATE_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "private, no-store",
};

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

async function ensureD1Schema(db) {
  await db
    .prepare(
      "CREATE TABLE IF NOT EXISTS trends_snapshots (id INTEGER PRIMARY KEY CHECK (id = 1), version INTEGER NOT NULL, updated_at TEXT NOT NULL, payload TEXT NOT NULL)",
    )
    .run();
}

async function readD1Snapshot(db) {
  await ensureD1Schema(db);
  const row = await db
    .prepare("SELECT version, payload FROM trends_snapshots WHERE id = 1")
    .first();
  if (!row || typeof row.payload !== "string") return null;
  const parsed = JSON.parse(row.payload);
  return { ...parsed, version: Number(row.version ?? parsed.version ?? 0) };
}

async function commitWithD1Cas(db, buildSnapshotForBase, maxAttempts = 5) {
  await ensureD1Schema(db);
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const current = await readD1Snapshot(db);
    const snapshot = buildSnapshotForBase(current);
    const payload = JSON.stringify(snapshot);
    if (!current) {
      const res = await db
        .prepare(
          "INSERT INTO trends_snapshots (id, version, updated_at, payload) VALUES (1, ?, ?, ?) ON CONFLICT(id) DO NOTHING",
        )
        .bind(snapshot.version, snapshot.updatedAt, payload)
        .run();
      if (Number(res?.meta?.changes ?? 0) === 1) return snapshot;
    } else {
      const res = await db
        .prepare(
          "UPDATE trends_snapshots SET version = ?, updated_at = ?, payload = ? WHERE id = 1 AND version = ?",
        )
        .bind(snapshot.version, snapshot.updatedAt, payload, current.version)
        .run();
      if (Number(res?.meta?.changes ?? 0) === 1) return snapshot;
    }
  }
  throw new Error("Cross-isolate CAS conflict exceeded max retries");
}

async function fetchGeoFeedWithRetry(geo, fetchImpl, nowIso, delayMs = 250) {
  const url = buildTrendingFeedUrl(geo);
  let lastReason = "unknown-error";
  let lastStatus = null;

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const res = await fetchImpl(url, {
        signal: AbortSignal.timeout(12_000),
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; VisualizerWiki-TrendsIngest/1.0; +https://www.visualizer.wiki)",
          Accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
          "Accept-Language": "en-US,en;q=0.9",
        },
      });
      lastStatus = res.status;
      if (!res.ok) {
        lastReason = `http-${res.status}`;
      } else {
        const xml = await res.text();
        if (!/<rss\b/i.test(xml) || !/<\/rss\s*>/i.test(xml)) {
          lastReason = "invalid-rss";
        } else {
          return { ok: true, items: parseTrendsRss(xml, geo, nowIso), attempts: attempt };
        }
      }
    } catch (err) {
      lastStatus = null;
      lastReason = err?.name === "TimeoutError" || err?.name === "AbortError" ? "timeout" : "network-error";
    }

    if (attempt < 2 && delayMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  return { ok: false, geo, reason: lastReason, status: lastStatus, attempts: 2 };
}

async function executeIngestion(env, options = {}) {
  const fetchImpl = options.fetchImpl ?? fetch;
  const nowIso = options.nowIso ?? new Date().toISOString();
  const pollMinutes = clampPollIntervalMinutes(Number(env?.TRENDS_POLL_MINUTES ?? 45));
  const retryDelayMs = options.retryDelayMs ?? 250;
  const staggerMs = options.staggerMs ?? 120;
  const db = env?.TRENDS_DB ?? null;
  if (!db) {
    throw new Error("TRENDS_DB D1 binding is required");
  }

  const rawItems = [];
  const geosPolled = [];
  const failedGeos = [];
  const geoErrors = [];

  for (let i = 0; i < TREND_GEOS.length; i += 1) {
    const geo = TREND_GEOS[i];
    if (i > 0 && staggerMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, staggerMs));
    }
    const result = await fetchGeoFeedWithRetry(geo, fetchImpl, nowIso, retryDelayMs);
    if (result.ok) {
      geosPolled.push(geo);
      rawItems.push(...result.items);
    } else {
      failedGeos.push(geo);
      geoErrors.push({
        geo,
        reason: result.reason,
        status: result.status,
        attempts: result.attempts,
      });
    }
  }

  if (geosPolled.length === 0) {
    return {
      ok: false,
      preservedPrevious: true,
      failedGeos,
      geoErrors,
      persisted: false,
      generatedAt: nowIso,
    };
  }

  const catalog = options.catalog ?? loadWorkerCatalog();
  const cutoff = Date.parse(nowIso) - 72 * 60 * 60 * 1000;
  const status = { failedGeos, geoErrors, degraded: failedGeos.length > 0 };

  const buildSnapshotForBase = (previousSnapshot) => {
    const previousRecords = Array.isArray(previousSnapshot?.state?.topics)
      ? previousSnapshot.state.topics
      : [];
    const nextVersion = Number(previousSnapshot?.version ?? 0) + 1;
    const merged = mergeTrendObservations(rawItems, previousRecords).filter(
      (topic) => Date.parse(topic.lastSeenAt) >= cutoff,
    );
    const baseReport = buildEditorialQueue(merged, catalog, {
      nowIso,
      pollIntervalMinutes: pollMinutes,
      geosPolled,
      totalRawItems: rawItems.length,
    });
    const report = { ...baseReport, ...status, snapshotVersion: nextVersion };
    return {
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
  };

  if (typeof options.beforeCasWrite === "function") {
    await options.beforeCasWrite();
  }
  const snapshot = await commitWithD1Cas(db, buildSnapshotForBase);

  return {
    ok: true,
    preservedPrevious: false,
    persisted: true,
    version: snapshot.version,
    report: snapshot.queue,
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
  if (!env?.TRENDS_DB) return null;
  return readD1Snapshot(env.TRENDS_DB);
}

const worker = {
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(runIngestion(env));
  },

  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health" && request.method === "GET") {
      const snapshot = await readSnapshot(env);
      return Response.json(
        {
          ok: true,
          pollIntervalMinutes: clampPollIntervalMinutes(Number(env?.TRENDS_POLL_MINUTES ?? 45)),
          storageConfigured: Boolean(env?.TRENDS_DB),
          strongConsistencyConfigured: Boolean(env?.TRENDS_DB),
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

      if (!env?.TRENDS_DB) {
        return Response.json(
          { ok: false, error: "Durable D1 storage not configured" },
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
            geoErrors: result.report.geoErrors ?? [],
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
