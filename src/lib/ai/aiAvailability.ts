// Admission control and cache-write policy for the optional AI path.
//
// Everything here is a pure predicate over an explicit input, so the
// expensive route can be read at a glance and each rule can be tested
// without a network, an API key, or a pipeline run. The route owns the
// orchestration; this module owns the answers to "should we spend
// anything on this request" and "is this result safe to keep".

import type { StageDiagnostic } from "@/types/knowledge";
import { createHash } from "node:crypto";
import { singleFlight } from "../net/singleFlight";

export function analysisEnabled(): boolean {
  return process.env.ENABLE_AI_ENRICHMENT === "1" && Boolean(process.env.GEMINI_API_KEY?.trim());
}

export function readAnalyzeTopic(body: unknown): string | undefined {
  if (typeof body !== "object" || body === null || !("topic" in body)) return undefined;
  return typeof body.topic === "string" ? body.topic.trim() : undefined;
}

export function analysisTopicKey(topic: string): string {
  return createHash("sha256").update(topic.trim().normalize("NFC").toLowerCase()).digest("hex");
}

export async function coalesceAnalysisResponse(
  key: string,
  work: () => Promise<{ body: Record<string, unknown>; status: number }>,
): Promise<Response> {
  const { body, status } = await singleFlight(`analyze:${key}`, work);
  // Each request needs its own independently consumable response stream.
  return Response.json(body, { status });
}

// Matches the search input's maxLength and the slice /results applies, so
// the one unbounded entry point into the pipeline is bounded by the same
// number as the UI.
export const MAX_TOPIC_LENGTH = 125;

export type AnalyzeRefusal = {
  status: number;
  reason: "topic_missing" | "topic_too_long" | "ai_unavailable";
  error: string;
};

// Run before any Wikipedia fetch, any model call, and any artifact write.
// A request that cannot produce trustworthy output should cost nothing.
export function screenAnalyzeRequest(
  topic: string | undefined,
  apiKey: string | undefined,
): AnalyzeRefusal | null {
  if (!topic) {
    return { status: 400, reason: "topic_missing", error: "A topic is required." };
  }
  if (topic.length > MAX_TOPIC_LENGTH) {
    return {
      status: 400,
      reason: "topic_too_long",
      error: `A topic may be at most ${MAX_TOPIC_LENGTH} characters.`,
    };
  }
  // With no key configured, every stage records a fallback and the
  // pipeline still runs the compiler, the graph, the planner, the writers
  // and a local artifact write — minutes of work whose only product is
  // template text the UI then has to throw away. Worse, that write can
  // replace a committed artifact whose Wikipedia revision has since moved
  // on (see cacheGuard.ts, which accepts a revision change
  // unconditionally). Refusing here is both cheaper and more honest than
  // generating filler and hiding it afterwards.
  if (!apiKey?.trim()) {
    return {
      status: 503,
      reason: "ai_unavailable",
      error: "Extra details are unavailable right now.",
    };
  }
  return null;
}

// True when the provider refused on quota for any stage. The content the
// pipeline produced around that refusal is deterministic fallback text,
// not model output, so a quota-affected run must never be frozen into the
// response cache as if it were the answer for this topic.
export function hasQuotaFailure(diagnostics: StageDiagnostic[] | undefined): boolean {
  return (diagnostics ?? []).some((d) => d.quotaError);
}

// The compiler is the stage every trustworthy module depends on. When it
// fell back, the route already suppresses the timeline and Did You Know;
// this is the same condition, named, so the cache-write rule can reuse it.
export function compilerProducedRealOutput(
  diagnostics: StageDiagnostic[] | undefined,
): boolean {
  return (diagnostics ?? []).some(
    (d) => d.stage === "compiler" && d.requestSucceeded && !d.fallbackContentUsed,
  );
}

// Does this payload carry anything a reader would actually get? Used to
// decide between an honest 503 and a 200 whose every section is hidden.
export function hasReadableContent(payload: {
  editorialBrief?: string;
  didYouKnow?: unknown[];
  timeline?: unknown[];
}): boolean {
  return Boolean(
    payload.editorialBrief?.trim() ||
      (payload.didYouKnow?.length ?? 0) > 0 ||
      (payload.timeline?.length ?? 0) > 0,
  );
}

// A cached response is served for twenty-four hours as the answer for a
// topic, so it has to be at least as good as what a fresh run would
// produce once conditions recover. Every "no" here is a degraded run that
// would otherwise outlive its cause. Skipping the write is cheap: the
// local knowledge artifact absorbs the next request without new model
// calls, and cacheGuard.ts keeps the better artifact on disk.
export function shouldCacheAnalysis(input: {
  isFail: boolean;
  includeDiagnostics: boolean;
  quotaFailure: boolean;
  compilerSucceeded: boolean;
}): boolean {
  return (
    !input.isFail &&
    !input.includeDiagnostics &&
    !input.quotaFailure &&
    input.compilerSucceeded
  );
}
