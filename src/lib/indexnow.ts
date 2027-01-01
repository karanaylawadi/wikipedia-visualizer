export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
export const INDEXNOW_HOST = "www.visualizer.wiki";
export const INDEXNOW_ORIGIN = `https://${INDEXNOW_HOST}`;
export const INDEXNOW_KEY = "c8d4a91f3b7e2058a41c6e9f0b2d8347";
export const INDEXNOW_KEY_LOCATION = `${INDEXNOW_ORIGIN}/${INDEXNOW_KEY}.txt`;

export interface IndexNowCatalog {
  guideSlugs: Set<string>;
  approvedExplainerSlugs: Set<string>;
  hubPaths: string[];
  pilotImageSlugs?: Set<string>;
}

export interface IndexNowPayload {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
}

export function buildAllowedUrls(catalog: IndexNowCatalog): Set<string> {
  const allowed = new Set<string>([
    `${INDEXNOW_ORIGIN}/`,
    `${INDEXNOW_ORIGIN}/featured`,
    `${INDEXNOW_ORIGIN}/about`,
    `${INDEXNOW_ORIGIN}/privacy`,
  ]);
  if (catalog.approvedExplainerSlugs.size > 0) {
    allowed.add(`${INDEXNOW_ORIGIN}/explained`);
    for (const slug of catalog.approvedExplainerSlugs) {
      allowed.add(`${INDEXNOW_ORIGIN}/explained/${slug}`);
    }
  }
  for (const hubPath of catalog.hubPaths) {
    allowed.add(`${INDEXNOW_ORIGIN}${hubPath}`);
  }
  for (const slug of catalog.guideSlugs) {
    allowed.add(`${INDEXNOW_ORIGIN}/guide/${slug}`);
  }
  return allowed;
}

