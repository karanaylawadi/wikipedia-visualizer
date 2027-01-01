# January 2027 organic traffic execution roadmap

Prepared 29 Dec 2026 for issue #36 (lead comment 8188950182) and the #16 growth
roadmap. It builds on three documents that already exist and does not repeat them:

- `docs/seo/january-2027-indexing-and-baseline.md` (PR #39): post-cutover indexing checklist.
- `docs/seo/january-2027-target-dashboard.md` (PR #41): weekly tracker and the AED 10,000 arithmetic.
- `docs/seo/next-20-topics.md` (PR #41): the next 20 topics with competing guides and source plans.

Rules: no search volumes, RPMs or growth rates are assumed. Every number below
comes from Search Console, GA4 or the repository, and is labelled when it is a proxy.
Revenue figures are arithmetic, not forecasts.

## 1. Measured baseline (pulled 29 Dec 2026, read-only service account)

### Search Console, `https://www.visualizer.wiki/` property, data through 27 Dec

| Window | Clicks | Impressions | CTR | Avg. position |
|---|---|---|---|---|
| 7 days (20–27 Dec) | 0 | 111 | 0% | 60.0 |
| 28 days | 4 | 147 | 2.7% | 47.9 |
| Prior 28 days | 4 | 16 | 25% | 10.8 |
| 90 days | 10 | 177 | 5.6% | 42.9 |

- Impressions started rising on 21 Dec (10, 24, 6, 10, 22, 11, 28 a day), right
  after Google indexed the first guides. All 4 clicks in 28 days went to the home page.
- Only 5 guide pages have impressions: clouds-white (48, pos. 44), sky-blue (33, pos. 86),
  double-rainbows (12, pos. 57), moon-change-shape (10, pos. 64) and, as of the
  27 Dec crawl, nothing yet for seasons.
- Market mix of the 147 impressions: United States 68 (46%), United Kingdom 29 (20%),
  EEA + UK + Switzerland together 53 (36%), Gulf states 4, India 1.
- Device: 128 desktop, 19 mobile impressions.
- Sitemap: last downloaded **20 Dec, with 10 URLs**. Production now lists 95.

### URL Inspection of the 14 refreshed guides and 10 priority URLs (19 unique URLs, all live)

| State | Count | URLs |
|---|---|---|
| Indexed | 5 | why-are-clouds-white, why-does-the-moon-change-shape, how-do-double-rainbows-form, why-is-the-sky-blue, what-causes-the-seasons |
| Discovered, not indexed | 1 | spring-tides-vs-neap-tides |
| Unknown to Google | 13 | every other URL in the list |

### GA4 (property 544258394)

| Channel, 28 days | Sessions | Page views |
|---|---|---|
| Direct | 94 | 198 |
| Referral | 23 | 39 |
| Organic Search | 9 | 11 |
| AI Assistant | 5 | 13 |

- 90 days organic: 16 sessions, 22 page views, so **1.4 pages per organic session** (tiny sample).
- Top GA4 countries are India (71 sessions) and the UAE (21), almost all Direct. That is
  most likely team and owner traffic, so GA4 country data does not describe search
  visitors yet. Search Console's market mix is the better guide.
- AI Assistant is already a channel (5 sessions, 13 page views). It is worth tracking separately.
- **Measurement gap:** the Cloudflare release candidate builds with
  `NEXT_PUBLIC_GA4_ENABLED=false`. If cutover ships before #40's GA4 checks are done,
  GA4 organic data stops. Search Console keeps working. Record the gap dates in the dashboard.

## 2. What blocks traffic today

1. **Google has not read the current sitemap.** It knows 10 URLs; production lists 95
   and the release lists 204. Nothing else matters until this changes.
2. **Depth.** In the 191 JSON guides, answer plus body has a median of 113 words
   (range 74–196). 109 guides cite one source, and 182 have exactly two FAQs. That
   pattern is the main scaled-content risk and the most likely reason pages sit in
   "Discovered / Crawled, currently not indexed".
3. **Weak internal links to some refreshed guides.** Counting only the related-link
   lists of the 191 JSON guides at the PR #41 head (legacy guides add a few more),
   five refreshed guides have fewer than 3: why-is-the-ocean-blue 1,
   how-do-double-rainbows-form 2, why-not-a-solar-eclipse-every-month 2,
   solar-vs-lunar-eclipses 2 and how-does-gps-work 2. Of the priority URLs,
   umbra-vs-penumbra has 1.

## 3. Week-by-week plan

Gate numbers are targets to check, not forecasts. "Owner" means Karan, in the
Search Console or AdSense UI; the service account is read-only.

| Week (Mon, Dubai) | Work | Who | Measurable output |
|---|---|---|---|
| **Now, before cutover** | Resubmit `sitemap.xml` on the current production site. It already lists 95 URLs, and the URLs do not change at cutover. Request indexing for the 13 "unknown" URLs in section 1, highest advertiser fit first: how-do-solar-panels-work, how-does-gps-work, how-do-hurricanes-form, what-causes-the-northern-lights, why-is-the-ocean-salty, what-causes-tides, solstice-vs-equinox, then the rest. | Owner | Sitemap "last read" after 29 Dec; discovered ≥ 95 |
| **4 Jan** | After the lead approves cutover: run the #39 checklist, resubmit the sitemap (204 URLs). Merge order stays #38 → #39 → #41. Record the first dashboard row. | Lead, owner | Discovered = 204; dashboard row filled |
| **4 Jan** | Internal links: give every one of the 14 refreshed guides at least 3 contextual inbound links from same-cluster guides. Start with the 5 listed in section 2, then umbra-vs-penumbra. Edit links only, no new text. | Content thread | 0 refreshed guides under 3 inbound links |
| **11 Jan** | Second-source pass on the 109 single-source guides, starting with the 20 nearest to the next-20 topics (they will link to each other). Add a second independent publisher and a third FAQ only where the source supports it. No date bumps for link-only edits. | Content thread | Single-source guides 109 → ≤ 89 |
| **11 Jan** | Snippet and AI-answer pass on the 14 refreshed guides (checklist in section 4). | Content thread | 14 of 14 pass the checklist |
| **18 Jan — gate** | Read Search Console Pages. If ≥ 100 of 200 guides are indexed and "Crawled, not indexed" is not rising, start next-20 topics 1–4 (the PR #18 drafts). If not, spend the rest of January on depth and second sources only. | Lead decides | Gate result posted on #16 |
| **18 Jan** | Title and answer edits for any query at positions 5–20 with ≥ 5 impressions in 28 days. At 29 Dec no query qualifies; most sit at 1–3 impressions. | Content thread | List posted, or "none qualify" |
| **25 Jan** | If the gate passed: topics 5–12 from the next-20 list (eclipse 2027, home tech, energy, humidity), at most 8 guides, each ≥ 2 independent sources. Otherwise continue depth work. AdSense readiness re-check (section 6). | Content thread, lead | ≤ 8 new guides, 0 query collisions |
| **1 Feb** | Month review on #16: dashboard, indexed ratio, refreshed-guide 28-day positions, decision on the February batch. | Claude (SEO thread) | Review comment on #16 |

The ceiling for January is 12 new guides, and only if the gate passes. Depth on
the existing 200 is worth more than volume until Google indexes them.

## 4. Featured snippets and AI search checklist (per guide)

Google's Search Central guide on AI features says there are no extra requirements
for AI Overviews or AI Mode: a page must be indexed and eligible for a snippet. So this list is about clear,
citable answers, not new schema.

- The first paragraph under the H1 answers the primary query directly, in 40–60 words,
  using the query's own nouns. The JSON guides' answers are already 34–49 words.
- One sentence defines the subject in plain words ("A spring tide is…").
- The diagram has a caption that states its point, so the image is understandable on its own.
- Every number, date and named claim is supported by a cited source on the page,
  preferably a primary publisher (NASA, NOAA, USGS, OpenStax, Met Office, energy.gov).
- FAQs are visible text that answer real follow-up questions. Do not add `FAQPage`
  schema for rich results: Google shows those only for government and health sites.
- Keep one primary query per guide. The PR #39 collision fixes stay in force; any new
  guide is checked against all 200 before writing.
- Template work, already logged as findings: `og:image`, `datePublished` and
  `dateModified` (true dates only), and sitemap `lastmod`. Each is one shared change and
  should wait until after cutover.

## 5. Next 20 topics

Use the list in `docs/seo/next-20-topics.md` (PR #41) unchanged. Each topic carries
the autocomplete query, intent, advertiser fit, the competing guide and a source plan.
Execution order follows the gate in section 3:

- Topics 1–4 (PR #18 drafts): first, after the 18 Jan gate. Clear their open `[check]` items first.
- Topic 5 (total solar eclipse, 2 August 2027): NASA's eclipse site lists maximum
  totality of 6 min 23 s near Luxor. A dated event page has an obvious window, so it
  should go up by late January if the gate passes.
- Topics 6–12 (air conditioning, heat pumps, electric cars, Wi-Fi, 5G, refrigerators,
  humidity): highest advertiser fit, written only with independent sources (energy.gov,
  FCC, NIST, NOAA).
- Topics 13–20: February unless January indexing is well ahead of the gate.

## 6. AdSense monetization strategy

Ads stay off. This is a plan for when the lead approves them, not an activation.

### Prerequisites, in order

1. **Commercial hosting.** Vercel Hobby is non-commercial. Ads wait until production
   runs on the Cloudflare release, or on a paid plan the owner approves.
2. **Certified consent banner.** Google requires a Google-certified CMP using the IAB
   TCF for ads served in the EEA, UK and Switzerland. That is 36% of current
   impressions, so this is not optional. The free Privacy & messaging tool in AdSense
   is a certified option. It must work with #40's consent gate rather than duplicate it.
3. **Privacy page.** `/privacy` must disclose Google ads, cookies and partners before any ad tag loads.
4. **Content depth.** Apply only after the January depth work (single-source count
   falling, indexed ratio ≥ 50%). Thin, templated pages are the usual "low value
   content" rejection. ads.txt (`pub-4829369000566167`) is already authorized.

### Placement rules once approved

- Never above the direct answer or inside the diagram. Readers come for those two things.
- At most two manual units per guide: one after the body and before the FAQ, and one
  before the sources. Turn on Auto ads only after comparing it with this baseline for 28 days.
- Reserve each slot's height in CSS so ads do not shift the layout.
- No ads on `/privacy`, `/about`, error pages or `/results`.

### Advertiser relevance (qualitative, not measured CPC)

Rank the clusters home tech and energy, then travel and Gulf weather, then cars,
then space and earth science. The next-20 list already follows this order. Space and
weather draw the current impressions, so they build traffic while the higher-value
clusters are written.

## 7. Traffic needed at different page RPMs (illustrative)

AED 10,000 ≈ USD 2,723 at the 3.6725 peg. Monthly visits needed =
2,723,000 ÷ (page RPM × pages per visit). The RPM values are examples to read from,
not expectations. The site has no AdSense data, so **no RPM by market can be
supported yet**.

| Page RPM (USD) | 1.4 pages/visit (measured organic, 90 days) | 2.0 pages/visit (target after linking work) |
|---|---|---|
| 2 | 972,500 | 680,750 |
| 5 | 389,000 | 272,300 |
| 10 | 194,500 | 136,150 |
| 15 | 129,667 | 90,767 |
| 20 | 97,250 | 68,075 |
| 27.23 | 71,429 | 50,000 |

What the market data does support: 46% of impressions come from the US and 36% from
the EEA, UK and Switzerland. AdSense's country report will show the real RPM split.
Once it has 28 days of data, replace the example rows with measured RPM by country.

Current scale for context: 9 organic sessions in the last 28 days. 100,000 a month
is a long-run target, not a January outcome. The January targets are indexing,
depth and links, because traffic cannot grow without them.

## 8. January scorecard (copy to #16 on 1 Feb)

| Measure | Baseline 29 Dec | January target |
|---|---|---|
| Sitemap URLs Google has read | 10 | 204 |
| Guides indexed | 5 of 19 inspected; 8 site-wide (26 Dec) | ≥ 100 of 200 by 18 Jan |
| Refreshed guides with ≥ 3 inbound links (JSON lists) | 9 of 14 | 14 of 14 |
| Single-source guides (JSON) | 109 | ≤ 89 |
| Refreshed guides passing the section 4 checklist | not checked | 14 of 14 |
| Query collisions | 0 after #39 | 0 |
| New guides | 0 | 0–12, only if the gate passes |
| GSC impressions, 28 days | 147 | Trend only, no target |
| GA4 organic sessions, 28 days | 9 | Trend only; blank during any GA4 gap |
| AdSense | Getting ready, ads off | Prerequisites 1–3 done; ads still off |
