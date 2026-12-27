export type AccentTone = "cobalt" | "sage" | "terracotta";

export interface TimelineEventSpec {
  date: string;
  title: string;
  detail?: string;
  accent?: AccentTone;
}

export interface TimelineVisualSpec {
  kind: "timeline";
  background?: "light" | "surface";
  events: TimelineEventSpec[];
}

export interface ProcessStepSpec {
  label: string;
  sublabel?: string;
  accent?: AccentTone;
}

export interface ProcessVisualSpec {
  kind: "process";
  layout?: "linear" | "cycle";
  steps: ProcessStepSpec[];
}

export interface ComparisonStateSpec {
  leftTitle: string;
  leftValue?: string;
  leftPoints: string[];
  rightTitle: string;
  rightValue?: string;
  rightPoints: string[];
  highlight?: "left" | "right" | "both";
}

export interface ComparisonVisualSpec {
  kind: "comparison";
  states: ComparisonStateSpec[];
}

export interface CauseEffectStateSpec {
  cause: string;
  causeDetail?: string;
  bridge: string;
  effect: string;
  effectDetail?: string;
  tone?: AccentTone;
}

export interface CauseEffectVisualSpec {
  kind: "cause-effect";
  states: CauseEffectStateSpec[];
}

export interface CelestialBodySpec {
  label?: string;
  x: number;
  y: number;
  r: number;
  kind: "sun" | "earth" | "moon" | "mars" | "ringed" | "star";
}

export interface AstronomyStateSpec {
  bodies: CelestialBodySpec[];
  orbits?: Array<{ cx: number; cy: number; rx: number; ry: number }>;
  rays?: Array<{
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    color?: string;
    dashed?: boolean;
  }>;
  shadow?: { d: string; opacity?: number };
}

export interface AstronomyVisualSpec {
  kind: "astronomy";
  states: AstronomyStateSpec[];
}

export interface GeographyLayerSpec {
  label: string;
  color: string;
  y: number;
  height: number;
  textColor?: string;
}

export interface GeographyStateSpec {
  sky?: string;
  layers: GeographyLayerSpec[];
  markers?: Array<{ x: number; y: number; label: string }>;
  arrows?: Array<{ d: string; label?: string; color?: string }>;
}

export interface GeographyVisualSpec {
  kind: "geography";
  states: GeographyStateSpec[];
}

export interface DiagramShapeSpec {
  type: "circle" | "rect" | "path";
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  d?: string;
  cx?: number;
  cy?: number;
  r?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  rx?: number;
}

export interface DiagramCalloutSpec {
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  label: string;
  anchor?: "start" | "middle" | "end";
}

export interface LabelledDiagramVisualSpec {
  kind: "labelled-diagram";
  background?: "light" | "sky" | "dark";
  shapes: DiagramShapeSpec[];
  callouts: DiagramCalloutSpec[];
}

export interface ChartDatumSpec {
  label: string;
  value: number;
  display?: string;
  accent?: AccentTone;
}

export interface ChartStateSpec {
  subtitle?: string;
  data: ChartDatumSpec[];
}

export interface ChartVisualSpec {
  kind: "chart";
  chartType: "bar" | "line";
  unit?: string;
  scaleMode?: "shared" | "per-state";
  states: ChartStateSpec[];
}

export type VisualSpec =
  | TimelineVisualSpec
  | ProcessVisualSpec
  | ComparisonVisualSpec
  | CauseEffectVisualSpec
  | AstronomyVisualSpec
  | GeographyVisualSpec
  | LabelledDiagramVisualSpec
  | ChartVisualSpec;

export interface GuideSourceSpec {
  url: string;
  publisher: string;
  title?: string;
}

export interface GuideFactItem {
  headline?: string;
  text: string;
  source?: number;
}

export interface GuideFaqItem {
  q: string;
  a: string;
  source?: number;
}

export interface GuideWithVisual {
  slug: string;
  topic: string;
  wikipediaTitle?: string;
  category: string;
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  answer: string;
  body: string;
  paragraphs?: string[];
  facts: string[];
  factItems?: GuideFactItem[];
  faq?: GuideFaqItem[];
  commonMistake?: string;
  source: string;
  publisher: string;
  sources?: GuideSourceSpec[];
  controls: string[];
  notes: string[];
  altText?: string;
  links: number[];
  visual?: VisualSpec;
  defaultState?: number;
}

export const ACCENT_COLORS: Record<AccentTone, { fill: string; tint: string }> = {
  cobalt: { fill: "#1C3D82", tint: "#EEF2FA" },
  sage: { fill: "#26604D", tint: "#EAF2EE" },
  terracotta: { fill: "#A8411B", tint: "#F9EFEA" },
};
