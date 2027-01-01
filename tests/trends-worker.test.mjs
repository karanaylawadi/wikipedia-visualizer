import test from "node:test";
import assert from "node:assert/strict";
import worker, {
  loadWorkerCatalog,
  runIngestion,
} from "../cloudflare/trends-worker.mjs";

function createMemoryD1() {
  let row = null;
  return {
    getRow() {
      return row;
    },
    prepare(sql) {
      let args = [];
      return {
        bind(...params) {
          args = params;
          return this;
        },
        async run() {
          if (sql.startsWith("CREATE TABLE")) {
            return { success: true, meta: { changes: 0 } };
          }
          if (sql.startsWith("INSERT INTO trends_snapshots")) {
            if (row !== null) return { success: true, meta: { changes: 0 } };
            row = { id: 1, version: args[0], updated_at: args[1], payload: args[2] };
            return { success: true, meta: { changes: 1 } };
          }
          if (sql.startsWith("UPDATE trends_snapshots")) {
            const [nextVer, updatedAt, payload, expectedVer] = args;
            if (!row || row.version !== expectedVer) {
              return { success: true, meta: { changes: 0 } };
            }
            row = { id: 1, version: nextVer, updated_at: updatedAt, payload };
            return { success: true, meta: { changes: 1 } };
          }
          throw new Error(`Unexpected SQL: ${sql}`);
        },
        async first() {
          if (sql.startsWith("SELECT version, payload")) {
            return row ? { version: row.version, payload: row.payload } : null;
          }
          throw new Error(`Unexpected SQL: ${sql}`);
        },
      };
    },
  };
}

