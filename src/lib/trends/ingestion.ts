/**
 * V29 Google Trends RSS ingestion, deduplication, relevance scoring, and
 * editorial queue generation for Visualizer.wiki.
 *
 * Uses official public Trending Now RSS feeds only (zero paid APIs) and
 * never auto-publishes or modifies live guide/explainer allowlists.
 */

export const TREND_GEOS = ["US", "IN", "GB", "AE", "CA"] as const;
export type TrendGeo = (typeof TREND_GEOS)[number];

export const MIN_POLL_INTERVAL_MINUTES = 30;
export const MAX_POLL_INTERVAL_MINUTES = 60;
export const DEFAULT_POLL_INTERVAL_MINUTES = 45;

export type VolumeBand =
  | "1M+"
  | "500K+"
  | "100K+"
  | "50K+"
  | "10K+"
  | "5K+"
  | "1K+"
  | "200+"
  | "<200";

export interface TrendVolumeInfo {
  raw: string;
  minSearches: number;
  band: VolumeBand;
  bandScore: number;
}

export interface TrendNewsItem {
  title: string;
  url: string;
  source: string;
  snippet: string;
}

export interface RawTrendItem {
  geo: TrendGeo;
  title: string;
  normalizedKey: string;
  approxTraffic: string;
  volume: TrendVolumeInfo;
  pubDateIso: string;
  observedAtIso: string;
  link: string;
  newsItems: TrendNewsItem[];
}

export interface CatalogEntry {
  kind: "guide" | "explainer";
  slug: string;
  title: string;
  topic?: string;
  category?: string;
}

export interface MergedTrendTopic {
  normalizedKey: string;
  topic: string;
  geos: TrendGeo[];
  maxVolumeMin: number;
  volumeBand: VolumeBand;
  volumeRaw: string;
  firstDetectedAt: string;
  lastSeenAt: string;
  latestPubDate: string;
  newsItems: TrendNewsItem[];
}

export interface EditorialQueueItem {
  rank: number;
  topic: string;
  normalizedKey: string;
  suggestedSlug: string;
  suggestedFormat: "timely-explainer" | "evergreen-guide";
  matchedDomain: string | null;
  opportunityScore: number;
  relevanceScore: number;
  volumeBand: VolumeBand;
  minSearches: number;
  geos: TrendGeo[];
  firstDetectedAt: string;
  lastSeenAt: string;
  existingMatch: { kind: "guide" | "explainer"; slug: string; reason: string } | null;
  status: "queued-for-claude" | "already-covered" | "filtered-off-topic";
  filterReason: string | null;
  primaryNewsRefs: Array<{ source: string; title: string; url: string }>;
  safetyNote: string;
}

export interface EditorialQueueReport {
  generatedAt: string;
  pollIntervalMinutes: number;
  geosPolled: TrendGeo[];
  totalRawItems: number;
  dedupedTopics: number;
  queuedCount: number;
  alreadyCoveredCount: number;
  filteredCount: number;
  queue: EditorialQueueItem[];
}

export function clampPollIntervalMinutes(minutes: number): number {
  if (!Number.isFinite(minutes)) return DEFAULT_POLL_INTERVAL_MINUTES;
  return Math.min(
    MAX_POLL_INTERVAL_MINUTES,
    Math.max(MIN_POLL_INTERVAL_MINUTES, Math.round(minutes)),
  );
}

export function buildTrendingFeedUrl(geo: TrendGeo): string {
  return `https://trends.google.com/trending/rss?geo=${encodeURIComponent(geo)}`;
}

export function decodeXmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16)),
    )
    .trim();
}

export function parseVolumeBand(approxTraffic: string): TrendVolumeInfo {
  const raw = approxTraffic.trim() || "0";
  const digits = Number(raw.replace(/[^0-9]/g, ""));
  const minSearches = Number.isFinite(digits) ? digits : 0;

  if (minSearches >= 1_000_000) {
    return { raw, minSearches, band: "1M+", bandScore: 30 };
  }
  if (minSearches >= 500_000) {
    return { raw, minSearches, band: "500K+", bandScore: 27 };
  }
  if (minSearches >= 100_000) {
    return { raw, minSearches, band: "100K+", bandScore: 24 };
  }
  if (minSearches >= 50_000) {
    return { raw, minSearches, band: "50K+", bandScore: 20 };
  }
  if (minSearches >= 10_000) {
    return { raw, minSearches, band: "10K+", bandScore: 16 };
  }
  if (minSearches >= 5_000) {
    return { raw, minSearches, band: "5K+", bandScore: 13 };
  }
  if (minSearches >= 1_000) {
    return { raw, minSearches, band: "1K+", bandScore: 9 };
  }
  if (minSearches >= 200) {
    return { raw, minSearches, band: "200+", bandScore: 5 };
  }
  return { raw, minSearches, band: "<200", bandScore: 2 };
}

