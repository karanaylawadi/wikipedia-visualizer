// Regression tests for the V21 reliability work: the fast lookup path
// stays fast and honest, and the optional AI path cannot spend money it
// should not spend.
//
// Every case here is deterministic. `fetch` is mocked, no API key is
// read, and nothing in this file can reach Wikipedia or Gemini, so the
// suite is safe to run in CI and costs no quota.
//
// Run with: npx tsx scripts/run-reliability-tests.ts

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { singleFlight, inFlightKeyCount } from "../src/lib/net/singleFlight";
import { wiki, WikipediaUnavailableError } from "../src/field/wiki";
import {
  screenAnalyzeRequest,
  hasQuotaFailure,
  compilerProducedRealOutput,
  hasReadableContent,
  shouldCacheAnalysis,
  MAX_TOPIC_LENGTH,
  analysisTopicKey,
  readAnalyzeTopic,
  coalesceAnalysisResponse,
  analysisEnabled,
} from "../src/lib/ai/aiAvailability";
import type { StageDiagnostic } from "../src/types/knowledge";

let passed = 0;
let failed = 0;
const pending: Array<() => Promise<void>> = [];

function test(name: string, fn: () => void | Promise<void>) {
  pending.push(async () => {
    try {
      await fn();
      console.log(`  ✔ ${name}`);
      passed++;
    } catch (error) {
      console.error(`  ✘ ${name}`);
      console.error(`      ${error instanceof Error ? error.message : String(error)}`);
      failed++;
    }
  });
}

const realFetch = globalThis.fetch;
function mockFetch(handler: () => Promise<Response> | Response) {
  globalThis.fetch = (async () => handler()) as typeof fetch;
}
function restoreFetch() {
  globalThis.fetch = realFetch;
}
function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function diagnostic(over: Partial<StageDiagnostic>): StageDiagnostic {
  return {
    stage: "compiler",
    provider: "gemini",
    configuredModel: "gemini-flash-latest",
    selectedModel: "gemini-flash-latest",
    modelValidationAttempted: true,
    modelValidationSucceeded: true,
    supportedGenerationMethod: true,
    requestAttempted: true,
    requestSucceeded: true,
    failureReason: null,
    errorCategory: null,
    quotaError: false,
    deprecatedOrUnavailableModel: false,
    fallbackModelUsed: false,
    fallbackContentUsed: false,
    durationMs: 10,
    ...over,
  };
}

// ---------------------------------------------------------------------
console.log("\n=== Request coalescing (duplicate concurrent lookups) ===");
// ---------------------------------------------------------------------

test("concurrent callers on one key run the work exactly once", async () => {
  let runs = 0;
  const work = async () => {
    runs++;
    await new Promise((r) => setTimeout(r, 20));
    return "value";
  };
  const results = await Promise.all([
    singleFlight("k1", work),
    singleFlight("k1", work),
    singleFlight("k1", work),
    singleFlight("k1", work),
    singleFlight("k1", work),
  ]);
  assert.equal(runs, 1, "five concurrent callers must produce one upstream call");
  assert.deepEqual(results, ["value", "value", "value", "value", "value"]);
});

test("distinct keys are not coalesced together", async () => {
  let runs = 0;
  const work = async () => {
    runs++;
    return runs;
  };
  await Promise.all([singleFlight("a", work), singleFlight("b", work)]);
  assert.equal(runs, 2);
});

test("the key is released once the work settles", async () => {
  let runs = 0;
  const work = async () => {
    runs++;
    return runs;
  };
  assert.equal(await singleFlight("release", work), 1);
  assert.equal(await singleFlight("release", work), 2, "a later caller must start fresh work");
  assert.equal(inFlightKeyCount(), 0, "no slot may be retained after settlement");
});

test("a rejection is not retained, so a transient failure cannot stick", async () => {
  let runs = 0;
  const work = async () => {
    runs++;
    if (runs === 1) throw new Error("transient");
    return "recovered";
  };
  const [first, second] = await Promise.allSettled([
    singleFlight("flaky", work),
    singleFlight("flaky", work),
  ]);
  assert.equal(first.status, "rejected");
  assert.equal(second.status, "rejected", "the coalesced caller shares the one failure");
  assert.equal(await singleFlight("flaky", work), "recovered", "the next caller must be able to retry");
});

