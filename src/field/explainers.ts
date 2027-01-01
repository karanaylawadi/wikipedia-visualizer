// Timely explainers: dated, source-backed articles at /explained/<slug>.
// Content lives in content/explained/<yyyy-mm>/ and is reviewed like guides.
// A page is public only when its slug is in APPROVED_EXPLAINER_SLUGS and its
// readiness is "ready". A staging build may set EXPLAINERS_PREVIEW=1 to render
// every draft for review; preview pages are noindex and stay out of the sitemap.
import type { GuideWithVisual, VisualSpec } from "./visuals/types";
import { guides } from "./guides";
import coverData from "../../content/explained/2026-12/covers/covers.json" with { type: "json" };
import ex0 from "../../content/explained/2026-12/01-why-was-the-2026-atlantic-hurricane-season-so-quiet.json" with { type: "json" };
import ex1 from "../../content/explained/2026-12/02-how-does-the-space-station-stay-cool.json" with { type: "json" };
import ex2 from "../../content/explained/2026-12/03-how-does-the-x-59-quiet-the-sonic-boom.json" with { type: "json" };
import ex3 from "../../content/explained/2026-12/04-why-is-artemis-iii-not-landing-on-the-moon.json" with { type: "json" };
import ex4 from "../../content/explained/2026-12/05-why-does-kilauea-erupt-in-episodes.json" with { type: "json" };
import ex5 from "../../content/explained/2026-12/06-how-does-bepicolombo-put-two-spacecraft-around-mercury.json" with { type: "json" };
import ex6 from "../../content/explained/2026-12/07-how-does-hera-orbit-an-asteroid.json" with { type: "json" };
import ex7 from "../../content/explained/2026-12/08-how-big-was-the-2026-ozone-hole.json" with { type: "json" };
import ex8 from "../../content/explained/2026-12/09-what-does-a-month-above-2c-mean.json" with { type: "json" };
import ex9 from "../../content/explained/2026-12/10-why-did-nicer-stop-observing.json" with { type: "json" };
import ex10 from "../../content/explained/2026-12/11-how-does-icecube-catch-neutrinos.json" with { type: "json" };
import ex11 from "../../content/explained/2026-12/12-how-will-skyfall-drop-helicopters-on-mars.json" with { type: "json" };
import ex12 from "../../content/explained/2026-12/13-why-launch-science-balloons-from-antarctica.json" with { type: "json" };
import ex13 from "../../content/explained/2026-12/14-what-are-the-artemis-accords.json" with { type: "json" };
import ex14 from "../../content/explained/2026-12/15-which-mars-mission-has-lasted-longest.json" with { type: "json" };
import ex15 from "../../content/explained/2026-12/16-how-does-perseverance-drive-itself.json" with { type: "json" };
import ex16 from "../../content/explained/2026-12/17-why-is-starliner-flying-without-crew.json" with { type: "json" };
import ex17 from "../../content/explained/2026-12/18-how-does-optogenetics-control-brain-cells-with-light.json" with { type: "json" };
import ex18 from "../../content/explained/2026-12/19-what-do-romans-first-images-show.json" with { type: "json" };
import ex19 from "../../content/explained/2026-12/20-what-are-jupiters-trojan-asteroids.json" with { type: "json" };
import ex20 from "../../content/explained/2026-12/21-why-did-escapade-loop-past-earth.json" with { type: "json" };

export interface ExplainerSource {
  url: string;
  publisher: string;
  title?: string;
  published: string | null;
  updated?: string;
}

export interface ExplainerTimelineItem {
  date: string;
  event: string;
  source: number;
}

export interface ExplainerDevelopment {
  event: string;
  eventDate: string;
  primarySource: number;
  whyNow: string;
  timeline: ExplainerTimelineItem[];
}

interface RawExplainer {
  slug: string;
  topic: string;
  wikipediaTitle?: string;
  category: string;
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  answer: string;
  body: string[];
  facts: Array<{ headline?: string; text: string; source?: number }>;
  faq?: Array<{ q: string; a: string; source?: number }>;
  commonMistake?: string;
  sources: ExplainerSource[];
  visual: {
    controls: string[];
    notes: string[];
    spec: VisualSpec;
    altText?: string;
    defaultState?: number;
  };
  links?: { live?: string[]; batch?: string[] };
  development: ExplainerDevelopment;
  byline: string;
  published: string | null;
  updated: string;
  readiness?: { status?: string };
}

export interface Explainer extends GuideWithVisual {
  explainerSources: ExplainerSource[];
  development: ExplainerDevelopment;
  byline: string;
  published: string | null;
  updated: string;
  cover: { bg: string; body: string };
}