export function normalizeTopicKey(topic: string): string {
  return topic
    .toLowerCase()
    .normalize("NFKD")
    // Preserve non-Latin letters and combining marks while keeping Latin accent folding.
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
    .normalize("NFC")
    .replace(/[^\p{L}\p{N}\p{M}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function toSlug(topic: string): string {
  return normalizeTopicKey(topic).replace(/\s+/g, "-").slice(0, 72);
}

function extractTag(block: string, tag: string): string {
  const escaped = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = block.match(new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, "i"));
  return m ? decodeXmlEntities(m[1]) : "";
}

export function parseTrendsRss(
  xml: string,
  geo: TrendGeo,
  observedAtIso: string = new Date().toISOString(),
): RawTrendItem[] {
  const items: RawTrendItem[] = [];
  const itemMatches = xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi);

  for (const match of itemMatches) {
    const block = match[1];
    const title = extractTag(block, "title");
    if (!title) continue;

    const approxTraffic = extractTag(block, "ht:approx_traffic") || "0";
    const pubDateRaw = extractTag(block, "pubDate");
    const parsedDate = pubDateRaw ? new Date(pubDateRaw) : new Date(observedAtIso);
    const pubDateIso = Number.isNaN(parsedDate.getTime())
      ? observedAtIso
      : parsedDate.toISOString();
    const link = extractTag(block, "link") || buildTrendingFeedUrl(geo);

    const newsItems: TrendNewsItem[] = [];
    const newsMatches = block.matchAll(/<ht:news_item\b[^>]*>([\s\S]*?)<\/ht:news_item>/gi);
    for (const nm of newsMatches) {
      const nb = nm[1];
      const newsTitle = extractTag(nb, "ht:news_item_title");
      const url = extractTag(nb, "ht:news_item_url");
      const source = extractTag(nb, "ht:news_item_source");
      const snippet = extractTag(nb, "ht:news_item_snippet");
      if (newsTitle && url) {
        newsItems.push({ title: newsTitle, url, source, snippet });
      }
    }

    items.push({
      geo,
      title,
      normalizedKey: normalizeTopicKey(title),
      approxTraffic,
      volume: parseVolumeBand(approxTraffic),
      pubDateIso,
      observedAtIso,
      link,
      newsItems,
    });
  }

  return items;
}

export function mergeTrendObservations(
  rawItems: RawTrendItem[],
  priorTopics: MergedTrendTopic[] = [],
): MergedTrendTopic[] {
  const byKey = new Map<string, MergedTrendTopic>();

  for (const prev of priorTopics) {
    byKey.set(prev.normalizedKey, {
      ...prev,
      geos: [...prev.geos],
      newsItems: [...prev.newsItems],
    });
  }

  for (const item of rawItems) {
    if (!item.normalizedKey) continue;
    const existing = byKey.get(item.normalizedKey);
    if (!existing) {
      const firstDetectedAt =
        item.pubDateIso < item.observedAtIso ? item.pubDateIso : item.observedAtIso;
      byKey.set(item.normalizedKey, {
        normalizedKey: item.normalizedKey,
        topic: item.title,
        geos: [item.geo],
        maxVolumeMin: item.volume.minSearches,
        volumeBand: item.volume.band,
        volumeRaw: item.volume.raw,
        firstDetectedAt,
        lastSeenAt: item.observedAtIso,
        latestPubDate: item.pubDateIso,
        newsItems: [...item.newsItems],
      });
      continue;
    }

    if (!existing.geos.includes(item.geo)) {
      existing.geos.push(item.geo);
    }
    if (item.volume.minSearches > existing.maxVolumeMin) {
      existing.maxVolumeMin = item.volume.minSearches;
      existing.volumeBand = item.volume.band;
      existing.volumeRaw = item.volume.raw;
    }
    const candidateFirst =
      item.pubDateIso < item.observedAtIso ? item.pubDateIso : item.observedAtIso;
    if (candidateFirst < existing.firstDetectedAt) {
      existing.firstDetectedAt = candidateFirst;
    }
    if (item.observedAtIso > existing.lastSeenAt) {
      existing.lastSeenAt = item.observedAtIso;
    }
    if (item.pubDateIso > existing.latestPubDate) {
      existing.latestPubDate = item.pubDateIso;
    }
    const seenUrls = new Set(existing.newsItems.map((n) => n.url));
    for (const n of item.newsItems) {
      if (!seenUrls.has(n.url)) {
        seenUrls.add(n.url);
        existing.newsItems.push(n);
      }
    }
  }

  return [...byKey.values()];
}

const DOMAIN_RULES: Array<{ domain: string; keywords: string[]; weight: number }> = [
  {
    domain: "astronomy-space",
    weight: 18,
    keywords: [
      "eclipse",
      "solar",
      "lunar",
      "moon",
      "supermoon",
      "mars",
      "mercury",
      "jupiter",
      "saturn",
      "venus",
      "nasa",
      "esa",
      "spacex",
      "artemis",
      "asteroid",
      "comet",
      "meteor",
      "aurora",
      "northern lights",
      "solar flare",
      "sunspot",
      "telescope",
      "jwst",
      "james webb",
      "space station",
      "iss",
      "orbit",
      "galaxy",
      "nebula",
      "supernova",
      "black hole",
      "exoplanet",
      "retrograde",
    ],
  },
  {
    domain: "earth-weather",
    weight: 16,
    keywords: [
      "earthquake",
      "volcano",
      "eruption",
      "kilauea",
      "tsunami",
      "hurricane",
      "cyclone",
      "typhoon",
      "tornado",
      "el nino",
      "la nina",
      "monsoon",
      "blizzard",
      "heatwave",
      "heat index",
      "polar vortex",
      "jet stream",
      "ozone",
      "climate",
      "sea level",
      "glacier",
      "permafrost",
      "flood",
      "drought",
    ],
  },
  {
    domain: "physics-tech",
    weight: 14,
    keywords: [
      "quantum",
      "cryptography",
      "nuclear fusion",
      "fusion",
      "superconductor",
      "neutrino",
      "higgs",
      "particle accelerator",
      "cern",
      "semiconductor",
      "battery",
      "solar panel",
      "gravity",
      "speed of light",
      "antimatter",
      "isotope",
      "plasma",
    ],
  },
  {
    domain: "ocean-biology",
    weight: 14,
    keywords: [
      "ocean",
      "coral",
      "whale",
      "shark",
      "dolphin",
      "sea turtle",
      "octopus",
      "bioluminescence",
      "phytoplankton",
      "gulf stream",
      "estuary",
      "hydrothermal",
      "dna",
      "crispr",
      "evolution",
    ],
  },
  {
    domain: "calendar-culture",
    weight: 12,
    keywords: [
      "chinese new year",
      "lunar new year",
      "solstice",
      "equinox",
      "leap year",
      "time zone",
      "zodiac",
      "numerology",
      "calendar",
      "full moon",
    ],
  },
];

const OFF_TOPIC_PATTERNS: Array<{ reason: string; pattern: RegExp }> = [
  {
    reason: "sports fixture or score",
    pattern:
      /\b(vs|v\.s\.|highlights|score|standings|playoffs|nfl|nba|mlb|nhl|ipl|fifa|uefa|premier league|champions league|ufc|wwe|cricket|match)\b/i,
  },
  {
    reason: "entertainment, music, or celebrity gossip",
    pattern:
      /\b(music video|album|lyrics|trailer|box office|netflix|spotify|grammy|oscar|net worth|girlfriend|boyfriend|divorce|married|concert|tour)\b/i,
  },
  {
    reason: "breaking crime, obituary, or legal incident",
    pattern:
      /\b(dies|died|obituary|murder|shooting|arrested|indicted|lawsuit|verdict|sentenced)\b/i,
  },
  {
    reason: "ticker, stock price, or lottery",
    pattern: /\b(stock price|share price|earnings|crypto price|lottery|powerball)\b/i,
  },
];

const STOP_WORDS = new Set([
  "what",
  "is",
  "the",
  "a",
  "an",
  "are",
  "when",
  "why",
  "how",
  "does",
  "do",
  "in",
  "on",
  "of",
  "to",
  "and",
  "for",
]);

function significantTokens(text: string): string[] {
  return normalizeTopicKey(text)
    .split(" ")
    .filter((t) => t.length > 2 && !STOP_WORDS.has(t));
}

export function findCatalogMatch(
  normalizedKey: string,
  catalog: CatalogEntry[],
): { kind: "guide" | "explainer"; slug: string; reason: string } | null {
  const trendTokens = significantTokens(normalizedKey);
  for (const entry of catalog) {
    const slugKey = normalizeTopicKey(entry.slug.replace(/-/g, " "));
    const titleKey = normalizeTopicKey(entry.title);
    const topicKey = entry.topic ? normalizeTopicKey(entry.topic) : "";

    if (
      normalizedKey === slugKey ||
      normalizedKey === titleKey ||
      (topicKey && normalizedKey === topicKey)
    ) {
      return { kind: entry.kind, slug: entry.slug, reason: "exact match" };
    }

    if (trendTokens.length >= 2) {
      const entrySet = new Set([
        ...significantTokens(entry.slug.replace(/-/g, " ")),
        ...significantTokens(entry.title),
        ...(entry.topic ? significantTokens(entry.topic) : []),
      ]);
      const overlap = trendTokens.filter((t) => entrySet.has(t));
      const minLen = Math.min(trendTokens.length, entrySet.size);
      if (
        (overlap.length === trendTokens.length && entrySet.size <= trendTokens.length + 3) ||
        (overlap.length >= 3 && minLen > 0 && overlap.length / minLen >= 0.75)
      ) {
        return {
          kind: entry.kind,
          slug: entry.slug,
          reason: `token overlap (${overlap.join(", ")})`,
        };
      }
    }
  }
  return null;
}

export function scoreTrendRelevance(
  topic: MergedTrendTopic,
): { relevanceScore: number; matchedDomain: string | null; filterReason: string | null } {
  const topicText = topic.topic.toLowerCase();
  const combinedText = [
    topic.topic,
    ...topic.newsItems.slice(0, 3).map((n) => n.title),
  ]
    .join(" ")
    .toLowerCase();

  let matchedDomain: string | null = null;
  let bestScore = 0;

  for (const rule of DOMAIN_RULES) {
    let hits = 0;
    let topicHits = 0;
    for (const kw of rule.keywords) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const matcher = new RegExp(`\\b${escaped}\\b`, "i");
      if (matcher.test(topicText)) topicHits++;
      if (matcher.test(combinedText)) hits++;
    }
    // Headlines may corroborate the query, but cannot establish its subject alone.
    if (topicHits > 0) {
      const score = Math.min(40, rule.weight + (hits - 1) * 8);
      if (score > bestScore) {
        bestScore = score;
        matchedDomain = rule.domain;
      }
    }
  }

  for (const off of OFF_TOPIC_PATTERNS) {
    if (off.pattern.test(combinedText) && bestScore < 24) {
      return { relevanceScore: 0, matchedDomain: null, filterReason: off.reason };
    }
  }

  if (bestScore === 0) {
    return {
      relevanceScore: 0,
      matchedDomain: null,
      filterReason: "no match to core science/astronomy/earth/calendar domains",
    };
  }

  return { relevanceScore: bestScore, matchedDomain, filterReason: null };
}