function makeRss(items) {
  const body = items
    .map(
      ({ title, traffic = "10,000+", newsTitle = title }) => `
    <item>
      <title>${title}</title>
      <ht:approx_traffic>${traffic}</ht:approx_traffic>
      <pubDate>Thu, 31 Dec 2026 18:00:00 +0000</pubDate>
      <ht:news_item>
        <ht:news_item_title>${newsTitle}</ht:news_item_title>
        <ht:news_item_url>https://science.nasa.gov/example</ht:news_item_url>
        <ht:news_item_source>NASA</ht:news_item_source>
      </ht:news_item>
    </item>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?><rss xmlns:ht="https://trends.google.com/trending/rss" version="2.0"><channel>${body}</channel></rss>`;
}

test("loadWorkerCatalog includes all guides and all explainers (approved + held)", () => {
  const catalog = loadWorkerCatalog();
  const guideCount = catalog.filter((c) => c.kind === "guide").length;
  const explainerCount = catalog.filter((c) => c.kind === "explainer").length;
  assert.equal(guideCount, 235);
  assert.equal(explainerCount, 21);
});

test("trends-worker fails closed when TRENDS_HANDOFF_TOKEN is unset or invalid", async () => {
  const db = createMemoryD1();

  const unconfigured = await worker.fetch(new Request("https://internal/queue"), {
    TRENDS_DB: db,
  });
  assert.equal(unconfigured.status, 503);
  assert.equal(unconfigured.headers.get("X-Robots-Tag"), "noindex, nofollow");

  const env = { TRENDS_DB: db, TRENDS_HANDOFF_TOKEN: "secret-handoff-token" };
  const missingAuth = await worker.fetch(new Request("https://internal/queue"), env);
  assert.equal(missingAuth.status, 401);

  const wrongAuth = await worker.fetch(
    new Request("https://internal/queue.md", {
      headers: { Authorization: "Bearer wrong-token" },
    }),
    env,
  );
  assert.equal(wrongAuth.status, 401);

  const health = await worker.fetch(new Request("https://internal/health"), env);
  assert.equal(health.status, 200);
  const healthJson = await health.json();
  assert.equal(healthJson.storageConfigured, true);
  assert.equal(healthJson.strongConsistencyConfigured, true);
  assert.equal(healthJson.handoffConfigured, true);
  assert.equal(healthJson.snapshotVersion, 0);
  assert.equal("queue" in healthJson, false);
});

test("trends-worker persists coherent D1 snapshot, /health reads D1 directly, and preserves on total failure", async () => {
  const db = createMemoryD1();
  const env = {
    TRENDS_DB: db,
    TRENDS_HANDOFF_TOKEN: "secret-handoff-token",
    TRENDS_POLL_MINUTES: "45",
  };

  let capturedSignal = null;
  const poll1 = await runIngestion(env, {
    nowIso: "2027-01-01T07:00:00.000Z",
    retryDelayMs: 0,
    staggerMs: 0,
    catalog: [],
    fetchImpl: async (url, init) => {
      capturedSignal = init?.signal;
      if (url.includes("geo=US")) {
        return new Response(
          makeRss([{ title: "Coronal mass ejection aurora", traffic: "50,000+" }]),
          { status: 200 },
        );
      }
      return new Response("upstream error", { status: 503 });
    },
  });
  assert.equal(capturedSignal instanceof AbortSignal, true);
  assert.equal(poll1.ok, true);
  assert.equal(poll1.persisted, true);
  assert.equal(poll1.version, 1);
  assert.equal(poll1.report.degraded, true);
  assert.deepEqual(poll1.report.failedGeos, ["IN", "GB", "AE", "CA"]);

  const snapshotBeforeFailure = db.getRow().payload;

  const totalFailure = await runIngestion(env, {
    nowIso: "2027-01-01T08:30:00.000Z",
    retryDelayMs: 0,
    staggerMs: 0,
    catalog: [],
    fetchImpl: async () => new Response("blocked", { status: 403 }),
  });
  assert.equal(totalFailure.ok, false);
  assert.equal(totalFailure.preservedPrevious, true);
  assert.equal(db.getRow().payload, snapshotBeforeFailure);

  // /health reads directly from D1 (a fresh DB instance with version 0 must show 0, not isolate-local latestSnapshot)
  const freshHealth = await worker.fetch(
    new Request("https://internal/health"),
    { TRENDS_DB: createMemoryD1(), TRENDS_HANDOFF_TOKEN: "secret-handoff-token" },
  );
  assert.equal((await freshHealth.json()).snapshotVersion, 0);

  const authHeaders = { Authorization: "Bearer secret-handoff-token" };
  const queueRes = await worker.fetch(
    new Request("https://internal/queue", { headers: authHeaders }),
    env,
  );
  assert.equal(queueRes.status, 200);
  assert.equal(queueRes.headers.get("Cache-Control"), "private, no-store");
  const queueJson = await queueRes.json();
  assert.equal(queueJson.snapshotVersion, 1);
  assert.equal(queueJson.queuedCount, 1);

  const mdRes = await worker.fetch(
    new Request("https://internal/queue.md", { headers: authHeaders }),
    env,
  );
  assert.equal(mdRes.status, 200);
  assert.match(await mdRes.text(), /Coronal mass ejection aurora/);

  const stateRes = await worker.fetch(
    new Request("https://internal/state", { headers: authHeaders }),
    env,
  );
  assert.equal(stateRes.status, 200);
  const stateJson = await stateRes.json();
  assert.equal(stateJson.version, 1);
  assert.equal(stateJson.topics.length, 1);
});

test("trends-worker resolves cross-isolate D1 CAS conflicts without losing observations", async () => {
  const db = createMemoryD1();
  const env = {
    TRENDS_DB: db,
    TRENDS_HANDOFF_TOKEN: "secret-handoff-token",
    TRENDS_POLL_MINUTES: "45",
  };

  let releaseIsolateA;
  const isolateAReadyToCommit = new Promise((resolve) => {
    releaseIsolateA = resolve;
  });

  const isolateAPromise = runIngestion(env, {
    bypassQueue: true,
    nowIso: "2027-01-01T09:00:00.000Z",
    retryDelayMs: 0,
    staggerMs: 0,
    catalog: [],
    fetchImpl: async (url) => {
      if (url.includes("geo=US")) {
        return new Response(
          makeRss([{ title: "Coronal mass ejection aurora", traffic: "50,000+" }]),
          { status: 200 },
        );
      }
      return new Response("upstream error", { status: 503 });
    },
    beforeCasWrite: async () => {
      await isolateAReadyToCommit;
    },
  });

  const isolateB = await runIngestion(env, {
    bypassQueue: true,
    nowIso: "2027-01-01T09:00:02.000Z",
    retryDelayMs: 0,
    staggerMs: 0,
    catalog: [],
    fetchImpl: async (url) => {
      if (url.includes("geo=GB")) {
        return new Response(
          makeRss([{ title: "Total solar eclipse 2027", traffic: "100,000+" }]),
          { status: 200 },
        );
      }
      return new Response("upstream error", { status: 503 });
    },
  });
  assert.equal(isolateB.version, 1);
  releaseIsolateA();

  const isolateA = await isolateAPromise;
  assert.equal(isolateA.version, 2);

  const authHeaders = { Authorization: "Bearer secret-handoff-token" };
  const queueRes = await worker.fetch(new Request("https://internal/queue", { headers: authHeaders }), env);
  assert.equal(queueRes.status, 200);
  const queueJson = await queueRes.json();
  assert.equal(queueJson.snapshotVersion, 2);
  assert.equal(queueJson.queuedCount, 2);
});

test("trends-worker retries transient geo failures once, records geoErrors, and queues eligible sourced topics", async () => {
  const db = createMemoryD1();
  const env = {
    TRENDS_DB: db,
    TRENDS_HANDOFF_TOKEN: "secret-handoff-token",
    TRENDS_POLL_MINUTES: "45",
  };
  let usAttempts = 0;

  const result = await runIngestion(env, {
    nowIso: "2027-01-01T10:00:00.000Z",
    retryDelayMs: 0,
    staggerMs: 0,
    catalog: [],
    fetchImpl: async (url) => {
      if (url.includes("geo=US")) {
        usAttempts += 1;
        if (usAttempts === 1) return new Response("rate limited", { status: 429 });
        return new Response(
          makeRss([
            {
              title: "Total solar eclipse 2027",
              traffic: "100,000+",
              newsTitle: "NASA previews August 2027 total solar eclipse path",
            },
          ]),
          { status: 200 },
        );
      }
      if (url.includes("geo=GB")) return new Response("not xml", { status: 200 });
      return new Response("blocked", { status: 403 });
    },
  });

  assert.equal(usAttempts, 2);
  assert.equal(result.ok, true);
  assert.deepEqual(result.report.geosPolled, ["US"]);
  assert.deepEqual(result.report.failedGeos, ["IN", "GB", "AE", "CA"]);
  assert.equal(
    result.report.geoErrors.find((e) => e.geo === "GB")?.reason,
    "invalid-rss",
  );
  assert.equal(
    result.report.geoErrors.find((e) => e.geo === "CA")?.reason,
    "http-403",
  );
  assert.equal(result.report.queuedCount, 1);
  assert.equal(result.report.queue[0].status, "queued-for-claude");
  assert.equal(result.report.queue[0].topic, "Total solar eclipse 2027");
  assert.equal(result.report.queue[0].matchedDomain, "astronomy-space");
  assert.ok(result.report.queue[0].opportunityScore >= 50);
  const stateJson = await (
    await worker.fetch(
      new Request("https://internal/state", {
        headers: { Authorization: "Bearer secret-handoff-token" },
      }),
      env,
    )
  ).json();
  assert.equal(stateJson.topics[0].newsItems[0].source, "NASA");
});

