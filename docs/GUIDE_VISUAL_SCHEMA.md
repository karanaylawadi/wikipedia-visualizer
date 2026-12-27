# Scalable Guide Visual Schema (`VisualSpec`)

This document defines the data-driven visual format for Visualizer.wiki guides (`src/field/visuals/types.ts`).
By adding an optional `visual` property to a guide entry, new guides render interactive, accessible, responsive SVG diagrams via `VisualRenderer` (`src/field/Diagram.tsx`) without writing custom React or SVG components.

## Core Contract

Every guide with a `visual` field must still satisfy all editorial and SEO gates:

- `controls`: array of 2–4 short button labels (e.g., `["1990", "2009", "2021"]`).
- `notes`: array of exact same length as `controls`; `notes[i]` is shown in `<figcaption aria-live="polite">` and used as the SVG `aria-label` when state `i` is active.
- `defaultState` (optional): 0-indexed default active state (defaults to `0`).
- `visual`: one of the 8 `VisualSpec` kinds below.
- Canvas coordinate system: `viewBox="0 0 430 204"`. Keep text labels concise so they remain legible at `375px` mobile width.

## Accent Tokens

Use only the three editorial accent names for `accent` / `tone`:

- `"cobalt"` (`#1C3D82` / `#EEF2FA`) — primary / default
- `"sage"` (`#26604D` / `#EAF2EE`) — secondary / natural balance
- `"terracotta"` (`#A8411B` / `#F9EFEA`) — highlight / warning / contrast

---

## 1. `timeline` — Chronological Milestones

`controls.length` should equal `events.length` (2–6 events). Clicking a node or a control button highlights that milestone.

```ts
visual: {
  kind: "timeline",
  background: "light", // "light" | "surface"
  events: [
    { date: "1990", title: "Hubble launches", accent: "cobalt" },
    { date: "2009", title: "Kepler exoplanets", accent: "sage" },
    { date: "2021", title: "Webb infrared", accent: "terracotta" },
  ],
}
```

## 2. `process` — Scientific Processes & Cycles

`controls.length` should equal `steps.length` (2–5 steps). Set `layout: "cycle"` for closed loops (e.g., water cycle, carbon cycle) or `"linear"` for directional sequences.

```ts
visual: {
  kind: "process",
  layout: "linear", // "linear" | "cycle"
  steps: [
    { label: "Sunlight", sublabel: "Chlorophyll", accent: "terracotta" },
    { label: "Split water", sublabel: "Releases O₂", accent: "cobalt" },
    { label: "Fix carbon", sublabel: "Builds sugar", accent: "sage" },
  ],
}
```

## 3. `comparison` — Side-by-Side Comparisons

`states.length` must equal `controls.length`. Each state compares `leftTitle` vs `rightTitle` with up to 3 concise `leftPoints` / `rightPoints` and optional `highlight: "left" | "right" | "both"`.

```ts
visual: {
  kind: "comparison",
  states: [
    {
      leftTitle: "Conduction",
      leftValue: "Direct touch",
      leftPoints: ["Atoms vibrate in place", "Best in metals", "No bulk flow"],
      rightTitle: "Convection",
      rightValue: "Fluid motion",
      rightPoints: ["Warm fluid rises", "Cool fluid sinks", "Liquids & gases"],
      highlight: "left",
    },
  ],
}
```

## 4. `cause-effect` — Cause-and-Effect Explanations

`states.length` must equal `controls.length`. Renders `cause` → `bridge` → `effect`.

```ts
visual: {
  kind: "cause-effect",
  states: [
    {
      cause: "More heat-trapping gas",
      causeDetail: "Higher CO₂ & methane",
      bridge: "Absorbs more infrared",
      effect: "Surface warms",
      effectDetail: "Energy accumulates in oceans",
      tone: "terracotta",
    },
  ],
}
```

## 5. `astronomy` — Space & Astronomy Illustrations

Renders on a deep-space `#142958` canvas (`430×204`). `states.length` must equal `controls.length`.

- `bodies`: `{ kind: "sun" | "earth" | "moon" | "mars" | "ringed" | "star", x, y, r, label? }`
- `orbits` (optional): `{ cx, cy, rx, ry }`
- `rays` (optional): `{ x1, y1, x2, y2, color?, dashed? }`
- `shadow` (optional): `{ d: string, opacity?: number }`

## 6. `geography` — Geographical & Cross-Section Illustrations

Renders layered bands (`layers`), `markers`, and directional `arrows` on `430×204`. `states.length` must equal `controls.length`.

```ts
visual: {
  kind: "geography",
  states: [
    {
      sky: "#DBEAFA",
      layers: [
        { label: "Sunlight zone (0–200 m)", color: "#2D8BBA", y: 36, height: 50 },
        { label: "Midnight zone (>1,000 m)", color: "#12305A", y: 86, height: 118 },
      ],
      markers: [{ x: 310, y: 58, label: "Photosynthesis" }],
    },
  ],
}
```

## 7. `labelled-diagram` — Labelled Diagrams

Renders static geometric `shapes` (`circle`, `rect`, `path`) with interactive `callouts`. `controls.length` should equal `callouts.length`.

```ts
visual: {
  kind: "labelled-diagram",
  background: "sky", // "light" | "sky" | "dark"
  shapes: [
    { type: "rect", x: 0, y: 156, width: 430, height: 48, fill: "#8C6D53" },
  ],
  callouts: [
    { x: 215, y: 176, labelX: 112, labelY: 184, label: "Magma chamber", anchor: "end" },
  ],
}
```

## 8. `chart` — Statistics & Charts

Renders `"bar"` or `"line"` charts (up to 6 data points per state) with a truthful zero baseline and signed range support (negative bars extend downward from zero; `0` has zero bar height). `states.length` must equal `controls.length`.

- `scaleMode` (optional): `"shared"` (default — uses a single scale across all states so comparisons remain truthful) or `"per-state"` (use only when states have different units, e.g. `%` vs `ppm`).

```ts
visual: {
  kind: "chart",
  chartType: "bar", // "bar" | "line"
  unit: "%",
  scaleMode: "shared", // "shared" | "per-state"
  states: [
    {
      subtitle: "Composition of dry air (%)",
      data: [
        { label: "Nitrogen", value: 78, display: "78%", accent: "cobalt" },
        { label: "Oxygen", value: 21, display: "21%", accent: "sage" },
      ],
    },
  ],
}
```

## Verification Checklist for New Guides

1. `validateVisualSpec(guide)` (`src/field/visuals/validate.ts`) returns `[]` (checks cardinality, finite numbers, and `430×204` canvas bounds).
2. `npx tsc --noEmit` passes with zero errors.
3. `npm run build` prerenders `/guide/<slug>` cleanly.
4. `node scripts/check-guides.mjs` passes canonical, sitemap, directory, and `aria-pressed="true"` checks.
5. No external dependencies, runtime AI calls, or unverified claims.