export function buildEditorialQueue(
  mergedTopics: MergedTrendTopic[],
  catalog: CatalogEntry[],
  options: {
    nowIso?: string;
    pollIntervalMinutes?: number;
    geosPolled?: TrendGeo[];
    totalRawItems?: number;
  } = {},
): EditorialQueueReport {
  const nowIso = options.nowIso ?? new Date().toISOString();
  const nowMs = new Date(nowIso).getTime();
  const pollIntervalMinutes = clampPollIntervalMinutes(
    options.pollIntervalMinutes ?? DEFAULT_POLL_INTERVAL_MINUTES,
  );
  const geosPolled = options.geosPolled ?? [...TREND_GEOS];

  const scored: EditorialQueueItem[] = mergedTopics.map((t) => {
    const vol = parseVolumeBand(t.volumeRaw);
    const { relevanceScore, matchedDomain, filterReason } = scoreTrendRelevance(t);
    const existingMatch = findCatalogMatch(t.normalizedKey, catalog);

    const multiGeoBonus = Math.min(15, Math.max(0, (t.geos.length - 1) * 5));
    const ageHours = Math.max(0, (nowMs - new Date(t.lastSeenAt).getTime()) / 3_600_000);
    const freshnessBonus = ageHours <= 6 ? 15 : ageHours <= 24 ? 10 : ageHours <= 72 ? 5 : 0;

    let status: EditorialQueueItem["status"] = "queued-for-claude";
    let penalty = 0;
    if (existingMatch) {
      status = "already-covered";
      penalty = 60;
    } else if (filterReason) {
      status = "filtered-off-topic";
      penalty = 80;
    }

    const opportunityScore = Math.max(
      0,
      Math.min(
        100,
        relevanceScore + vol.bandScore + multiGeoBonus + freshnessBonus - penalty,
      ),
    );

    const suggestedFormat: EditorialQueueItem["suggestedFormat"] =
      /\b(2026|2027|nasa|esa|artemis|eruption|kilauea|eclipse)\b/i.test(t.topic)
        ? "timely-explainer"
        : "evergreen-guide";

    return {
      rank: 0,
      topic: t.topic,
      normalizedKey: t.normalizedKey,
      suggestedSlug: toSlug(t.topic),
      suggestedFormat,
      matchedDomain,
      opportunityScore,
      relevanceScore,
      volumeBand: t.volumeBand,
      minSearches: t.maxVolumeMin,
      geos: [...t.geos],
      firstDetectedAt: t.firstDetectedAt,
      lastSeenAt: t.lastSeenAt,
      existingMatch,
      status,
      filterReason,
      primaryNewsRefs: t.newsItems.slice(0, 3).map((n) => ({
        source: n.source,
        title: n.title,
        url: n.url,
      })),
      safetyNote:
        "Draft review & primary-source verification required; never auto-publish.",
    };
  });

  scored.sort((a, b) => {
    const statusOrder = {
      "queued-for-claude": 0,
      "already-covered": 1,
      "filtered-off-topic": 2,
    };
    const sd = statusOrder[a.status] - statusOrder[b.status];
    if (sd !== 0) return sd;
    if (b.opportunityScore !== a.opportunityScore) {
      return b.opportunityScore - a.opportunityScore;
    }
    return b.minSearches - a.minSearches;
  });

  scored.forEach((item, idx) => {
    item.rank = idx + 1;
  });

  return {
    generatedAt: nowIso,
    pollIntervalMinutes,
    geosPolled,
    totalRawItems: options.totalRawItems ?? mergedTopics.length,
    dedupedTopics: mergedTopics.length,
    queuedCount: scored.filter((s) => s.status === "queued-for-claude").length,
    alreadyCoveredCount: scored.filter((s) => s.status === "already-covered").length,
    filteredCount: scored.filter((s) => s.status === "filtered-off-topic").length,
    queue: scored,
  };
}

