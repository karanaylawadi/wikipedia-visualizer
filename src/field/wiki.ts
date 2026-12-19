import { unstable_cache } from "next/cache";
type Entry = {
  title: string;
  index?: number;
  description?: string;
  extract?: string;
  pageprops?: { disambiguation?: string };
};
async function wiki(params: Record<string, string>) {
  const url = new URL("https://en.wikipedia.org/w/api.php");
  url.search = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    ...params,
  }).toString();
  const response = await fetch(url, {
    headers: {
      "User-Agent": "Visualizer.wiki/21 (https://www.visualizer.wiki/about)",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(9000),
  });
  if (!response.ok) throw Error("Wikipedia unavailable");
  const data = (await response.json()) as {
    query?: { pages?: Entry[] };
    error?: unknown;
  };
  if (data.error) throw Error("Query rejected");
  return (data.query?.pages ?? []).sort(
    (a, b) => (a.index ?? 0) - (b.index ?? 0),
  );
}
export const suggest = unstable_cache(
  async (q: string) =>
    wiki({
      generator: "prefixsearch",
      gpssearch: q,
      gpslimit: "7",
      prop: "description",
    }),
  ["prefix-v21"],
  { revalidate: 3600 },
);
export const lookup = unstable_cache(
  async (q: string) => {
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
  },
  ["read-v21"],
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
