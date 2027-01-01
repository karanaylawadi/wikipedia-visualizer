import test from "node:test";
import assert from "node:assert/strict";
import worker, {
  TRENDS_SNAPSHOT_KEY,
  loadWorkerCatalog,
  runIngestion,
} from "../cloudflare/trends-worker.mjs";

function createMemoryKv() {
  const store = new Map();
  return {
    store,
    async get(key, type) {
      const raw = store.get(key);
      if (raw === undefined) return null;
      return type === "json" ? JSON.parse(raw) : raw;
    },
    async put(key, value) {
      store.set(key, String(value));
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
  assert.equal(guideCount, 225);
  assert.equal(explainerCount, 21);
});

test("trends-worker fails closed when TRENDS_HANDOFF_TOKEN is unset or invalid", async () => {
  const kv = createMemoryKv();

  const unconfigured = await worker.fetch(new Request("https://internal/queue"), {
    TRENDS_KV: kv,
  });
  assert.equal(unconfigured.status, 503);
  assert.equal(unconfigured.headers.get("X-Robots-Tag"), "noindex, nofollow");

  const env = { TRENDS_KV: kv, TRENDS_HANDOFF_TOKEN: "secret-handoff-token" };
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
  assert.equal(healthJson.handoffConfigured, true);
  assert.equal("queue" in healthJson, false);
});

test("trends-worker persists coherent KV snapshot, preserves on total failure, and serves authenticated handoff", async () => {
  const kv = createMemoryKv();
  const env = {
    TRENDS_KV: kv,
    TRENDS_HANDOFF_TOKEN: "secret-handoff-token",
    TRENDS_POLL_MINUTES: "45",
  };

  let capturedSignal = null;
  const poll1 = await runIngestion(env, {
    nowIso: "2027-01-01T07:00:00.000Z",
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

  const snap1 = await kv.get(TRENDS_SNAPSHOT_KEY, "json");
  assert.equal(snap1.state.topics.length, 1);
  assert.equal(snap1.state.version, snap1.queue.snapshotVersion);
  const firstDetected = snap1.state.topics[0].firstDetectedAt;

  // Concurrent overlapping runs (e.g. manual + cron) must not lose observations or mismatch state/queue
  const [concurrentA, concurrentB] = await Promise.all([
    runIngestion(env, {
      nowIso: "2027-01-01T07:45:00.000Z",
      catalog: [],
      fetchImpl: async (url) => {
        if (url.includes("geo=GB")) {
          return new Response(
            makeRss([{ title: "coronal mass ejection aurora", traffic: "20,000+" }]),
            { status: 200 },
          );
        }
        return new Response("upstream error", { status: 503 });
      },
    }),
    runIngestion(env, {
      nowIso: "2027-01-01T07:45:05.000Z",
      catalog: [],
      fetchImpl: async (url) => {
        if (url.includes("geo=AE")) {
          return new Response(
            makeRss([{ title: "Total solar eclipse 2027", traffic: "100,000+" }]),
            { status: 200 },
          );
        }
        return new Response("upstream error", { status: 503 });
      },
    }),
  ]);
  assert.equal(concurrentA.ok, true);
  assert.equal(concurrentB.ok, true);

  const snapAfterConcurrent = await kv.get(TRENDS_SNAPSHOT_KEY, "json");
  assert.equal(snapAfterConcurrent.version, 3);
  assert.equal(snapAfterConcurrent.state.version, 3);
  assert.equal(snapAfterConcurrent.queue.snapshotVersion, 3);
  assert.equal(snapAfterConcurrent.state.topics.length, 2);
  const cme = snapAfterConcurrent.state.topics.find((t) =>
    t.topic.toLowerCase().includes("coronal mass ejection"),
  );
  assert.equal(cme.firstDetectedAt, firstDetected);
  assert.deepEqual(cme.geos.sort(), ["GB", "US"]);

  const snapshotBeforeFailure = await kv.get(TRENDS_SNAPSHOT_KEY, "text");

  const totalFailure = await runIngestion(env, {
    nowIso: "2027-01-01T08:30:00.000Z",
    catalog: [],
    fetchImpl: async () => new Response("blocked", { status: 403 }),
  });
  assert.equal(totalFailure.ok, false);
  assert.equal(totalFailure.preservedPrevious, true);
  assert.equal(await kv.get(TRENDS_SNAPSHOT_KEY, "text"), snapshotBeforeFailure);

  const authHeaders = { Authorization: "Bearer secret-handoff-token" };
  const queueRes = await worker.fetch(
    new Request("https://internal/queue", { headers: authHeaders }),
    env,
  );
  assert.equal(queueRes.status, 200);
  assert.equal(queueRes.headers.get("Cache-Control"), "private, no-store");
  const queueJson = await queueRes.json();
  assert.equal(queueJson.snapshotVersion, 3);
  assert.equal(queueJson.queuedCount, 2);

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
  assert.equal(stateJson.version, 3);
  assert.equal(stateJson.topics.length, 2);
});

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

test("trends-worker resolves cross-isolate D1 CAS conflicts without losing observations", async () => {
  const db = createMemoryD1();
  const kv = createMemoryKv();
  const env = {
    TRENDS_DB: db,
    TRENDS_KV: kv,
    TRENDS_HANDOFF_TOKEN: "secret-handoff-token",
    TRENDS_POLL_MINUTES: "45",
  };

  // Isolate A starts first, pauses before CAS write while Isolate B commits version 1,
  // simulating two separate Worker isolates racing across the edge.
  let releaseIsolateA;
  const isolateAReadyToCommit = new Promise((resolve) => {
    releaseIsolateA = resolve;
  });

  const isolateAPromise = runIngestion(env, {
    bypassQueue: true,
    nowIso: "2027-01-01T09:00:00.000Z",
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

