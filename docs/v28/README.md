# V28 SEO growth pack (review only)

Status: **draft for review**. Nothing in this folder is routed, built, listed in `src/field/guides.ts` or included in the sitemap. Next.js only serves `src/app` routes and `public/`, so these files cannot be crawled from production or previews.

Prepared 26 December 2026 against `origin/main` at `6a94d3f` (V26). Related issues: #16 (growth roadmap), #7 (measurement and AdSense).

| File | What it holds |
| --- | --- |
| [01-measurement-baseline.md](01-measurement-baseline.md) | GA4 data for the last 28 and 90 days, and the exact Search Console access error |
| [02-technical-content-audit.md](02-technical-content-audit.md) | Production crawl of every sitemap URL, content depth and fixes ranked by effort |
| [03-keyword-opportunities.md](03-keyword-opportunities.md) | 50 long-tail opportunities with intent, competition, relevance, effort and priority |
| [04-topic-clusters.md](04-topic-clusters.md) | Five clusters, hub decisions and internal-link plan |
| [05-editorial-roadmap-90-days.md](05-editorial-roadmap-90-days.md) | Week-by-week plan from 29 Dec 2026 to 28 Mar 2027 |
| [06-adsense-readiness.md](06-adsense-readiness.md) | Content and policy readiness review, with ads kept off |
| [07-search-console-baseline.md](07-search-console-baseline.md) | Search Console clicks, impressions, CTR, positions, queries and index status (28 and 90 days) |
| [drafts/](drafts/) | Five draft visual guides with verified sources, visual specs and concept sketches |

## Rules this pack keeps

- No search volumes are given anywhere. Demand evidence is Google Autocomplete phrasing (collected 26 Dec 2026, `hl=en&gl=us`) and, where noted, a sampled results page. Search Console data (file 07) now overrides it where they disagree.
- Drafts follow the editorial rules in `CLAUDE.md`: one memorable fact per Did You Know item, no generic labels, every claim tied to a source that was opened and read on 26 Dec 2026. Claims that still need a reviewer check are marked **[check]**.
- A draft becomes a guide only after Karan reviews it, the visual is built in `Diagram.tsx` and `Art.tsx`, and `npm run build` plus `node scripts/check-guides.mjs` pass.
- Ads stay off. No paid tools, hosting changes, DNS changes or deployments were made.
