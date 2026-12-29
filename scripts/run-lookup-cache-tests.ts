// Exercise Next's real unstable_cache with an in-memory incremental cache.
// No network, API credentials, or persistent data are used.
// Run with: npx tsx scripts/run-lookup-cache-tests.ts
import assert from "node:assert/strict";
import { AsyncLocalStorage } from "node:async_hooks";
import type { WorkStore } from "next/dist/server/app-render/work-async-storage.external";

async function main() {
  // Next's standalone test runtime does not bootstrap AsyncLocalStorage.
  Object.assign(globalThis, { AsyncLocalStorage });
  const { workAsyncStorage } = await import("next/dist/server/app-render/work-async-storage.external");
  const { lookup, suggest, WikipediaUnavailableError } = await import("../src/field/wiki");
  type Entry = { value: { kind: string; data: { body: string } }; isStale: boolean };
  const entries = new Map<string, Entry>();
  const keys: string[] = [];
  const logs: string[] = [];
  let fail = false;
  let calls = 0;
  const previousFetch = globalThis.fetch;
  const previousError = console.error;
  const incrementalCache = {
    async generateSimpleCacheKey(key: string) { keys.push(key); return key; },
    async get(key: string) { return entries.get(key) ?? null; },
    async set(key: string, value: Entry["value"]) { entries.set(key, { value, isStale: false }); },
  };
  async function request<T>(operation: () => Promise<T>) {
    const store = { incrementalCache, route: "/results", nextFetchId: 1, pendingRevalidates: {} } as unknown as WorkStore;
    const result = await workAsyncStorage.run(store, operation);
    await Promise.all(Object.values(store.pendingRevalidates ?? {}));
    return result;
  }
  const topic = "private-test-topic-C++";
  globalThis.fetch = (async (input: URL | string | Request) => {
    calls++;
    if (fail) throw new DOMException("mock timeout", "TimeoutError");
    const url = new URL(String(input));
    const title = url.searchParams.get("gsrsearch") ?? url.searchParams.get("gpssearch");
    return Response.json({ batchcomplete: true, query: { pages: [{ title, extract: "Mock extract" }] } });
  }) as typeof fetch;
  console.error = (...args: unknown[]) => { logs.push(args.map(String).join(" ")); };
  try {
    assert.equal((await request(() => lookup(topic))).first?.title, topic);
    assert.equal((await request(() => lookup(topic))).first?.title, topic);
    assert.equal(calls, 1, "warm cache must skip the upstream lookup");
    assert.equal((await request(() => lookup(topic.toLowerCase()))).first?.title, topic.toLowerCase());
    assert.equal((await request(() => lookup("東京"))).first?.title, "東京");
    assert.equal((await request(() => lookup("京都"))).first?.title, "京都");
    assert.equal((await request(() => suggest(topic)))[0]?.title, topic);
    assert.equal(calls, 5, "case, Unicode, and lookup/suggest cache entries remain separate");
    for (const entry of entries.values()) entry.isStale = true;
    fail = true;
    assert.equal((await request(() => lookup(topic))).first?.title, topic);
    assert.equal((await request(() => suggest(topic)))[0]?.title, topic);
    assert.equal(logs.length, 2, "real Next cache logged two failed stale refreshes");
    assert.ok(logs.every(line => line.includes("revalidating cache with key:")));
    assert.ok([...keys, ...logs].every(line => !line.includes(topic) && !line.includes(topic.toLowerCase())),
      "raw query must not be included in cache invocation keys or stale-refresh logs");
    const before = entries.size;
    await assert.rejects(request(() => lookup("uncached-test")), (e: unknown) =>
      e instanceof WikipediaUnavailableError && e.kind === "timeout");
    assert.equal(entries.size, before, "cold failures must not be cached as empty results");
    fail = false;
    assert.equal((await request(() => lookup("uncached-test"))).first?.title, "uncached-test");
    const callsBeforeBurst = calls;
    const burst = await Promise.all(Array.from({ length: 5 }, () => request(() => lookup("burst-test"))));
    assert.ok(burst.every(result => result.first?.title === "burst-test"));
    assert.equal(calls - callsBeforeBurst, 1, "five identical cold lookups coalesce");
    console.log("Lookup cache tests passed: warm hits, key isolation, stale failures, log minimization, and cold recovery.");
  } finally {
    globalThis.fetch = previousFetch;
    console.error = previousError;
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
