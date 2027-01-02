# Search Console baseline (pulled 26 Dec 2026)

Property: `https://www.visualizer.wiki/` (URL prefix), read with the Restricted service-account user Karan added on 26 Dec. The `sc-domain:visualizer.wiki` and `https://visualizer.wiki/` properties still return 403, which is expected because the account was added to the www property only. Data uses `dataState: all`, so the last 2–3 days are provisional.

Windows: last 28 days = 26 Nov – 23 Dec 2026; prior 28 days = 29 Oct – 25 Nov; last 90 days = 25 Sep – 23 Dec.

## Totals

| Window | Clicks | Impressions | CTR | Avg. position |
| --- | --- | --- | --- | --- |
| Last 28 days | 4 | 80 | 5.0% | 37.9 |
| Prior 28 days | 4 | 12 | 33.3% | 4.3 |
| Last 90 days | 10 | 107 | 9.3% | 32.4 |

Impressions went up about 6.7× against the prior period, but the average position fell from 4.3 to 37.9. That drop is good news: in the prior period the site appeared almost only for its own name. Now guides are starting to show up for real questions, low down the results.

Daily impressions were 0–6 until 21 Dec, then 10, 24 and 6 on 21–23 Dec. That matches the sitemap resubmission and priority crawl noted on #7 on 20 Dec.

## Landing pages (last 28 days; last 90 days were the same apart from the home page)

| Page | Clicks | Impressions | CTR | Avg. position |
| --- | --- | --- | --- | --- |
| `/` | 4 (90 d: 10) | 41 (90 d: 66) | 9.8% | 16.1 |
| `/guide/why-are-clouds-white` | 0 | 17 | 0% | 45.4 |
| `/guide/why-is-the-sky-blue` | 0 | 13 | 0% | 86.8 |
| `/guide/how-do-double-rainbows-form` | 0 | 6 | 0% | 64.2 |
| `/featured` | 0 | 3 (90 d: 6) | 0% | 5.7 |
| `/about` | 0 | 1 | 0% | 7 |
| `/guide/why-does-the-moon-change-shape` | 0 | 1 | 0% | 67 |

Every click so far went to the home page. Google hides the queries behind most home-page impressions because each was searched too rarely to show (anonymised queries).

## Queries (last 90 days, 28 visible)

| Page | Queries with impressions | Best position | Reading |
| --- | --- | --- | --- |
| why-are-clouds-white | 13 variants: "why are clouds white" (3 impressions, pos 33.7), "why clouds are white" (40), "why clouds are grey" (41), "why is the clouds white" (43), "why are clouds grey" (45), "why clouds white" (45), "why is clouds white" (44), "why are the clouds white" (51), "why are some clouds grey" (59), "what makes clouds gray" (61), "why are clouds different colors" (63), "what is the color of the clouds" (69) | 33.7 | **Strongest guide.** Ranks on page 4–5 for white *and* grey variants. |
| how-do-double-rainbows-form | 5 variants: "how is a double rainbow formed" (52), "what causes a double rainbow" (77), "what causes double rainbows" (80), "how does a double rainbow form" (84), "how do double rainbows form" (87) | 52 | Visible, but deep. |
| why-is-the-sky-blue | 6 variants: "why is the sky blue" (4 impressions, pos 97.8), "what makes sky blue" (90.5), "why do we see the sky blue" (94), "what makes the sky blue" (95), "why does the sky is blue" (100), "why why is the sky blue" (85) | 85 | Head term, positions 85–100. Hard to move. |
| why-does-the-moon-change-shape | "why does the moon change sizes" (67) | 67 | One impression. The query is really about apparent size, which [draft 3](drafts/03-why-does-the-moon-look-bigger-on-the-horizon.md) answers better. |
| `/` | "visualizer" (75), "visualiser" (79), "vizer wiki" (82), "the visualizer net" (64) | 64 | Brand and lookalike-brand queries. Low intent. |

No query sits at positions 5–20 yet, so there are **no quick title or CTR fixes to make**. The work for now is getting guides indexed and making them deep enough to climb.

## Index status (URL Inspection API, 26 Dec)

| URL | Status | Last crawl |
| --- | --- | --- |
| `/` | Indexed | 20 Dec |
| `/featured` | Indexed | 17 Dec |
| `/about` | Indexed | 20 Dec |
| `/guide/why-is-the-sky-blue` | Indexed | 20 Dec |
| `/guide/why-does-the-moon-change-shape` | Indexed | 20 Dec |
| `/guide/how-do-double-rainbows-form` | Indexed | 21 Dec |
| `/guide/why-are-clouds-white` | Indexed | 20 Dec |
| `/guide/what-causes-the-seasons` | **Discovered, not indexed** | never |
| `/guide/spring-tides-vs-neap-tides` | **Unknown to Google** | never |
| `/guide/why-not-a-solar-eclipse-every-month` | **Unknown to Google** | never |
| `/guide/solar-vs-lunar-eclipses` | **Unknown to Google** | never |
| `/privacy` | **Unknown to Google** | never |

So 4 of 8 guides are not in Google's index. The sitemap report shows Google last downloaded `sitemap.xml` on 20 Dec, when it held 10 URLs. The sitemap now lists 12 URLs, so two were added after that download, including the V26 eclipse guide. Every inspected URL's own canonical matches Google's choice (for the home page Google uses the same URL with a trailing slash, which is harmless).

## Country and device (last 28 days)

United Kingdom gave 26 of 80 impressions (avg. position 57.5), then Brazil, Denmark, Belgium, Saudi Arabia and Canada with 2–3 each. Clicks came from Belgium, Saudi Arabia, Colombia and Russia (1 each). Desktop: 63 impressions, 4 clicks; mobile: 17 impressions, 0 clicks, avg. position 17.4.

Note that GA4's top country (India) does not appear in Search Console at all, which supports the view in [01](01-measurement-baseline.md) that GA4 traffic is mostly the owner's own visits.

## What changes in the plan

1. **Indexing comes first (owner, this week).** Resubmit `sitemap.xml` and use URL Inspection → Request indexing on the four unindexed guides and `/privacy`. A Restricted user cannot do either, so Karan has to.
2. **Refresh clouds-white first.** It is the only guide on page 4–5 and it already earns impressions for grey-cloud variants. The keyword list now has row 9 ("why do clouds turn grey") as the first refresh, with an FAQ covering "why are some clouds grey", "what makes clouds gray" and "why are clouds different colors".
3. **Double rainbows next.** Add a short FAQ for "what causes a double rainbow" and "how is a double rainbow formed" (rows 7–8).
4. **Stop chasing the sky-blue head term.** Positions 85–100 against NASA and NOAA. Keep the page, but put refresh effort into the misconception variants (rows 3–4) and into draft 1 (ocean blue), which links to it.
5. **Draft 3 moves up.** "why does the moon change sizes" is landing on the phases guide. The Moon illusion draft is the right page for it.
6. Recheck in two weeks. Once any guide reaches positions 5–20, the weekly CTR routine in [05](05-editorial-roadmap-90-days.md) starts.
