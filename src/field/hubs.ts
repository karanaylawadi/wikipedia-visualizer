import topicHubsData from "../../content/hubs/topic-hubs.json" with { type: "json" };
import relatedLinksData from "../../content/hubs/related-links.json" with { type: "json" };
import contextualLinksData from "../../content/hubs/contextual-links.json" with { type: "json" };

export interface TopicHubSection {
  title: string;
  guides: string[];
}

export interface TopicHub {
  slug: string;
  path: string;
  name: string;
  seoTitle: string;
  metaDescription: string;
  intro: string;
  sections: TopicHubSection[];
  alsoSee: string[];
}

export interface ContextualLink {
  target: string;
  anchor: string;
  paragraph: number;
}

type RelatedEntry = { slug: string; reason: string };

export const hubs: TopicHub[] = topicHubsData.hubs;

export const maxRelatedLinks: number = relatedLinksData.maxRelated ?? 8;

const hubMap = new Map<string, TopicHub>(hubs.map((h) => [h.slug, h]));

const primaryHubByGuide = new Map<string, TopicHub>();
for (const hub of hubs) {
  for (const section of hub.sections) {
    for (const slug of section.guides) {
      if (!primaryHubByGuide.has(slug)) {
        primaryHubByGuide.set(slug, hub);
      }
    }
  }
}

const relatedMap = relatedLinksData.related as Record<string, RelatedEntry[]>;
const contextualMap = contextualLinksData.contextual as Record<
  string,
  Array<ContextualLink & { context?: string }>
>;

export function hubBySlug(slug: string): TopicHub | undefined {
  return hubMap.get(slug);
}

export function primaryHubForGuide(slug: string): TopicHub | undefined {
  return primaryHubByGuide.get(slug);
}

export function relatedSlugsForGuide(slug: string): string[] | undefined {
  const entries = relatedMap[slug];
  if (!entries) return undefined;
  return entries.map((e) => e.slug);
}

export function contextualLinksForGuide(slug: string): ContextualLink[] {
  const entries = contextualMap[slug];
  if (!entries) return [];
  return entries.map(({ target, anchor, paragraph }) => ({
    target,
    anchor,
    paragraph,
  }));
}
