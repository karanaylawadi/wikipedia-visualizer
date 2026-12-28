import { createHash } from "node:crypto";
import { unstable_cache } from "next/cache";
import { singleFlight } from "@/lib/net/singleFlight";
type Entry = {
  title: string;
  index?: number;
  description?: string;
  extract?: string;
  pageprops?: { disambiguation?: string };
};
// Why a reader saw nothing. "timeout" means Wikipedia did not answer in
// time; "upstream" means it answered with an error or with a body we
// cannot trust. The page tells the reader which one happened instead of
// blaming every failure on slowness.
export type LookupFailure = "timeout" | "upstream";
export class WikipediaUnavailableError extends Error {
  readonly kind: LookupFailure;
  constructor(kind: LookupFailure, detail: string) {
    super(detail);
    this.name = "WikipediaUnavailableError";
    this.kind = kind;
  }
}
export async function wiki(params: Record<string, string>) {
  const url = new URL("https://en.wikipedia.org/w/api.php");
  url.search = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    ...params,
  }).toString();
  let response: Response;
  try {
    response = await fetch(url, {
      headers: {
        "User-Agent": "Visualizer.wiki/21 (https://www.visualizer.wiki/about)",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(9000),
    });
  } catch (error) {
    const name = error instanceof Error ? error.name : "";
    throw new WikipediaUnavailableError(
      name === "TimeoutError" || name === "AbortError" ? "timeout" : "upstream",
      `Wikipedia request failed (${name || "unknown"})`,
    );
  }
  if (!response.ok)
    throw new WikipediaUnavailableError(
      "upstream",
      `Wikipedia responded ${response.status}`,
    );
  let data: {
    batchcomplete?: boolean;
    query?: { pages?: Entry[] };
    error?: unknown;
  };
  try {
    data = await response.json();
  } catch {
    throw new WikipediaUnavailableError("upstream", "Wikipedia sent no JSON");
  }
  if (!data || typeof data !== "object" || Array.isArray(data) || data.error)
    throw new WikipediaUnavailableError("upstream", "Query rejected");
  // A search that genuinely matches nothing still answers
  // `{"batchcomplete":true}`, so an absent `query` alongside an absent
  // completion marker is a truncated or unexpected reply, not an empty
  // result. Throwing here keeps that reply out of the six-hour cache,
  // where it would otherwise sit as a false "no matching topic" long after
  // Wikipedia recovered.
  if (!data.query && data.batchcomplete !== true)
    throw new WikipediaUnavailableError(
      "upstream",
      "Wikipedia sent an incomplete result",
    );
  return (data.query?.pages ?? []).sort(
    (a, b) => (a.index ?? 0) - (b.index ?? 0),
  );
}
// Next logs its invocation key if stale revalidation fails. Keep the
// original query in a closure rather than in the logged key or arguments.
// Hash the exact input to retain punctuation/case isolation. This is log
// minimization, not anonymization (known queries can be guessed).
function cacheQueryKey(q: string) {
  return createHash("sha256").update(JSON.stringify(q), "utf8").digest("hex");
}

// In Cloudflare Workers without R2/KV, Next's staticAssetsIncrementalCache is
// read-only. Use a bounded per-isolate TTL cache plus the free Edge Cache API
// (caches.default) when running in Workers so repeat lookups skip upstream
// fetches and reduce CPU. Cold Node tests keep `caches` undefined.
const WORKER_CACHE_LIMIT = 128;
const workerIsolateCache = new Map<string, { value: unknown; expiresAt: number }>();

async function withWorkerCache<T>(
  prefix: string,
  q: string,
  ttlSeconds: number,
  compute: () => Promise<T>,
): Promise<T> {
  const cachesObj = (globalThis as { caches?: { default?: Cache } }).caches;
  if (!cachesObj?.default) return compute();

  const key = `${prefix}:${cacheQueryKey(q)}`;
  const now = Date.now();
  const mem = workerIsolateCache.get(key);
  if (mem && mem.expiresAt > now) {
    workerIsolateCache.delete(key);
    workerIsolateCache.set(key, mem);
    return mem.value as T;
  }

  const cacheUrl = `https://cache.visualizer.wiki/${prefix}/${cacheQueryKey(q)}`;
  try {
    const hit = await cachesObj.default.match(cacheUrl);
    if (hit) {
      const value = (await hit.json()) as T;
      if (workerIsolateCache.size >= WORKER_CACHE_LIMIT) {
        const oldest = workerIsolateCache.keys().next().value;
        if (oldest) workerIsolateCache.delete(oldest);
      }
      workerIsolateCache.set(key, { value, expiresAt: now + ttlSeconds * 1000 });
      return value;
    }
  } catch {
    // Fall through to compute on cache read failure.
  }

  const value = await compute();
  if (workerIsolateCache.size >= WORKER_CACHE_LIMIT) {
    const oldest = workerIsolateCache.keys().next().value;
    if (oldest) workerIsolateCache.delete(oldest);
  }
  workerIsolateCache.set(key, { value, expiresAt: now + ttlSeconds * 1000 });
  try {
    await cachesObj.default.put(
      cacheUrl,
      new Response(JSON.stringify(value), {
        headers: {
          "content-type": "application/json",
          "cache-control": `public, max-age=${ttlSeconds}`,
        },
      }),
    );
  } catch {
    // Ignore cache write errors on workers.dev or quota edge cases.
  }
  return value;
}

export const suggest = (q: string) =>
  withWorkerCache("prefix-v21-r3", q, 3600, () =>
    unstable_cache(
      async () =>
        singleFlight(`suggest:${q.toLowerCase()}`, () =>
          wiki({
            generator: "prefixsearch",
            gpssearch: q,
            gpslimit: "7",
            prop: "description",
          }),
        ),
      ["prefix-v21-r3", cacheQueryKey(q)],
      { revalidate: 3600 },
    )(),
  );

export const lookup = (q: string) =>
  withWorkerCache("read-v21-r3", q, 21600, () =>
    unstable_cache(
      async () =>
        singleFlight(`lookup:${q.toLowerCase()}`, async () => {
          const pages = await wiki({
            generator: "search",
            gsrsearch: q,
            gsrlimit: "5",
            prop: "extracts|description|pageprops",
            ppprop: "disambiguation",
            exintro: "1",
            explaintext: "1",
            exlimit: "5",
          });
          const match = pages.findIndex(
            (p) => p.title.toLowerCase() === q.toLowerCase(),
          );
          if (match > 0) pages.unshift(...pages.splice(match, 1));
          const [first, ...others] = pages;
          return { first, others: others.map((p) => p.title) };
        }),
      ["read-v21-r3", cacheQueryKey(q)],
      { revalidate: 21600 },
    )(),
  );
export function excerpt(raw: string) {
  const paragraphs = raw
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const lines = new Intl.Segmenter("en", { granularity: "sentence" }).segment(
    paragraphs.join(" "),
  );
  let result = "";
  for (const { segment } of lines) {
    if ((result + segment).trim().split(/\s+/).length > 100) break;
    result += segment;
  }
  return result.trim();
}