export function formatEditorialQueueMarkdown(report: EditorialQueueReport): string {
  const lines: string[] = [
    "# V29 Google Trends Editorial Queue (Claude Handoff)",
    "",
    `- Generated: ${report.generatedAt}`,
    `- Poll interval: ${report.pollIntervalMinutes} minutes`,
    `- Geos polled: ${report.geosPolled.join(", ")}`,
    `- Raw items: ${report.totalRawItems} | Deduped topics: ${report.dedupedTopics} | Queued: ${report.queuedCount} | Already covered: ${report.alreadyCoveredCount} | Filtered: ${report.filteredCount}`,
    "",
    "> **Trust Gate:** Queue-only output. Never auto-publish; every queued topic requires primary-source verification and Lead approval.",
    "",
  ];

  const queued = report.queue.filter((q) => q.status === "queued-for-claude");
  if (queued.length === 0) {
    lines.push("No high-relevance new topics queued in this poll window.");
  } else {
    lines.push(
      "## Ranked Queue for Claude",
      "",
      "| Rank | Topic | Domain | Format | Score | Volume | Geos | First Detected |",
      "|---:|---|---|---|---:|---|---|---|",
    );
    for (const q of queued.slice(0, 25)) {
      lines.push(
        `| ${q.rank} | ${q.topic} | ${q.matchedDomain ?? "-"} | ${q.suggestedFormat} | ${q.opportunityScore} | ${q.volumeBand} | ${q.geos.join(", ")} | ${q.firstDetectedAt} |`,
      );
    }
  }

  return lines.join("\n") + "\n";
}
