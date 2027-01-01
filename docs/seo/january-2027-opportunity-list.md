# January 2027: 15 organic-traffic opportunities

Prepared 1 January 2027 by Team Visualizer.wiki. This list supports the owner's brief to shift from fixing existing guides to winning new search traffic. It includes the cryptography and post-quantum evaluation that was asked for. The first five topics are drafted in `content/guides/batch-14`. Drafts are not imported by the app, so nothing here is routed, indexed or published until a guide is added to `src/field/guides.ts` after review.

## What the demand evidence can and cannot say

| Evidence | What was read | What it supports |
|---|---|---|
| Search Console (property `https://www.visualizer.wiki/`) | Query and page pairs, 1 Oct 2026 to 1 Jan 2027: 75 rows, all on existing pages. 28-day totals to 30 Dec: 8 clicks and 175 impressions. | None of the 15 topics. The site has no impressions outside its current guides, so Search Console cannot rank new topics yet. It does show visual intent: people reached the sky-blue guide with "why is the sky blue diagram" and "why is the sky blue drawing", and the cloud guide with 14 variants of "why are clouds grey" or "white". |
| Keyword Planner (owner's export, 31 Dec 2026; period Dec 2025 to Nov 2026) | Notes in the project library file `seo/new-year-2027/keyword-planner-recommendations.md`. The export covers only zodiac, Chinese New Year, eclipse and full-moon terms. | **No verified volume exists for any topic below.** These terms were not in the export. Adding them would need a new Keyword Planner export from the owner's account (free, no API). |
| Google Trends Explore (read 1 Jan 2027 in the owner's Chrome: worldwide, past 12 months, web search) | Three five-term comparisons, each anchored on "encryption" so the sets can be compared. | Relative interest only (0 to 100, scaled to the highest point in each set), not searches. Averages below were read from the chart by eye, so they are approximate. |
| Google Trends "Trending now" (captures of 31 Dec and 1 Jan, in the project library) | Batch 13 README and `seo/trends-queue-2027-01-01/`. | Short-lived spikes, shown as Google's own "N+" search buckets for one country and window. |

No paid tools, APIs or search-volume estimates were used. Where this document says "low" or "high", it means relative Trends interest, not traffic.

## Trends readings (approximate averages, worldwide, past 12 months)

- **Set 1:** encryption ≈ 41, quantum computing ≈ 35, cryptography ≈ 10, post-quantum cryptography ≈ 1 (near zero all year, with a small bump in late December).
- **Set 2:** heat pump ≈ 57, encryption ≈ 41, wind chill ≈ 4 (peaks near 20 in January and February), doomsday clock ≈ 2 (one spike near 32 in late January), lake effect snow ≈ 1.
- **Set 3:** encryption ≈ 20, touchscreen ≈ 17, groundhog day ≈ 3 (one spike to 100 in the week of 2 February, the highest point in the set), mri machine ≈ 1 to 2, how does wifi work ≈ 0.
- **Set 4:** noise cancelling ≈ 33, encryption ≈ 30, drought ≈ 20, cold wave ≈ 1, undersea cable ≈ 0.

## Cryptography and post-quantum cryptography: evaluation

- **Demand:** "encryption" draws about four times the interest of "cryptography", and about 40 times that of "post-quantum cryptography". The only post-quantum signal is a Canadian "cryptography" trend (100+) on 1 January, linked to an NSA post-quantum statement.
- **Timeliness is real and citable from primary sources:**
  - NIST published its final transition plan, IR 8547, on 27 October 2026. It deprecates quantum-vulnerable public-key algorithms after 2030 and disallows them after 2035.
  - NIST expects the final HQC standard in 2027.
- **Not verified:** secondary sources describe a CNSA 2.0 procurement deadline of 1 January 2027 for US national security systems. NSA's own pages could not be fetched, so that date is left out of the drafts until someone reads it on nsa.gov.
- **Overlap:**
  - `what-is-quantum-computing` already has one fact on NIST's August 2024 standards, and one on Shor's algorithm.
  - No guide explains encryption itself.
  - A separate "what is cryptography" page would compete with an encryption page, so it is not recommended.
- **Decision:** build `how-does-encryption-work` as the parent, aimed at the larger search. Build `what-is-post-quantum-cryptography` as a linked child that carries the 2024 to 2035 timeline. Link both from the quantum computing guide when they publish.

## The 15 topics

The order is priority for January. "Verified volume" is empty for every row on purpose: none of these terms is in the Keyword Planner export.

| # | Topic (slug) | Type | Verified volume | Trends evidence | Timing | Closest existing guide (overlap check) | Status |
|---|---|---|---|---|---|---|---|
| 1 | How does encryption work? (`how-does-encryption-work`) | Technology explainer | None | "encryption" ≈ 41, the highest steady technology term tested | Evergreen | None; `what-is-quantum-computing` only mentions code-breaking | **Drafted** |
| 2 | What is post-quantum cryptography? (`what-is-post-quantum-cryptography`) | Timely technology | None | ≈ 1; CA trending "cryptography" 100+ on 1 Jan | Timely: NIST IR 8547 final (Oct 2026), HQC final due 2027 | `what-is-quantum-computing` (one fact) | **Drafted** |
| 3 | What is wind chill? (`what-is-wind-chill`) | Recurring winter science | None | ≈ 4, peaking near 20 in Jan and Feb | January to February, every year | `what-is-the-heat-index` (summer sibling; link) | **Drafted** |
| 4 | What is a drought? (`what-is-a-drought`) | Evergreen earth science | None | ≈ 20 (set 4); IN trending "दुष्काळ" (drought) 1000+ on 1 Jan | Evergreen | `what-is-el-nino` mentions droughts in one line | **Drafted** |
| 5 | Does Groundhog Day predict the weather? (`does-groundhog-day-predict-the-weather`) | Recurring date, tested against data | None | Spike to 100 in the week of 2 Feb, about five times the "encryption" average in that set | Publish by 26 Jan for 2 Feb | None | **Drafted** |
| 6 | How do touchscreens work? | Technology explainer | None | "touchscreen" ≈ 17, close to "encryption" in set 3 (head term, partly shopping intent) | Evergreen | None | Next; needs a non-vendor source |
| 7 | What is the Doomsday Clock? | Timely science and policy | None | ≈ 2, spiking near 32 in late January | Setting usually announced in late January; confirm the 2027 date on thebulletin.org | None | Next; publish before the 2027 announcement, then add the new setting only from the Bulletin |
| 8 | How does a heat pump work? | Recurring winter technology | None | ≈ 57, the highest tested (heavy shopping intent) | Winter | None; already #7 on `next-20-topics.md` | Next; source plan energy.gov |
| 9 | What is a cold wave? | Recurring weather (India) | None | IN trending "शीत लहर" (cold wave) 10K+ on 31 Dec; English term ≈ 1 | December to January | `what-is-the-polar-vortex`, `what-is-a-blizzard` | Next; needs IMD cold-wave criteria |
| 10 | What is lake-effect snow? | Recurring winter science | None | ≈ 1 worldwide (US seasonal) | November to February | `what-is-a-blizzard` (different cause; link) | Later |
| 11 | What is a nor'easter? | Recurring winter science | None | US trending "winter storm warnings snow gusts" 20K+ on 31 Dec | Winter storms | `what-is-a-bomb-cyclone`, `what-is-a-blizzard` | Later; needs a distinct angle (held in batch 13) |
| 12 | How does an MRI machine work? | Science and technology explainer | None | "mri machine" ≈ 1 to 2 | Evergreen | `what-is-superconductivity` (link) | Later |
| 13 | How do noise-cancelling headphones work? | Technology explainer | None | "noise cancelling" ≈ 33 (mostly product searches) | Evergreen | None | Hold until an independent, non-vendor source is found (as in `next-20-topics.md`) |
| 14 | How does Wi-Fi work? | Technology explainer | None | Phrase ≈ 0; the head term "wifi" is mostly people looking for a network | Evergreen | `how-does-gps-work` (radio basics only); already #9 on `next-20-topics.md` | Later |
| 15 | How do undersea internet cables work? | Technology and ocean crossover | None | "undersea cable" ≈ 0 | Evergreen; rises with cable-cut news | Ocean cluster (link) | Later; low signal |

## The five drafts

| Slug | Sources (all fetched and checked line by line on 1 Jan 2027) | Visual | Readiness |
|---|---|---|---|
| `how-does-encryption-work` | NIST CSRC glossary (two entries), FIPS 197, NIST IR 8547 (final) | Labelled diagram: one shared key versus a public and private pair | ready |
| `what-is-post-quantum-cryptography` | NIST release of 13 Aug 2024, NIST HQC release of 11 Mar 2025, NIST IR 8547 (final) | Timeline, 2016 to after 2035 | ready |
| `what-is-wind-chill` | NWS "Understanding Wind Chill", NWS Amarillo "Wind Chill", Environment and Climate Change Canada "Wind chill and the Wind Chill Index" | Bar chart worked out from the NWS formula (shown in provenance) | ready |
| `what-is-a-drought` | Drought.gov basics, US Drought Monitor classification, Drought.gov flash drought | Labelled landscape of the drought types | ready |
| `does-groundhog-day-predict-the-weather` | NOAA "Grading the groundhogs" (2026 update), NCEI Groundhog Day article (updated 30 Jan 2026), Stormfax Groundhog Day History | Bar chart of NOAA's accuracy figures, with a coin toss for scale | ready |

All five pass `node scripts/check-content-batch.mjs content/guides/batch-14`. Each stays within the 250-word cap that `tests/field.test.mjs` enforces on published guides. None has a cover yet. Covers and the `src/field/guides.ts` entries are added only when the lead approves a guide for publication.

## Indexing gate

On 1 January, URL Inspection of all 243 sitemap URLs found 82 indexed, 71 of them among 225 guide URLs (32%), up from 8 on 30 December. The roadmap's 18 January gate needs at least 25% of live guides indexed, and that level is already reached. New guides should still ship in small batches, so that indexing keeps pace.

## Keyword Planner list (paste-ready)

These are 38 terms, covering two or three per topic in the order of the table above. Paste them into Keyword Planner under "Get search volume and forecasts". It is free and needs no API. Keep the location as "All locations" so the ranges match the earlier export.

```text
how does encryption work
what is encryption
symmetric vs asymmetric encryption
what is aes encryption
what is cryptography
what is post-quantum cryptography
post-quantum cryptography
quantum-safe encryption
harvest now decrypt later
what is wind chill
wind chill
how is wind chill calculated
what is a drought
what causes drought
flash drought
does groundhog day predict the weather
how accurate is punxsutawney phil
groundhog day 2027
how do touchscreens work
how does a touch screen work
what is the doomsday clock
doomsday clock 2027
how does a heat pump work
heat pump
what is a cold wave
cold wave
what is lake effect snow
lake effect snow
what is a nor'easter
nor'easter
how does an mri machine work
how does mri work
how do noise cancelling headphones work
noise cancelling headphones
how does wifi work
how does wi-fi work
how do undersea cables work
undersea internet cables
```
