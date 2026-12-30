# January 2027 target dashboard

Fill in one row per week (each Monday, Dubai time) and copy the table into
issue #16. Leave a cell **blank, not zero,** when the source is not live yet.
Every figure must come from the named console. Nothing here is a forecast.

Baseline is frozen at 29 Dec 2026 (Search Console data through 27 Dec,
reported on #36, comment 8185014820). The post-cutover indexing steps are in
`january-2027-indexing-and-baseline.md`.

## 1. Weekly tracker

| Week ending | GSC clicks (7d) | GSC impressions (7d) | Avg. position | Indexed guides | Sitemap discovered | GA4 organic sessions (7d) | GA4 organic pageviews (7d) | Pages / organic session | AdSense page RPM | AdSense revenue (7d) |
|---|---|---|---|---|---|---|---|---|---|---|
| Baseline 27 Dec | 0 | 111 | 60.0 | 5 | 10 (read 20 Dec) | not yet enabled¹ | not yet enabled¹ | not yet enabled¹ | not approved² | not approved² |
| 4 Jan | | | | | | | | | | |
| 11 Jan | | | | | | | | | | |
| 18 Jan | | | | | | | | | | |
| 25 Jan | | | | | | | | | | |
| 1 Feb | | | | | | | | | | |

¹ GA4 stays off until the consent gate (#40) merges and the owner finishes the
GA4 console checks it lists. The 28-day figure of 9 organic sessions before
the gate came from the old tag and is not comparable with gated data.
² AdSense shows "Getting ready" and ads.txt "Authorized" (owner screenshot,
29 Dec). Ads stay off until approval, consent and the post-cutover ads.txt
smoke test pass.

Where each number comes from:

| Metric | Console path | Filter |
|---|---|---|
| Clicks, impressions, position | Search Console → Performance → Search results | Last 7 days, web, `https://www.visualizer.wiki/` property |
| Indexed guides | Search Console → Pages | Filter by `sitemap.xml`; count `/guide/` URLs under "Indexed" |
| Sitemap discovered | Search Console → Sitemaps | "Discovered pages" for `sitemap.xml` |
| Organic sessions and pageviews | GA4 → Reports → Acquisition → Traffic acquisition | Session default channel group = Organic Search |
| Pages / organic session | GA4 organic pageviews ÷ organic sessions | Same date range |
| Page RPM, revenue | AdSense → Reports → Sites | visualizer.wiki, same 7 days |

## 2. January gates (from the #16 roadmap)

| Gate | Threshold | Decision if missed |
|---|---|---|
| Sitemap read after cutover | 204 URLs submitted | Fix sitemap or robots before anything else |
| Indexing | ≥ 50% of the 200 guides indexed by mid-January | No new batch; deepen existing guides instead |
| "Crawled – currently not indexed" | Not rising week on week | Treat as a thin-content signal; pause batches |
| Refreshed guides (#39, this PR) | Compare 28-day impressions and position from deploy date | Revert wording only if position falls on the owner query |

## 3. What AED 10,000 a month needs (illustrative only)

These are **arithmetic scenarios, not forecasts**. No RPM, traffic or growth
rate is assumed to be likely. AdSense will show real RPM only after approval.

AED 10,000 ≈ **USD 2,723** at the fixed 3.6725 AED/USD peg.

Page RPM = revenue per 1,000 monetized page views. Required page RPM =
2,723 ÷ (monthly monetized page views ÷ 1,000).

| Monthly organic visits | Pages per visit | Monetized page views | Page RPM needed (USD) |
|---|---|---|---|
| 100,000 | 1.0 | 100,000 | 27.23 |
| 100,000 | 1.5 | 150,000 | 18.15 |
| 100,000 | 2.5 | 250,000 | 10.89 |
| 200,000 | 1.5 | 300,000 | 9.08 |
| 250,000 | 2.0 | 500,000 | 5.45 |

Read the table the other way to check a real RPM once one exists. With page
RPM *R* (USD) and *P* pages per visit, monthly visits needed =
2,723,000 ÷ (*R* × *P*).

What each lever means for this site:

- **Pages per visit:** contextual related links (now 4 per guide, slug-based
  for legacy guides) and the planned Ocean and Solar-system hubs.
- **Advertiser relevance:** home technology, energy, cars, travel and Gulf
  weather topics rank first in the next-20 list. Advertiser fit is a
  qualitative judgement, not a measured CPC.
- **Geography:** US and UK give most current impressions (68 and 29
  impressions in the 29 Dec pull), which tends to matter for RPM. This is not a measured RPM
  effect.

## 4. Rules for this dashboard

- No invented keyword volumes, RPMs or growth rates. Mark any proxy as a proxy.
- Compare 28-day windows when judging a single page. At this traffic level,
  one impression moves average position a lot.
- Keep the same columns every week so trends stay comparable.
