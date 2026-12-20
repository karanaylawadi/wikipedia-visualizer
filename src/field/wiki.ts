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
export const suggest = unstable_cache(
  async (q: string) =>
    singleFlight(`suggest:${q.toLowerCase()}`, () =>
      wiki({
        generator: "prefixsearch",
        gpssearch: q,
        gpslimit: "7",
        prop: "description",
      }),
    ),
  ["prefix-v21-r2"],
  { revalidate: 3600 },
);
export const lookup = unstable_cache(
  async (q: string) =>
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
  ["read-v21-r2"],
  { revalidate: 21600 },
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
