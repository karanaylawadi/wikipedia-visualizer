# Technical SEO and monetization audit

**Audit date:** 28 December 2026

**Production site:** `https://www.visualizer.wiki`

**Repository baseline:** `origin/main` at `6a94d3f` (V26)

## Scope and confidence

This is a technical, production-verification follow-up. It does not propose
editorial topics, rewrite guide content, or recommend hosting/CDN changes.
The existing [SEO growth PR #18](https://github.com/karanaylawadi/wikipedia-visualizer/pull/18)
contains the keyword, content, historical Search Console, and AdSense planning
work; this report focuses on live route parity, crawl and measurement behavior,
and release gates.

Checks used public HTTP responses, a browser inspection at a 390 px viewport,
and source review of `origin/main`. Search Console, GA4 reports, the AdSense
account, Vercel deployment metadata, and field Core Web Vitals were not available
for this audit. A few production URLs were sampled; this was not a full crawl.
Priority and impact labels below are directional, not traffic or revenue
forecasts.

## Executive summary

The public site's crawl controls, canonical URLs, server-rendered guide content,
and visible internal links are in good shape. The highest-risk finding is that
the production sitemap advertises **69 guide URLs**, while current `main`
contains **8 guides** and statically generates only those 8. Two sampled URLs
present in production but absent from `main` still return 200. This is not proof
of a broken production deployment, but it is a material source-to-production
inventory mismatch. Resolve it before the next release so an ordinary deploy
does not unexpectedly remove or orphan existing organic landing pages.

The site has an AdSense publisher declaration and `ads.txt`, but no ad delivery
code was found in `main`; ad account approval and consent readiness were not
verified. Keep ads off until those checks and the privacy disclosures are
complete. GA4 is configured for the public host, but current search and diagram
interactions are not wired to engagement events, and the search query remains
part of the URL that automatic page-view collection can send.

## Findings

### 1. Production route inventory does not match `main` — highest priority

- The live `robots.txt` points to the live sitemap. The sitemap is valid XML with
  **73 unique URLs**: 69 `/guide/` URLs plus `/`, `/featured`, `/about`, and
  `/privacy`.
- Current `main` has 8 guide entries in [`src/field/guides.ts`](../../src/field/guides.ts).
  [`src/app/guide/[slug]/page.tsx`](../../src/app/guide/%5Bslug%5D/page.tsx)
  sets `dynamicParams = false` and generates only those entries. The sitemap
  implementation in [`src/app/sitemap.ts`](../../src/app/sitemap.ts) uses the
  same list, so this source revision would generate 12 total sitemap URLs: a
  61-guide difference from production.
- Production URLs including `/guide/why-is-venus-so-hot` and `/guide/what-is-dna`
  are in the live sitemap and returned 200, despite not being among the 8
  current-main guide slugs.
- The earlier Search Console snapshot described in PR #18 covered 8 guides;
  that snapshot is not a reliable coverage baseline for the 69-URL production
  inventory observed here.

**Action:** Have the release owner identify which guide inventory is intended
to remain public and record the production commit/route manifest alongside it.
Reconcile the code-generated sitemap, static route set, and production URLs.
Preserve URLs that should remain live; if a page is intentionally retired, map
it to the closest relevant surviving page with a permanent redirect rather
than silently dropping it. Then inspect the complete sitemap in Search Console.
This is a route/inventory check, not a request to change hosting architecture.

### 2. Indexability, robots, and canonical URLs — healthy, verify coverage

- `robots.txt` allows all user agents and declares the sitemap. The sampled
  guide pages return readable server-rendered HTML.
- The live sitemap includes the public guide directory and utility pages.
  Search lookup URLs (`/results?topic=...`) are `noindex,follow` and excluded
  from the sitemap, which is appropriate for query-specific results.
- The bare domain resolves to the `www` host. The homepage, directory, static
  pages, and sampled guide pages emit canonical URLs on `www`; guide canonicals
  are self-referential. The lookup route has no canonical, but its `noindex`
  directive prevents it becoming a duplicate index target.
- The mobile viewport metadata is present. No obvious duplicate-host or
  trailing-slash variant was found in sampled requests.

**Action:** After route parity is resolved, submit/refresh the production
sitemap in Search Console and inspect its submitted-versus-indexed counts.
Check representative URLs from each route family and investigate excluded,
soft-404, or alternate-canonical reports. Do not treat sitemap submission or a
200 response as proof of indexing.

### 3. Structured data and internal discovery — sound foundation

- Guide pages render an `Article` JSON-LD object with headline, description,
  author, canonical page URL, and citation.
- Guide pages also have a visible breadcrumb-like navigation element, and link
  to related guides. The directory links to all guide cards. This supports
  discovery, but the live route graph cannot be considered reconciled until
  finding 1 is closed.
- The breadcrumb is not currently expressed as `BreadcrumbList` structured
  data. No claim is made that adding it will produce a rich result.

**Action:** Once the intended route set is stable, validate representative
JSON-LD with Google's Rich Results Test and schema.org tooling. Optionally add
`BreadcrumbList` only when its items match the visible breadcrumb. Add a
release check that every sitemap URL resolves to the intended canonical page
and is reachable through at least one relevant internal link. Do not add
structured data for content or properties that are not visible and accurate.

### 4. Google and AI crawler access — no visible robots block

The wildcard robots rule allows crawling, the sitemap is discoverable, and
sampled guide text is present in the initial HTML rather than requiring a
client-side interaction. No AI-specific robots rule is present. This confirms
the public robots/HTML path only; it does not test each crawler's user agent or
any deployment-level bot protection.

**Action:** If the product wants specific search or answer-engine crawlers,
test their named user agents against representative routes and confirm the
production access logs do not block them. Set training-crawler policy
deliberately; do not broadly allow or block bots just to pursue an assumed
ranking benefit. A separate `llms.txt` file is not a prerequisite for Google
indexing.

### 5. Core Web Vitals and mobile — field status unknown

A spot check at 390 px showed no horizontal document overflow on a guide page.
The site has responsive breakpoints and a mobile viewport declaration. This
single browser check is not a Core Web Vitals measurement. No current Search
Console CWV report, CrUX field metrics, or PageSpeed Insights report was
available, so no LCP, INP, or CLS result is asserted.

**Action:** Check Search Console's mobile Core Web Vitals report and run
PageSpeed Insights for the homepage, directory, and top organic guide landing
pages. Prioritize field data at the 75th percentile; the good thresholds are
LCP ≤ 2.5 s, INP ≤ 200 ms, and CLS ≤ 0.1. Fix measured regressions only, then
recheck the same templates and devices. Do not infer field performance from a
single fast lab run.

### 6. GA4 — base tag is present; improve safe engagement measurement

- The production GA4 tag is present and the current source limits it to the
  public hostname; preview hosts are excluded. The current component configures
  the tag once, avoiding the repeated-config page-view pattern.
- The current search form and guide diagram controls do not call an analytics
  event. `trackSearch` exists in [`src/lib/gtag.ts`](../../src/lib/gtag.ts), but
  the current search component does not invoke it.
- Search terms are no longer sent as custom-event labels, but `/results` keeps
  the submitted topic in the URL. Automatic page-view collection can therefore
  send the query in `page_location` unless it is explicitly removed. Topic
  searches may contain personal or sensitive information.

**Action:**

1. Strip the `topic` query value from GA4 page-location reporting before
   collection; do not transmit raw search terms to GA4 in page locations,
   titles, referrers, or custom-event parameters. If search intent is needed,
   use an approved, non-identifying category or aggregate event.
2. Wire only useful, low-cardinality events for search submission, guide
   navigation, and diagram interaction. Validate counts and parameters in
   GA4 DebugView, especially client-side navigation, before using them for
   decisions.
3. Link the verified Search Console property to GA4 and compare organic landing
   page trends with Search Console Web clicks. Keep Search Console clicks and
   GA4 sessions separate; they are different measurements.
4. Report engaged sessions and guide-to-guide navigation by landing page.
   Avoid query strings as dimensions and confirm the consent behavior matches
   the applicable privacy requirements.

### 7. AdSense — keep serving disabled until approval and consent checks

- Current `main` includes the `google-adsense-account` publisher declaration
  and `public/ads.txt` contains a Google seller record. The public `ads.txt`
  endpoint returned 200.
- No ad loader or ad slot was found in current-main application source. The
  public response does not confirm AdSense account approval, site review,
  payment setup, or consent configuration.
- The privacy page describes Google Analytics but does not yet describe
  advertising partners or advertising cookies/consent. An `ads.txt` record is
  not proof that ads are approved or currently serving.

**Action:** Before any ad activation, verify the publisher ID and site status
in the owner's AdSense account, verify the live `ads.txt` seller line against
that account, and update the privacy/consent disclosures. Confirm current
Google-certified CMP requirements for the audiences and ad personalization
being served. Do not activate a paid tool or ad service as part of this audit.
If approved later, start with one clearly labeled responsive placement after
the guide's explanation and source block, outside the diagram controls; reserve
its dimensions and monitor CLS, engaged reading, and page RPM. Keep ads off
query-result and utility pages until their suitability is assessed.

## Prioritized action list

Impact is qualitative. "Traffic" is potential to protect or improve organic
discovery; "revenue" is potential to protect or improve monetization readiness.

| Priority | Action | Traffic | Revenue | Effort |
| --- | --- | --- | --- | --- |
| P0 | Reconcile the 69 production guide URLs with the 8 routes generated by `main`; preserve or intentionally redirect retired URLs. | High | High | Medium |
| P1 | Refresh Search Console coverage for the reconciled sitemap and inspect excluded/canonicalized URLs. | High | High | Low |
| P1 | Remove search-query values from GA4 page locations; wire privacy-safe search and diagram engagement events. | Medium | High | Low–Medium |
| P1 | Establish mobile field CWV baselines for the actual top landing pages; remediate only measured failures. | Medium | Medium | Low to measure; unknown to remediate |
| P2 | Validate Article data and optionally align BreadcrumbList with the visible breadcrumb; check sitemap-to-link reachability. | Low–Medium | Low–Medium | Low |
| P2 | Treat AdSense verification, accurate privacy/consent, and publisher approval as hard gates before serving. | None | High | Medium |

The 100,000 monthly organic-visit goal cannot be forecast from this technical
check. The Search Console figures in the open PR #18 are an early, small
baseline and predate the 69-URL production inventory observed here. Rebuild the
baseline after the route set and production source are reconciled; then use
28- and 90-day organic landing-page data to determine whether the target is
tracking toward reality. Technical SEO can protect crawlability and
measurement, but it does not by itself create demand or guarantee rankings.
