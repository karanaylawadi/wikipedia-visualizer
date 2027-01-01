import test from "node:test";
import assert from "node:assert/strict";
import worker, {
  TRENDS_QUEUE_KEY,
  TRENDS_STATE_KEY,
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

test("trends-worker persists cross-poll KV state, preserves on total failure, and serves authenticated handoff", async () => {
  const kv = createMemoryKv();
  const env = {
    TRENDS_KV: kv,
    TRENDS_HANDOFF_TOKEN: "secret-handoff-token",
    TRENDS_POLL_MINUTES: "45",
  };

  const poll1 = await runIngestion(env, {
    nowIso: "2027-01-01T07:00:00.000Z",
    catalog: [],
    fetchImpl: async (url, options) => {
      assert.ok(options.signal instanceof AbortSignal);
      if (url.includes("geo=US")) {
        return new Response(
          makeRss([{ title: "Coronal mass ejection aurora", traffic: "50,000+" }]),
          { status: 200 },
        );
      }
      return new Response("upstream error", { status: 503 });
    },
  });
  assert.equal(poll1.ok, true);
  assert.equal(poll1.persisted, true);
  assert.equal(poll1.report.degraded, true);
  assert.deepEqual(poll1.report.failedGeos, ["IN", "GB", "AE", "CA"]);

  const state1 = await kv.get(TRENDS_STATE_KEY, "json");
  assert.equal(state1.topics.length, 1);
  const firstDetected = state1.topics[0].firstDetectedAt;

  const poll2 = await runIngestion(env, {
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
  });
  assert.equal(poll2.ok, true);
  const state2 = await kv.get(TRENDS_STATE_KEY, "json");
  assert.equal(state2.topics[0].firstDetectedAt, firstDetected);
  assert.deepEqual(state2.topics[0].geos.sort(), ["GB", "US"]);

  const queueSnapshotBeforeFailure = await kv.get(TRENDS_QUEUE_KEY, "text");

  const totalFailure = await runIngestion(env, {
    nowIso: "2027-01-01T08:30:00.000Z",
    catalog: [],
    fetchImpl: async () => new Response("blocked", { status: 403 }),
  });
  assert.equal(totalFailure.ok, false);
  assert.equal(totalFailure.preservedPrevious, true);
  assert.equal(await kv.get(TRENDS_QUEUE_KEY, "text"), queueSnapshotBeforeFailure);

  const authHeaders = { Authorization: "Bearer secret-handoff-token" };
  const queueRes = await worker.fetch(
    new Request("https://internal/queue", { headers: authHeaders }),
    env,
  );
  assert.equal(queueRes.status, 200);
  assert.equal(queueRes.headers.get("Cache-Control"), "private, no-store");
  const queueJson = await queueRes.json();
  assert.equal(queueJson.queuedCount, 1);
  assert.equal(queueJson.queue[0].topic, "Coronal mass ejection aurora");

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
  assert.equal(stateJson.topics.length, 1);
});