// Add a slug here only after lead acceptance, together with its release date
// in the content file's "published" field and readiness "ready".
export const APPROVED_EXPLAINER_SLUGS = new Set<string>([
  "how-does-the-space-station-stay-cool",
  "how-does-the-x-59-quiet-the-sonic-boom",
  "why-is-artemis-iii-not-landing-on-the-moon",
  "why-does-kilauea-erupt-in-episodes",
  "how-does-bepicolombo-put-two-spacecraft-around-mercury",
  "what-does-a-month-above-2c-mean",
  "how-does-icecube-catch-neutrinos",
  "how-will-skyfall-drop-helicopters-on-mars",
  "why-launch-science-balloons-from-antarctica",
  "what-are-the-artemis-accords",
  "which-mars-mission-has-lasted-longest",
  "why-is-starliner-flying-without-crew",
  "what-do-romans-first-images-show",
]);

export const EXPLAINERS_PREVIEW = process.env.EXPLAINERS_PREVIEW === "1";

const RAW_EXPLAINERS: RawExplainer[] = [
  ex0 as unknown as RawExplainer,
  ex1 as unknown as RawExplainer,
  ex2 as unknown as RawExplainer,
  ex3 as unknown as RawExplainer,
  ex4 as unknown as RawExplainer,
  ex5 as unknown as RawExplainer,
  ex6 as unknown as RawExplainer,
  ex7 as unknown as RawExplainer,
  ex8 as unknown as RawExplainer,
  ex9 as unknown as RawExplainer,
  ex10 as unknown as RawExplainer,
  ex11 as unknown as RawExplainer,
  ex12 as unknown as RawExplainer,
  ex13 as unknown as RawExplainer,
  ex14 as unknown as RawExplainer,
  ex15 as unknown as RawExplainer,
  ex16 as unknown as RawExplainer,
  ex17 as unknown as RawExplainer,
  ex18 as unknown as RawExplainer,
  ex19 as unknown as RawExplainer,
  ex20 as unknown as RawExplainer,
];

const covers = coverData as Record<string, { bg: string; body: string }>;

export function isApproved(raw: { slug: string; published: string | null; readiness?: { status?: string } }) {
  return (
    APPROVED_EXPLAINER_SLUGS.has(raw.slug) &&
    raw.readiness?.status === "ready" &&
    raw.published !== null
  );
}

const guideIndex = new Map<string, number>(guides.map((g, i) => [g.slug, i]));

function toExplainer(raw: RawExplainer): Explainer {
  const cover = covers[raw.slug];
  if (!cover) throw new Error(`Missing cover illustration for ${raw.slug}`);
  const links = [
    ...new Set(
      [...(raw.links?.live ?? []), ...(raw.links?.batch ?? [])]
        .map((slug) => guideIndex.get(slug))
        .filter((i): i is number => i !== undefined),
    ),
  ].slice(0, 4);
  return {
    slug: raw.slug,
    topic: raw.topic,
    wikipediaTitle: raw.wikipediaTitle,
    category: raw.category,
    title: raw.title,
    seoTitle: raw.seoTitle,
    metaDescription: raw.metaDescription,
    answer: raw.answer,
    body: raw.body.join("\n\n"),
    paragraphs: raw.body,
    facts: raw.facts.map((f) => f.text),
    factItems: raw.facts,
    faq: raw.faq,
    commonMistake: raw.commonMistake,
    source: raw.sources[0]?.url ?? "",
    publisher: raw.sources[0]?.publisher ?? "",
    sources: raw.sources.map(({ url, publisher, title }) => ({ url, publisher, title })),
    explainerSources: raw.sources,
    controls: raw.visual.controls,
    notes: raw.visual.notes,
    altText: raw.visual.altText,
    defaultState: raw.visual.defaultState,
    visual: raw.visual.spec,
    links,
    development: raw.development,
    byline: raw.byline,
    published: raw.published,
    updated: raw.updated,
    cover,
  };
}

/** Explainers that are publicly released (approved, ready and dated). */
export const approvedExplainers: Explainer[] = RAW_EXPLAINERS.filter(isApproved).map(toExplainer);

/** Explainers rendered by this build: approved ones, plus drafts on a preview build. */
export const explainers: Explainer[] = EXPLAINERS_PREVIEW
  ? RAW_EXPLAINERS.map(toExplainer)
  : approvedExplainers;

export function isPublicExplainer(slug: string) {
  return approvedExplainers.some((e) => e.slug === slug);
}

/** Public explainers that reference a given evergreen guide index. */
export function relatedExplainersForGuide(guideIndex: number): Explainer[] {
  return approvedExplainers.filter((e) => e.links.includes(guideIndex));
}