test("a synchronous throw never occupies a slot", async () => {
  await assert.rejects(
    singleFlight("sync", () => {
      throw new Error("boom");
    }),
  );
  assert.equal(inFlightKeyCount(), 0);
});

// ---------------------------------------------------------------------
console.log("\n=== Wikipedia failures are reported honestly ===");
// ---------------------------------------------------------------------

test("an upstream 503 is reported as upstream, not as slowness", async () => {
  mockFetch(() => json({}, 503));
  try {
    await assert.rejects(wiki({ generator: "search", gsrsearch: "x" }), (error: unknown) => {
      assert.ok(error instanceof WikipediaUnavailableError);
      assert.equal((error as WikipediaUnavailableError).kind, "upstream");
      return true;
    });
  } finally {
    restoreFetch();
  }
});

test("a timeout is reported as a timeout", async () => {
  mockFetch(() => {
    const error = new Error("The operation was aborted due to timeout");
    error.name = "TimeoutError";
    throw error;
  });
  try {
    await assert.rejects(wiki({ generator: "search", gsrsearch: "x" }), (error: unknown) => {
      assert.equal((error as WikipediaUnavailableError).kind, "timeout");
      return true;
    });
  } finally {
    restoreFetch();
  }
});

test("a non-JSON body is an upstream failure, not an empty result", async () => {
  mockFetch(() => new Response("<html>502 Bad Gateway</html>", { status: 200 }));
  try {
    await assert.rejects(wiki({ generator: "search", gsrsearch: "x" }), (error: unknown) => {
      assert.equal((error as WikipediaUnavailableError).kind, "upstream");
      return true;
    });
  } finally {
    restoreFetch();
  }
});

test("an API-level error object is an upstream failure", async () => {
  mockFetch(() => json({ error: { code: "maxlag" } }));
  try {
    await assert.rejects(wiki({ generator: "search", gsrsearch: "x" }), (error: unknown) => {
      assert.equal((error as WikipediaUnavailableError).kind, "upstream");
      return true;
    });
  } finally {
    restoreFetch();
  }
});

test("an incomplete reply throws instead of becoming a cached 'no matching topic'", async () => {
  // No `query` and no completion marker. Returning [] here would let the
  // six-hour result cache hold a false negative for a real topic.
  mockFetch(() => json({}));
  try {
    await assert.rejects(wiki({ generator: "search", gsrsearch: "Photosynthesis" }), (error: unknown) => {
      assert.ok(error instanceof WikipediaUnavailableError);
      assert.equal((error as WikipediaUnavailableError).kind, "upstream");
      return true;
    });
  } finally {
    restoreFetch();
  }
});

test("a genuinely empty search result is still an empty result", async () => {
  // Confirmed against the live API: a zero-hit search answers
  // {"batchcomplete":true} with no `query`. That is safe to cache.
  mockFetch(() => json({ batchcomplete: true }));
  try {
    assert.deepEqual(await wiki({ generator: "search", gsrsearch: "zzqqxxwwvvuu9981" }), []);
  } finally {
    restoreFetch();
  }
});

test("pages are returned in the order Wikipedia ranked them", async () => {
  mockFetch(() =>
    json({
      batchcomplete: true,
      query: {
        pages: [
          { title: "Second", index: 2 },
          { title: "First", index: 1 },
        ],
      },
    }),
  );
  try {
    const pages = await wiki({ generator: "search", gsrsearch: "x" });
    assert.deepEqual(pages.map((p) => p.title), ["First", "Second"]);
  } finally {
    restoreFetch();
  }
});

// ---------------------------------------------------------------------
console.log("\n=== Optional AI path: admission control ===");
// ---------------------------------------------------------------------

test("a missing topic is refused before any work", () => {
  const refusal = screenAnalyzeRequest(undefined, "key");
  assert.equal(refusal?.status, 400);
  assert.equal(refusal?.reason, "topic_missing");
});

test("an oversized topic is refused, bounding the one unbounded entry point", () => {
  const refusal = screenAnalyzeRequest("x".repeat(MAX_TOPIC_LENGTH + 1), "key");
  assert.equal(refusal?.status, 400);
  assert.equal(refusal?.reason, "topic_too_long");
});

