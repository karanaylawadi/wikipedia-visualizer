import { NextResponse } from "next/server";
import { getArticleIntelligence, searchWikipedia } from "@/lib/editorial/wikipedia";
import { CACHE_VERSION, createCacheKey, getCachedAnalysis, setCachedAnalysis } from "@/lib/editorial/cache";
import { processKnowledgeDAG } from "@/lib/knowledge/dag";
import { curateRelatedExploration } from "@/lib/editorial/related";
import {
  screenAnalyzeRequest,
  hasQuotaFailure,
  compilerProducedRealOutput,
  hasReadableContent,
  shouldCacheAnalysis,
} from "@/lib/ai/aiAvailability";
import { singleFlight } from "@/lib/net/singleFlight";

interface BreadcrumbItem {
  label: string;
  url: string;
}

interface SEOMetadata {
  metaTitle: string;
  metaDescription: string;
  openGraphTitle: string;
  openGraphDescription: string;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  jsonLdSchema: Record<string, unknown>;
}

function buildStage15SEO(topic: string, descriptionSource: string, category: string): SEOMetadata {
  const metaTitle = `${topic} — Premium Editorial Briefing | Visualizer.wiki`;
  const metaDescription = descriptionSource.slice(0, 155) + (descriptionSource.length > 155 ? "..." : "");
  const openGraphTitle = `${topic} Explained in 5 Minutes`;
  const openGraphDescription = `Read the Visualizer.wiki briefing on ${topic}. Discover key insights, timelines, and facts.`;
  const canonicalUrl = `https://visualizer.wiki/results?topic=${encodeURIComponent(topic)}`;

  const breadcrumbs = [
    { label: "Home", url: "/" },
    { label: category || "Topic", url: `/results?category=${encodeURIComponent(category || "Topic")}` },
    { label: topic, url: canonicalUrl }
  ];

  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": metaTitle,
    "description": metaDescription,
    "url": canonicalUrl,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": canonicalUrl
    },
    "publisher": {
      "@type": "Organization",
      "name": "Visualizer.wiki",
      "logo": {
        "@type": "ImageObject",
        "url": "https://visualizer.wiki/icon.png"
      }
    }
  };

  return {
    metaTitle,
    metaDescription,
    openGraphTitle,
    openGraphDescription,
    canonicalUrl,
    breadcrumbs,
    jsonLdSchema
  };
}

// The client gives up at 65 seconds (src/field/More.tsx). Without a
// matching server bound, a request the reader has already abandoned keeps
// calling the model to the platform's own limit, which is the most
// expensive way to produce something nobody sees.
export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as { topic?: string };
    const topic = typeof body.topic === "string" ? body.topic.trim() : undefined;

    // Admission control runs before anything is fetched, generated or
    // written. See src/lib/ai/aiAvailability.ts for why each refusal is
    // cheaper and more honest than generating filler.
    const refusal = screenAnalyzeRequest(topic, process.env.GEMINI_API_KEY);
    if (refusal) {
      return NextResponse.json(
        { error: refusal.error, reason: refusal.reason },
        { status: refusal.status },
      );
    }

    const topicKey = createCacheKey(topic!);
    const cachedData = await getCachedAnalysis(topicKey);
    if (cachedData) {
      return NextResponse.json({
        ...cachedData,
        cacheStatus: "hit",
      });
    }

    // One pipeline run per topic per process. A double click, a remount,
    // or two readers arriving on the same topic at once share a single
    // run instead of each paying for a full set of model calls.
    return await singleFlight(`analyze:${topicKey}`, () =>
      generate(topic!, topicKey),
    );
  } catch (error) {
    console.error("Analyze route V15 failed:", error);
    return NextResponse.json({ error: "The analysis request failed." }, { status: 500 });
  }
}

