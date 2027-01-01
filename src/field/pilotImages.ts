export const PILOT_IMAGE_SLUGS = [
  "why-is-the-sky-blue",
  "why-are-clouds-white",
  "how-do-double-rainbows-form",
  "why-does-the-moon-change-shape",
  "what-is-a-noreaster",
  "how-does-encryption-work",
  "what-is-post-quantum-cryptography",
  "what-is-wind-chill",
  "what-is-a-drought",
  "does-groundhog-day-predict-the-weather",
  "what-causes-the-seasons",
  "spring-tides-vs-neap-tides",
  "solar-vs-lunar-eclipses",
  "what-is-a-black-hole",
  "how-does-mri-work",
  "how-do-noise-cancelling-headphones-work",
  "how-does-wifi-work",
  "how-do-undersea-internet-cables-work",
  "how-do-touchscreens-work",
  "how-does-a-heat-pump-work",
] as const;

const PILOT_SET = new Set<string>(PILOT_IMAGE_SLUGS);

export interface PilotImageMeta {
  slug: string;
  path: string;
  alt: string;
  title: string;
}

export function isPilotImageSlug(slug: string): boolean {
  return PILOT_SET.has(slug);
}

export function pilotDiagramAlt(guide: {
  title: string;
  topic?: string;
  altText?: string;
  notes?: string[];
  defaultState?: number;
}): string {
  const defaultIdx =
    guide.defaultState ?? (guide.topic === "Lunar phase" ? 1 : 0);
  const note = guide.notes?.[defaultIdx] ?? "";
  if (guide.altText) {
    return `${guide.altText} ${note}`.trim();
  }
  return note || `Explanatory diagram for ${guide.title}`;
}

export function pilotImageForGuide(guide: {
  slug: string;
  title: string;
  topic?: string;
  altText?: string;
  notes?: string[];
  defaultState?: number;
}): PilotImageMeta | undefined {
  if (!PILOT_SET.has(guide.slug)) return undefined;
  return {
    slug: guide.slug,
    path: `/images/guides/${guide.slug}-diagram.svg`,
    alt: pilotDiagramAlt(guide),
    title: guide.title,
  };
}