test("a topic at the UI's own limit is accepted", () => {
  assert.equal(screenAnalyzeRequest("x".repeat(MAX_TOPIC_LENGTH), "key"), null);
});

test("no configured key is an explicit 503, not a pipeline run that returns filler", () => {
  const refusal = screenAnalyzeRequest("Photosynthesis", undefined);
  assert.equal(refusal?.status, 503);
  assert.equal(refusal?.reason, "ai_unavailable");
});

test("an empty-string key counts as no key", () => {
  assert.equal(screenAnalyzeRequest("Photosynthesis", "")?.reason, "ai_unavailable");
});

test("a valid request with a key is admitted", () => {
  assert.equal(screenAnalyzeRequest("Photosynthesis", "key"), null);
});

// ---------------------------------------------------------------------
console.log("\n=== Optional AI path: cache-write policy ===");
// ---------------------------------------------------------------------

test("quota failure on any stage is detected", () => {
  assert.equal(hasQuotaFailure([diagnostic({}), diagnostic({ stage: "writer", quotaError: true })]), true);
  assert.equal(hasQuotaFailure([diagnostic({})]), false);
  assert.equal(hasQuotaFailure(undefined), false);
});

test("compiler success is only credited for a real, non-fallback call", () => {
  assert.equal(compilerProducedRealOutput([diagnostic({})]), true);
  assert.equal(compilerProducedRealOutput([diagnostic({ fallbackContentUsed: true })]), false);
  assert.equal(compilerProducedRealOutput([diagnostic({ requestSucceeded: false })]), false);
  assert.equal(compilerProducedRealOutput([diagnostic({ stage: "writer" })]), false);
  assert.equal(compilerProducedRealOutput(undefined), false);
});

test("a healthy run is cached", () => {
  assert.equal(
    shouldCacheAnalysis({ isFail: false, includeDiagnostics: false, quotaFailure: false, compilerSucceeded: true }),
    true,
  );
});

test("a FAIL run is never cached", () => {
  assert.equal(
    shouldCacheAnalysis({ isFail: true, includeDiagnostics: false, quotaFailure: false, compilerSucceeded: true }),
    false,
  );
});

test("a quota-affected run is never cached, so it cannot outlive its cause", () => {
  assert.equal(
    shouldCacheAnalysis({ isFail: false, includeDiagnostics: false, quotaFailure: true, compilerSucceeded: true }),
    false,
  );
});

test("a run whose compiler fell back is never cached as the answer for a topic", () => {
  assert.equal(
    shouldCacheAnalysis({ isFail: false, includeDiagnostics: false, quotaFailure: false, compilerSucceeded: false }),
    false,
  );
});

test("a diagnostics-bearing development response is never cached", () => {
  assert.equal(
    shouldCacheAnalysis({ isFail: false, includeDiagnostics: true, quotaFailure: false, compilerSucceeded: true }),
    false,
  );
});

test("readable content means something a reader would actually get", () => {
  assert.equal(hasReadableContent({ editorialBrief: "", didYouKnow: [], timeline: [] }), false);
  assert.equal(hasReadableContent({ editorialBrief: "   ", didYouKnow: [], timeline: [] }), false);
  assert.equal(hasReadableContent({ editorialBrief: "A real brief.", didYouKnow: [], timeline: [] }), true);
  assert.equal(hasReadableContent({ editorialBrief: "", didYouKnow: [{}], timeline: [] }), true);
  assert.equal(hasReadableContent({ editorialBrief: "", didYouKnow: [], timeline: [{}] }), true);
  assert.equal(hasReadableContent({}), false);
});

// ---------------------------------------------------------------------
console.log("\n=== An ordinary search spends nothing on AI ===");
// ---------------------------------------------------------------------
// The project deliberately carries no React render-test infrastructure,
// so the wiring guarantees are asserted against source, matching the
// convention in scripts/run-unit-tests.ts.

const read = (relative: string) => fs.readFileSync(path.join(process.cwd(), relative), "utf-8");
const resultsPage = read("src/app/results/page.tsx");
const wikiModule = read("src/field/wiki.ts");
const autocompleteRoute = read("src/app/api/autocomplete/route.ts");
const analyzeRoute = read("src/app/api/analyze/route.ts");
const moreComponent = read("src/field/More.tsx");

