# Minimal "News Explained" (`/explained/`) Design Proposal

**Goal:** Support timely, primary-source-backed science/technology/space/weather explainers using the existing Visualizer.wiki design system, with **zero interface redesign** and **zero clutter** in the global header. (Draft proposal only; no public route or publication until content and editorial gates are approved.)

## 1. Minimal UI & Component Reuse
- **Header & Navigation:** Keep the existing 3-item header (`Visualizer.wiki`, `Visual Guides`, `Surprise me`) unchanged so mobile (`375px` / `390px`) single-line navigation stays intact.
- **Directory (`/explained`):** Reuse `Directory` / `Cards` (`src/field/Directory.tsx`, `src/field/Cards.tsx`) with a single optional link from `/featured` ("Timely explainers ->") once 5+ reviewed explainers exist.
- **Article Page (`/explained/[slug]`):** Reuse the exact `reader` layout (`src/app/guide/[slug]/page.tsx`):
  - `.breadcrumb`: `← Timely Explainers` + `.pill-badge` (category, e.g. `SPACE` / `WEATHER`)
  - `h1` + `.lead` (concise ≤60-word direct answer)
  - `<Diagram>` (subject-specific `VisualSpec` passing `validateVisualSpec`)
  - Concise context paragraphs + `.facts-panel` ("Key facts") + `.faq-section`
  - `<aside>` attribution: `By Team Visualizer.wiki` + `Published <date>` + primary source links (NASA, NOAA, ESA, USGS, CERN)
  - Related evergreen guides via `<Cards>`

## 2. Editorial, Visual & Technical Gates
- **Cover Art & Usage Rights:** Every explainer must have an original inline SVG cover in `src/field/guideCovers.ts` (unique slug, distinct SVG body, zero third-party stock images).
- **Visual Quality:** Must use a data-driven or spatial primitive (`chart`, `timeline`, `comparison`, `astronomy`, `geography`, `labelled-diagram`, `process`, `cause-effect`) that adds explanatory value beyond prose, with `0` clipped/overlapping SVG labels and WCAG-compliant contrast at `375px`, `390px`, and `1280px`.
- **Metadata & Indexing:** Static pre-rendering (`generateStaticParams`), `Article` JSON-LD matching visible `h1`/`.lead`/`datePublished`/`dateModified` and `Team Visualizer.wiki` author, canonical URL `https://www.visualizer.wiki/explained/<slug>`, and sitemap inclusion only after editorial review.
