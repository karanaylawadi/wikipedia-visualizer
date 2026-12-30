# Post-cutover indexing checklist and January 2027 baseline

Owner actions only. Nothing here is automated, and nothing here should run before
the project lead approves the release and the www/apex cutover is smoke-checked
(issue #36, release sequence of 29 Dec).

## 1. Before resubmitting

Run these against production after cutover, not against a preview.

- [ ] `https://www.visualizer.wiki/sitemap.xml` returns 200 and lists 204 URLs
      (200 guides + `/`, `/featured`, `/about`, `/privacy`). Local build of this
      branch: `node scripts/check-guides.mjs` reports 200 pre-rendered guides.
- [ ] Every sitemap URL uses the `https://www.visualizer.wiki` origin and has a
      self-referencing canonical.
- [ ] `https://visualizer.wiki/` and `http://` variants redirect once (301/308)
      to `https://www.visualizer.wiki/`.
- [ ] `robots.txt` returns 200, points to the sitemap, and does not block `/guide/`.
- [ ] Production responses carry no `X-Robots-Tag: noindex` (staging does, by design).
- [ ] Spot-check five guides in a private window: H1, lead answer, diagram,
      FAQ and sources render; no console errors.

## 2. Resubmit (Search Console, `https://www.visualizer.wiki/` property)

- [ ] Sitemaps → remove nothing → submit `sitemap.xml` again. Record the
      "Last read" date and "Discovered pages" count. Before cutover Google last
      read it on 20 Dec, when it listed 10 URLs.
- [ ] URL Inspection → "Request indexing" for the 10 priority URLs below,
      one at a time (Google caps daily requests per property).
- [ ] Also request indexing for the four refreshed guides in this PR once it is live.

Priority URLs (chosen in the 29 Dec #36 report for cluster coverage and
advertiser fit, not from volume data):

1. /guide/what-causes-tides
2. /guide/solstice-vs-equinox
3. /guide/what-color-is-the-sun
4. /guide/umbra-vs-penumbra
5. /guide/how-does-gps-work
6. /guide/how-do-solar-panels-work
7. /guide/what-causes-the-northern-lights
8. /guide/how-do-hurricanes-form
9. /guide/why-is-the-ocean-salty
10. /guide/what-is-a-black-hole

Refreshed in this PR (request after deploy): /guide/why-are-clouds-white,
/guide/why-does-the-moon-change-shape, /guide/how-do-double-rainbows-form,
/guide/why-is-the-sky-blue.

Optional, no cost: submit the same sitemap in Bing Webmaster Tools (import from
Search Console). Do not use any paid indexing service.

## 3. January baseline (frozen 29 Dec 2026)

Source: Search Console via the existing read-only service account, data through
27 Dec, reported on #36 (comment 8185014820). No search volumes are estimated.

| Window | Clicks | Impressions | CTR | Avg. position |
|---|---|---|---|---|
| Last 7 days (20–27 Dec) | 0 | 111 | 0% | 60.0 |
| Last 28 days (29 Nov–27 Dec) | 4 | 147 | 2.7% | 47.9 |
| Last 90 days | 10 | 177 | 5.6% | 42.9 |

| Page (28 days) | Clicks | Impr. | Avg. pos. |
|---|---|---|---|
| /guide/why-are-clouds-white | 0 | 48 | 44.0 |
| / | 4 | 41 | 18.3 |
| /guide/why-is-the-sky-blue | 0 | 33 | 86.2 |
| /guide/how-do-double-rainbows-form | 0 | 12 | 57.0 |
| /guide/why-does-the-moon-change-shape | 0 | 10 | 63.6 |

Index coverage at baseline: 8 of 95 live sitemap URLs indexed, `/privacy`
discovered but not indexed, 86 unknown to Google. GA4 organic sessions, last 28
days: 9.

## 4. What to measure each Monday in January

Record in issue #16, same table each week, so changes are comparable.

| Metric | Where | Baseline | Gate |
|---|---|---|---|
| Sitemap URLs submitted / discovered | GSC → Sitemaps | 10 / 10 (20 Dec read) | 204 submitted in week 1 |
| Indexed guides | GSC → Pages (filter sitemap) | 5 guides | ≥ 100 of 200 by mid-January |
| "Crawled – currently not indexed" | GSC → Pages | n/a | Rising count = thin-content signal; pause new batches |
| Impressions, 7 days | GSC → Performance | 111 | Trend only |
| Clicks, 7 days | GSC → Performance | 0 | Trend only |
| Queries at positions 5–20 | GSC → Performance → Queries | 3 single-impression queries | Candidates for title/answer edits |
| Refreshed guides' impressions and position | GSC → Pages | see table above | Compare 28-day windows from deploy date |
| Organic sessions, 28 days | GA4 → Acquisition | 9 | Trend only |
| Pages per organic session | GA4 → Engagement | not yet recorded | Read once consent gating ships |

Rules:

- Compare 28-day windows, not days; one impression moves average position a lot
  at this traffic level.
- Watch the 10 query pairs fixed in this PR. If two guides still swap for the
  same query, merge them rather than add more text.
- If fewer than half the 200 guides are indexed by mid-January, spend the time on
  depth and second sources for existing guides instead of new batches.