test("the results page never calls the generation endpoint", () => {
  assert.ok(!resultsPage.includes("/api/analyze"));
});

test("neither the lookup module nor autocomplete imports anything Gemini", () => {
  for (const [name, source] of [
    ["src/field/wiki.ts", wikiModule],
    ["src/app/api/autocomplete/route.ts", autocompleteRoute],
  ] as const) {
    assert.ok(!/@google\/genai|geminiConfig|GEMINI_API_KEY/.test(source), `${name} must stay free of Gemini`);
  }
});

test("generation is only ever reached from an explicit reader action", () => {
  assert.ok(moreComponent.includes('fetch("/api/analyze"'), "More.tsx is the only caller");
  assert.ok(/onClick=\{load\}/.test(moreComponent), "and only from a click");
  assert.ok(
    resultsPage.includes("<More"),
    "the results page renders the button, not the generation",
  );
});

test("the analyze route screens the request before it fetches or generates", () => {
  const screen = analyzeRoute.indexOf("screenAnalyzeRequest(");
  const fetchArticle = analyzeRoute.indexOf("getArticleIntelligence(");
  const dag = analyzeRoute.indexOf("processKnowledgeDAG(");
  assert.ok(screen > -1 && fetchArticle > -1 && dag > -1);
  assert.ok(screen < fetchArticle, "admission control must precede the Wikipedia fetch");
  assert.ok(screen < dag, "admission control must precede the pipeline");
});

test("concurrent generation requests for one topic are coalesced", () => {
  assert.ok(analyzeRoute.includes("coalesceAnalysisResponse(topicKey"));
});

test("the route bounds its own runtime", () => {
  assert.ok(/export const maxDuration = \d+/.test(analyzeRoute));
});

test("the cache write goes through the policy, not an inline condition", () => {
  assert.ok(analyzeRoute.includes("shouldCacheAnalysis({"));
  assert.ok(
    !analyzeRoute.includes("if (!isFail && !includeDiagnostics) await setCachedAnalysis"),
    "the old unconditional-on-two-flags write must be gone",
  );
});

test("malformed analyze bodies are rejected without throwing", () => {
  for (const body of [null, undefined, "", [], {}, { topic: 42 }]) assert.equal(readAnalyzeTopic(body), undefined);
  assert.equal(readAnalyzeTopic({ topic: "  C++  " }), "C++");
});
test("cache keys preserve punctuation and non-Latin identity", () => {
  assert.notEqual(analysisTopicKey("C++"), analysisTopicKey("C"));
  assert.notEqual(analysisTopicKey("東京"), analysisTopicKey("京都"));
  assert.equal(analysisTopicKey(" Marie Curie "), analysisTopicKey("marie curie"));
});
test("concurrent analysis responses share work but not response streams", async () => {
  let runs = 0;
  const work = async () => {
    runs++;
    return { body: { answer: "ok" }, status: 200 };
  };
  const [a, b] = await Promise.all([coalesceAnalysisResponse("same", work), coalesceAnalysisResponse("same", work)]);
  assert.equal(runs, 1);
  assert.notEqual(a, b);
  assert.deepEqual(await Promise.all([a.json(), b.json()]), [{ answer: "ok" }, { answer: "ok" }]);
});
test("optional AI is off unless explicitly opted in, even if an API key exists", () => {
  const previousFlag = process.env.ENABLE_AI_ENRICHMENT;
  const previousKey = process.env.GEMINI_API_KEY;
  try {
    delete process.env.ENABLE_AI_ENRICHMENT;
    process.env.GEMINI_API_KEY = "mock";
    assert.equal(analysisEnabled(), false);
    process.env.ENABLE_AI_ENRICHMENT = "1";
    assert.equal(analysisEnabled(), true);
  } finally {
    if (previousFlag === undefined) delete process.env.ENABLE_AI_ENRICHMENT;
    else process.env.ENABLE_AI_ENRICHMENT = previousFlag;
    if (previousKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = previousKey;
  }
});

// ---------------------------------------------------------------------
async function main() {
  for (const run of pending) await run();
  console.log(`\n=======================================================`);
  console.log(`Reliability test results: ${passed} passed, ${failed} failed.`);
  console.log(`=======================================================`);
  process.exit(failed > 0 ? 1 : 0);
}

main();