export function mapChangedFilesToUrls(
  changedFiles: string[],
  catalog: IndexNowCatalog,
  options: { changedLinkSlugs?: Set<string> } = {},
): string[] {
  const urls = new Set<string>();
  const addAllGuides = () => {
    for (const slug of catalog.guideSlugs) {
      urls.add(`${INDEXNOW_ORIGIN}/guide/${slug}`);
    }
  };
  const addAllHubs = () => {
    for (const hubPath of catalog.hubPaths) {
      urls.add(`${INDEXNOW_ORIGIN}${hubPath}`);
    }
  };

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

    // Topic hub definitions and hub template
    if (file === "content/hubs/topic-hubs.json" || file === "src/app/topics/[hub]/page.tsx") {
      addAllHubs();
      urls.add(`${INDEXNOW_ORIGIN}/featured`);
      urls.add(`${INDEXNOW_ORIGIN}/`);
      continue;
    }

    // Related or contextual link maps: only affected guide slugs when computed, else all guides
    if (file === "content/hubs/related-links.json" || file === "content/hubs/contextual-links.json") {
      if (options.changedLinkSlugs && options.changedLinkSlugs.size > 0) {
        for (const slug of options.changedLinkSlugs) {
          if (catalog.guideSlugs.has(slug)) {
            urls.add(`${INDEXNOW_ORIGIN}/guide/${slug}`);
          }
        }
      } else {
        addAllGuides();
      }
      continue;
    }

    // Shared guide templates / registry
    if (
      file === "src/app/guide/[slug]/page.tsx" ||
      file === "src/field/ArticleSections.tsx" ||
      file === "src/field/Cards.tsx" ||
      file === "src/field/guides.ts" ||
      file === "src/field/hubs.ts"
    ) {
      addAllGuides();
      continue;
    }

    // Pilot diagram images
    const pilotSvgMatch = file.match(/^public\/images\/guides\/(.+)-diagram\.svg$/);
    if (pilotSvgMatch) {
      const slug = pilotSvgMatch[1];
      if (catalog.guideSlugs.has(slug)) {
        urls.add(`${INDEXNOW_ORIGIN}/guide/${slug}`);
      }
      continue;
    }
    if (file === "src/field/pilotImages.ts" && catalog.pilotImageSlugs) {
      for (const slug of catalog.pilotImageSlugs) {
        if (catalog.guideSlugs.has(slug)) {
          urls.add(`${INDEXNOW_ORIGIN}/guide/${slug}`);
        }
      }
      continue;
    }

    // Shared explainer templates
    if (
      file === "src/app/explained/page.tsx" ||
      file === "src/app/explained/[slug]/page.tsx" ||
      file === "src/field/explainers.ts" ||
      file === "src/field/approvedExplainers.json"
    ) {
      if (catalog.approvedExplainerSlugs.size > 0) {
        urls.add(`${INDEXNOW_ORIGIN}/explained`);
        for (const slug of catalog.approvedExplainerSlugs) {
          urls.add(`${INDEXNOW_ORIGIN}/explained/${slug}`);
        }
      }
      continue;
    }

    if (file === "src/app/page.tsx") {
      urls.add(`${INDEXNOW_ORIGIN}/`);
    } else if (file === "src/app/featured/page.tsx" || file === "src/field/Directory.tsx") {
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
  allowedUrls: Set<string>,
  key: string = INDEXNOW_KEY,
): IndexNowPayload {
  const clean: string[] = [];
  const seen = new Set<string>();

  for (const raw of urls) {
    let parsed: URL;
    try {
      parsed = new URL(raw);
    } catch {
      throw new Error(`Invalid IndexNow URL: ${raw}`);
    }
    if (parsed.protocol !== "https:" || parsed.host !== INDEXNOW_HOST) {
      throw new Error(`Off-origin IndexNow URL rejected: ${raw}`);
    }
    if (parsed.search || parsed.hash) {
      throw new Error(`Query/hash IndexNow URL rejected: ${raw}`);
    }
    const canonical = parsed.toString();
    if (!allowedUrls.has(canonical)) {
      throw new Error(`Non-canonical or disallowed IndexNow URL rejected: ${canonical}`);
    }
    if (!seen.has(canonical)) {
      seen.add(canonical);
      clean.push(canonical);
    }
  }

  return {
    host: INDEXNOW_HOST,
    key,
    keyLocation: `${INDEXNOW_ORIGIN}/${key}.txt`,
    urlList: clean.slice(0, 10000),
  };
}

export async function submitIndexNow(
  urls: string[],
  options: {
    allowedUrls: Set<string>;
    fetchFn?: typeof fetch;
    dryRun?: boolean;
    key?: string;
  },
): Promise<{
  ok: boolean;
  skipped?: boolean;
  reason?: string;
  status?: number;
  urlCount: number;
  payload?: IndexNowPayload;
}> {
  const fetchFn = options.fetchFn ?? fetch;
  const payload = buildIndexNowPayload(urls, options.allowedUrls, options.key ?? INDEXNOW_KEY);

  if (payload.urlList.length === 0) {
    return { ok: true, skipped: true, reason: "no_urls", urlCount: 0 };
  }

  if (options.dryRun) {
    return { ok: true, skipped: true, reason: "dry_run", urlCount: payload.urlList.length, payload };
  }

  const keyRes = await fetchFn(payload.keyLocation, { redirect: "manual" });
  if (keyRes.status !== 200) {
    throw new Error(`IndexNow key file check failed: ${payload.keyLocation} -> ${keyRes.status}`);
  }
  const keyText = (await keyRes.text()).trim();
  if (keyText !== payload.key) {
    throw new Error(`IndexNow key file mismatch at ${payload.keyLocation}`);
  }

  for (const url of payload.urlList) {
    const r = await fetchFn(url, { redirect: "manual" });
    if (r.status !== 200) {
      throw new Error(`Refusing IndexNow submission for non-200 or redirect URL: ${url} -> ${r.status}`);
    }
    if (r.url && r.url !== url) {
      throw new Error(`Refusing IndexNow submission for redirected URL: ${url} -> ${r.url}`);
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