async function generate(topic: string, topicKey: string) {
  // 1. Fetch raw Wikipedia data
  let articleSource = await getArticleIntelligence(topic);
  if (!articleSource) {
    const searchResult = await searchWikipedia(topic);
    if (!searchResult) {
      return NextResponse.json({ error: "No article was found for that topic." }, { status: 404 });
    }
    articleSource = {
      ...searchResult,
      lead: searchResult.extract.split(".")[0] + ".",
      sectionHeadings: [],
      wikitext: "",
      links: [],
      categories: []
    };
  }

  // 2. Compile and compile-check via Stage 7 DAG Pipeline
  const artifact = await processKnowledgeDAG(topic, articleSource);

  // 2b. Module hiding: a module the quality gate marked hidden is never
  // sent to the frontend as if it were validated content. The existing
  // components already guard on empty/undefined props
  // (FactCards/KnowledgeJourney/DiscoveryCarousel in results/page.tsx,
  // EditorialCarousel returning null on an empty cards array), so hiding
  // a module here requires no frontend change — see
  // reports/releases/V18_PHASE1_IMPLEMENTATION_PLAN.md.
  const hidden = new Set(artifact.qualityAssessment.modulesHidden);
  const isFail = artifact.qualityAssessment.status === "FAIL";
  // Bibliography years and lead snippets from the legacy recovery path
  // are unsuitable as dated events or curated facts, even on a cache hit.
  const compilerSucceeded = compilerProducedRealOutput(artifact.stageDiagnostics);
  if (!compilerSucceeded) {
    hidden.add("timeline");
    hidden.add("didYouKnow");
  }
  const quotaFailure = hasQuotaFailure(artifact.stageDiagnostics);

  // 3. Process compatibility mapping for VisualSnapshot.tsx rendering
  const ontologyName = artifact.ontology.name;
  const mappedStructuredFacts: Record<string,unknown> = {
    title: artifact.structuredFacts.title,
    subtitle: artifact.structuredFacts.subtitle,
    leadParagraph: artifact.structuredFacts.leadParagraph,
    categories: artifact.ontology.labels,
    majorSections: artifact.sourceReferences.map(r => r.title),
    relatedArticles: hidden.has("relatedTopics") ? [] : artifact.relatedTopics,
    importantDates: hidden.has("timeline") ? [] : artifact.timeline.map((t) => `${t.year}: ${t.headline}`),
    extractSummary: artifact.structuredFacts.briefSummary,
    statistics: artifact.rankedFacts.filter((f) => /\d/.test(f.fact)).map((f) => f.fact),
    keyPeople: artifact.namedEntities.filter((e) => e.type === "Person").map((e) => e.name),
    locations: artifact.namedEntities.filter((e) => e.type === "Place").map((e) => e.name),
    organizations: artifact.namedEntities.filter((e) => e.type === "Org").map((e) => e.name),

    // Inject ontology metadata
    entityType: artifact.ontology.labels[0],
    ontologyLabels: artifact.ontology.labels
  };

  // Inject ontology specific block data — only when the quality gate
  // considers required-field coverage sufficient. A block with mostly
  // absent/placeholder fields is omitted rather than rendered half-empty.
  if (!hidden.has("structuredFactsData")) {
    if (ontologyName === "Movie") mappedStructuredFacts.movieData = artifact.structuredFacts;
    else if (ontologyName === "Person") mappedStructuredFacts.personData = artifact.structuredFacts;
    else if (ontologyName === "Technology") mappedStructuredFacts.technologyData = artifact.structuredFacts;
    else if (ontologyName === "Country") mappedStructuredFacts.countryData = artifact.structuredFacts;
    else if (ontologyName === "Company") mappedStructuredFacts.companyData = artifact.structuredFacts;
    else if (ontologyName === "Art Movement") mappedStructuredFacts.bookData = artifact.structuredFacts;
    else if (ontologyName === "Science") mappedStructuredFacts.scienceData = artifact.structuredFacts;
    else if (ontologyName === "Organization") mappedStructuredFacts.organizationData = artifact.structuredFacts;
    else if (ontologyName === "Historical Event") mappedStructuredFacts.historyData = artifact.structuredFacts;
  }

  // 4. Related journeys mapping
  const topicKnowledgeCompat = {
    entityType: artifact.ontology.labels[0],
    ontologyLabels: artifact.ontology.labels,
    common: {
      title: artifact.structuredFacts.title,
      description: artifact.structuredFacts.subtitle,
      relatedTopics: artifact.relatedTopics
    }
  };
  const explored = hidden.has("relatedTopics") ? [] : await curateRelatedExploration(topicKey, topicKnowledgeCompat);

  // 5. SEO Metadata Builder — never built from a summary the quality
  // gate didn't trust. A low-quality/fallback-heavy briefSummary falls
  // back to the real Wikipedia extract instead, so a search-result
  // snippet never reads "Topic records confirm that..."
  // (V17_FORENSIC_AUDIT.md, Bug #16).
  const trustedSummary =
    artifact.qualityAssessment.status !== "FAIL" && artifact.structuredFacts.briefSummary
      ? artifact.structuredFacts.briefSummary
      : articleSource.extract;
  const seo = buildStage15SEO(
    artifact.structuredFacts.title,
    trustedSummary,
    artifact.ontology.labels[0]
  );

  const includeDiagnostics = process.env.NODE_ENV !== "production" || process.env.DEBUG_QUALITY === "1";

  const responseData = {
    article: {
      title: artifact.structuredFacts.title,
      description: artifact.structuredFacts.subtitle,
      extract: articleSource.extract,
      thumbnail: articleSource.thumbnail?.source ?? null,
      url: articleSource.content_urls?.desktop?.page ?? null,
    },
    topicCategory: artifact.ontology.labels[0],
    topicSubcategory: "General",
    ontologyLabels: artifact.ontology.labels,
    entityType: artifact.ontology.labels[0],
    shortSummary: isFail ? "" : artifact.structuredFacts.briefSummary,
    // V19: the single editorial article. Empty string when the writer
    // could not produce a verified one (never fabricated) or when the
    // artifact failed the quality gate — the UI omits the section.
    editorialBrief: isFail ? "" : artifact.structuredFacts.editorialBrief || "",
    resultCards: hidden.has("cards") ? [] : artifact.structuredFacts.cards || [],
    didYouKnow: hidden.has("didYouKnow") ? [] : artifact.triviaCandidates.slice(0, 5),
    exploredTopics: explored,
    timeline: hidden.has("timeline") ? [] : artifact.timeline,
    // V19: additive field for the knowledge-graph visualization — the
    // triples were always computed by knowledgeGraph.ts and stored on
    // the artifact, just never previously sent to the frontend.
    knowledgeGraph: hidden.has("knowledgeGraph") ? [] : artifact.knowledgeGraph,
    seo,
    structuredFacts: mappedStructuredFacts,
    relatedList: hidden.has("relatedTopics") ? [] : artifact.relatedTopics,
    generatedAt: new Date().toISOString(),
    cacheVersion: CACHE_VERSION,
    // Minimal, always-present status field — safe to expose in
    // production. Full diagnostics (per-stage LLM/fallback breakdown)
    // are developer-facing only, per requirement 8.
    qualityStatus: artifact.qualityAssessment.status,
    ...(includeDiagnostics
      ? { qualityAssessment: artifact.qualityAssessment, stageDiagnostics: artifact.stageDiagnostics }
      : {}),
  };

  // Quota exhaustion that left nothing readable is reported as exactly
  // that. The alternative — a 200 whose every section is hidden — asks
  // the client to infer a provider failure from an empty payload, and
  // invites it to treat deterministic recovery text as an AI answer.
  if (quotaFailure && !hasReadableContent(responseData)) {
    return NextResponse.json(
      {
        error: "Extra details are unavailable right now.",
        reason: "ai_quota_exhausted",
      },
      { status: 503 },
    );
  }

  // Cache the resolved API response payload in Redis
  if (shouldCacheAnalysis({ isFail, includeDiagnostics, quotaFailure, compilerSucceeded })) {
    await setCachedAnalysis(topicKey, responseData);
  }

  return NextResponse.json({
    ...responseData,
    cacheStatus: "miss",
  });
}
