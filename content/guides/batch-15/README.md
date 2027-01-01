# Batch 15: January search drafts (5)

Five more January topics from `docs/seo/january-2027-opportunity-list.md` (merged in PR #68): touchscreens, the Doomsday Clock, heat pumps, cold waves and lake-effect snow.

Integrated and merged in PR #69 on 1 January 2027: each guide has an entry in `src/field/guides.ts`, a cover in `src/field/guideCovers.ts` (copied from `covers/covers.json`), an updated date and inbound links from related guides. Production deploy is the lead's step.

## Demand evidence

From Karan's Keyword Planner export of 1 January 2027 (December 2025 to November 2026, INR). The file itself does not state a location. Its figures match, term for term, the export that `docs/seo/january-2027-opportunity-list.md` records as having no location filter (all locations), and they differ from the India-only export. So this is treated as all locations, with that caveat. Google's numbers are range buckets, so they are quoted as ranges: 500 = 100–1K, 5,000 = 1K–10K, 50,000 = 10K–100K, 500,000 = 100K–1M. A blank cell means no data. No volume below is an estimate.

| Guide | Target query | Keyword Planner range | Other queries in the export |
|---|---|---|---|
| how-do-touchscreens-work | how do touchscreens work | 1K–10K | how does a touch screen work: 100–1K |
| what-is-the-doomsday-clock | what is the doomsday clock | 10K–100K | doomsday clock 2027: 100–1K (three-month change +900%) |
| how-does-a-heat-pump-work | how does a heat pump work | 10K–100K | heat pump: 100K–1M (high competition, mainly shopping intent, not targeted) |
| what-is-a-cold-wave | what is a cold wave | 100–1K | cold wave: 10K–100K (mixes news and forecast searches) |
| what-is-lake-effect-snow | what is lake effect snow | 1K–10K | lake effect snow: 10K–100K |

India-only ranges for the same terms are in the opportunity list's India column (for example, touchscreens is 10–100 in India).

## Guides

| # | Slug | Sources | Readiness | Visual | Notes |
|---|---|---|---|---|---|
| 1 | how-do-touchscreens-work | MIT Ask an Engineer (Gershenfeld), CERN Courier, BYU Design Review | ready | Labelled cross-section: glass, electrode grid, finger, sensing chip | BYU (a university publication) supports only the resistive-screen fact and the gloves FAQ |
| 2 | what-is-the-doomsday-clock | Bulletin of the Atomic Scientists (2026 press release, timeline, 2027 announcement notice), University of Chicago News | ready | Clock face with the 1947, 1991 and 2026 settings | **Time-sensitive.** The 2027 setting is announced at 10:00 a.m. EST on 26 January 2027. Publish before then and update from the Bulletin's 2027 statement only |
| 3 | how-does-a-heat-pump-work | DOE Energy Saver (heat pump systems; air-source), ENERGY STAR | ready | Refrigerant loop in heating mode | Targets the how-it-works query, not the shopping head term |
| 4 | what-is-a-cold-wave | IMD FAQ, NCDC cold wave advisory, NHRC (23 Oct 2025) | ready | Thermometer with IMD's 15, 10, 4, 2 and 0°C lines | India-specific: the answer opens "In India" and the SEO title says "India's official rules", because the criteria are IMD's. Kept apart from `what-is-wind-chill`, which it links to |
| 5 | what-is-lake-effect-snow | NOAA SciJinks, NWS Duluth, NWS Buffalo (Nov 2014 storm), University at Albany | ready | Cross-section from lake to downwind snow | The 13°C rule is from Albany, because NWS Duluth prints it as 13 F (see provenance) |

## Links

Inbound links (lead integration, b69fa1f): `how-do-led-lights-work` → touchscreens, `how-does-a-nuclear-reactor-work` → Doomsday Clock, `how-do-wind-turbines-work` → heat pump, `what-is-wind-chill` → cold wave and lake-effect snow, `what-is-a-blizzard` → lake-effect snow. Related links render at most 4, and each of these lists holds 4.

Check: `node scripts/check-content-batch.mjs content/guides/batch-15`
