export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
export const INDEXNOW_HOST = "www.visualizer.wiki";
export const INDEXNOW_ORIGIN = `https://${INDEXNOW_HOST}`;
export const INDEXNOW_KEY = "c8d4a91f3b7e2058a41c6e9f0b2d8347";
export const INDEXNOW_KEY_LOCATION = `${INDEXNOW_ORIGIN}/${INDEXNOW_KEY}.txt`;

export interface IndexNowCatalog {
  guideSlugs: Set<string>;
  approvedExplainerSlugs: Set<string>;
  hubPaths: string[];
}

export interface IndexNowPayload {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
}

export function mapChangedFilesToUrls(
  changedFiles: string[],
  catalog: IndexNowCatalog,
): string[] {
  const urls = new Set<string>();

  for (const rawFile of changedFiles) {
    const file = rawFile.replaceAll("\\", "/").trim();
    if (!file) continue;

    // Guide batch JSONs: content/guides/batch-XX/NN-<slug>.json
    const guideMatch = file.match(/^content\/guides\/batch-[^/]+\/\d+-(.+)\.json$/);
    if (guideMatch) {
      const slug = guideMatch[1];
      if (catalog.guideSlugs.has(slug)) {
        urls.add(`${INDEXNOW_ORIGIN}/guide/${slug}`);
      }
      continue;
    }

    // Approved explainer JSONs only; held drafts are never submitted.
    const explainerMatch = file.match(/^content\/explained\/[^/]+\/\d+-(.+)\.json$/);
    if (explainerMatch) {
      const slug = explainerMatch[1];
      if (catalog.approvedExplainerSlugs.has(slug)) {
        urls.add(`${INDEXNOW_ORIGIN}/explained/${slug}`);
      }
      continue;
    }

    if (file === "content/hubs/topic-hubs.json") {
      for (const hubPath of catalog.hubPaths) {
        urls.add(`${INDEXNOW_ORIGIN}${hubPath}`);
      }
      continue;
    }

    if (file === "src/app/page.tsx") {
      urls.add(`${INDEXNOW_ORIGIN}/`);
    } else if (file === "src/app/featured/page.tsx") {
      urls.add(`${INDEXNOW_ORIGIN}/featured`);
    } else if (file === "src/app/about/page.tsx") {
      urls.add(`${INDEXNOW_ORIGIN}/about`);
    } else if (file === "src/app/privacy/page.tsx") {
      urls.add(`${INDEXNOW_ORIGIN}/privacy`);
    }
  }

  return [...urls].slice(0, 10000);
}

export function buildIndexNowPayload(
  urls: string[],
  key: string = INDEXNOW_KEY,
): IndexNowPayload {
  const clean = [
    ...new Set(
      urls.filter((u) => {
        try {
          const parsed = new URL(u);
          return parsed.protocol === "https:" && parsed.host === INDEXNOW_HOST;
        } catch {
          return false;
        }
      }),
    ),
  ].slice(0, 10000);

  return {
    host: INDEXNOW_HOST,
    key,
    keyLocation: `${INDEXNOW_ORIGIN}/${key}.txt`,
    urlList: clean,
  };
}

export async function submitIndexNow(
  urls: string[],
  options: {
    fetchFn?: typeof fetch;
    dryRun?: boolean;
    verifyLive?: boolean;
    key?: string;
  } = {},
): Promise<{
  ok: boolean;
  skipped?: boolean;
  reason?: string;
  status?: number;
  urlCount: number;
  payload?: IndexNowPayload;
}> {
  const fetchFn = options.fetchFn ?? fetch;
  const payload = buildIndexNowPayload(urls, options.key ?? INDEXNOW_KEY);

  if (payload.urlList.length === 0) {
    return { ok: true, skipped: true, reason: "no_urls", urlCount: 0 };
  }

  if (options.dryRun) {
    return { ok: true, skipped: true, reason: "dry_run", urlCount: payload.urlList.length, payload };
  }

  if (options.verifyLive !== false) {
    const keyRes = await fetchFn(payload.keyLocation);
    if (keyRes.status !== 200) {
      throw new Error(`IndexNow key file check failed: ${payload.keyLocation} -> ${keyRes.status}`);
    }
    const keyText = (await keyRes.text()).trim();
    if (keyText !== payload.key) {
      throw new Error(`IndexNow key file mismatch at ${payload.keyLocation}`);
    }
    for (const url of payload.urlList) {
      const r = await fetchFn(url);
      if (r.status !== 200) {
        throw new Error(`Refusing IndexNow submission for non-200 URL: ${url} -> ${r.status}`);
      }
    }
  }

  const res = await fetchFn(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (res.status !== 200 && res.status !== 202) {
    const text = await res.text().catch(() => "");
    throw new Error(`IndexNow API error ${res.status}: ${text.slice(0, 200)}`);
  }

  return {
    ok: true,
    status: res.status,
    urlCount: payload.urlList.length,
    payload,
  };
}
