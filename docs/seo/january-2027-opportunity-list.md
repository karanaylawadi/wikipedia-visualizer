# January 2027: 15 organic-traffic opportunities

Prepared 1 January 2027 by Team Visualizer.wiki. This list supports the owner's brief to shift from fixing existing guides to winning new search traffic. It includes the cryptography and post-quantum evaluation that was asked for. The first five topics are drafted in `content/guides/batch-14`. Drafts are not imported by the app, so nothing here is routed, indexed or published until a guide is added to `src/field/guides.ts` after review.

## What the demand evidence can and cannot say

| Evidence | What was read | What it supports |
|---|---|---|
| Search Console (property `https://www.visualizer.wiki/`) | Query and page pairs, 1 Oct 2026 to 1 Jan 2027: 75 rows, all on existing pages. 28-day totals to 30 Dec: 8 clicks and 175 impressions. | None of the 15 topics. The site has no impressions outside its current guides, so Search Console cannot rank new topics yet. It does show visual intent: people reached the sky-blue guide with "why is the sky blue diagram" and "why is the sky blue drawing", and the cloud guide with 14 variants of "why are clouds grey" or "white". |
| Keyword Planner (owner's exports of 31 Dec 2026 and 1 Jan 2027; period Dec 2025 to Nov 2026) | Notes in the project library file `seo/new-year-2027/keyword-planner-recommendations.md`. The export covers only zodiac, Chinese New Year, eclipse and full-moon terms. | **The 31 Dec export had none of these terms.** A 1 Jan export adds India-only ranges; see "Keyword Planner results: India only (provisional)" below. An all-locations export is still needed. |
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

The order below was set before any Keyword Planner data. The India ranges and a provisional new order are at the end of this document.

| # | Topic (slug) | Type | Verified volume | Trends evidence | Timing | Closest existing guide (overlap check) | Status |
|---|---|---|---|---|---|---|---|
| 1 | How does encryption work? (`how-does-encryption-work`) | Technology explainer | India only (below) | "encryption" ≈ 41, the highest steady technology term tested | Evergreen | None; `what-is-quantum-computing` only mentions code-breaking | **Drafted** |
| 2 | What is post-quantum cryptography? (`what-is-post-quantum-cryptography`) | Timely technology | India only (below) | ≈ 1; CA trending "cryptography" 100+ on 1 Jan | Timely: NIST IR 8547 final (Oct 2026), HQC final due 2027 | `what-is-quantum-computing` (one fact) | **Drafted** |
| 3 | What is wind chill? (`what-is-wind-chill`) | Recurring winter science | India only (below) | ≈ 4, peaking near 20 in Jan and Feb | January to February, every year | `what-is-the-heat-index` (summer sibling; link) | **Drafted** |
| 4 | What is a drought? (`what-is-a-drought`) | Evergreen earth science | India only (below) | ≈ 20 (set 4); IN trending "दुष्काळ" (drought) 1000+ on 1 Jan | Evergreen | `what-is-el-nino` mentions droughts in one line | **Drafted** |
| 5 | Does Groundhog Day predict the weather? (`does-groundhog-day-predict-the-weather`) | Recurring date, tested against data | India only (below) | Spike to 100 in the week of 2 Feb, about five times the "encryption" average in that set | Publish by 26 Jan for 2 Feb | None | **Drafted** |
| 6 | How do touchscreens work? | Technology explainer | India only (below) | "touchscreen" ≈ 17, close to "encryption" in set 3 (head term, partly shopping intent) | Evergreen | None | Next; needs a non-vendor source |
| 7 | What is the Doomsday Clock? | Timely science and policy | India only (below) | ≈ 2, spiking near 32 in late January | Setting usually announced in late January; confirm the 2027 date on thebulletin.org | None | Next; publish before the 2027 announcement, then add the new setting only from the Bulletin |
| 8 | How does a heat pump work? | Recurring winter technology | India only (below) | ≈ 57, the highest tested (heavy shopping intent) | Winter | None; already #7 on `next-20-topics.md` | Next; source plan energy.gov |
| 9 | What is a cold wave? | Recurring weather (India) | India only (below) | IN trending "शीत लहर" (cold wave) 10K+ on 31 Dec; English term ≈ 1 | December to January | `what-is-the-polar-vortex`, `what-is-a-blizzard` | Next; needs IMD cold-wave criteria |
| 10 | What is lake-effect snow? | Recurring winter science | India only (below) | ≈ 1 worldwide (US seasonal) | November to February | `what-is-a-blizzard` (different cause; link) | Later |
| 11 | What is a nor'easter? | Recurring winter science | India only (below) | US trending "winter storm warnings snow gusts" 20K+ on 31 Dec | Winter storms | `what-is-a-bomb-cyclone`, `what-is-a-blizzard` | Later; needs a distinct angle (held in batch 13) |
| 12 | How does an MRI machine work? | Science and technology explainer | India only (below) | "mri machine" ≈ 1 to 2 | Evergreen | `what-is-superconductivity` (link) | Later |
| 13 | How do noise-cancelling headphones work? | Technology explainer | India only (below) | "noise cancelling" ≈ 33 (mostly product searches) | Evergreen | None | Hold until an independent, non-vendor source is found (as in `next-20-topics.md`) |
| 14 | How does Wi-Fi work? | Technology explainer | India only (below) | Phrase ≈ 0; the head term "wifi" is mostly people looking for a network | Evergreen | `how-does-gps-work` (radio basics only); already #9 on `next-20-topics.md` | Later |
| 15 | How do undersea internet cables work? | Technology and ocean crossover | India only (below) | "undersea cable" ≈ 0 | Evergreen; rises with cable-cut news | Ocean cluster (link) | Later; low signal |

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

## Keyword Planner results: India only (provisional)

Source: Karan's export of the 38 terms above, downloaded 1 January 2027. It covers December 2025 to November 2026, is priced in INR, and the **location is India, not All locations**. Avg. monthly searches are Google's range buckets, so they are recorded as ranges: 50 means 10–100, 500 means 100–1K, 5,000 means 1K–10K and 50,000 means 10K–100K. Treat the ranking change below as provisional until an all-locations export arrives. India says little about US and Canadian winter topics, so this export is not used to drop wind chill, lake-effect snow, nor'easter or Groundhog Day.

| Topic | Terms and India range |
|---|---|
| Encryption | what is encryption 1K–10K; what is cryptography 1K–10K; symmetric vs asymmetric encryption 1K–10K; what is aes encryption 100–1K; how does encryption work 10–100 |
| Post-quantum cryptography | post quantum cryptography 1K–10K; what is post quantum cryptography 100–1K; quantum safe encryption 100–1K; harvest now decrypt later 100–1K |
| Wind chill | wind chill 1K–10K; what is wind chill 100–1K; how is wind chill calculated 10–100 |
| Drought | what is a drought 1K–10K; what causes drought 100–1K; flash drought 10–100 |
| Groundhog Day | groundhog day 2027 10–100; how accurate is punxsutawney phil 10–100; does groundhog day predict the weather: no data |
| Touchscreens | how do touchscreens work 10–100; how does a touch screen work 10–100 |
| Doomsday Clock | what is the doomsday clock 1K–10K; doomsday clock 2027 10–100 |
| Heat pump | heat pump 10K–100K (shopping intent, medium competition); how does a heat pump work 100–1K |
| Cold wave | cold wave 10K–100K; what is a cold wave 100–1K |
| Lake-effect snow | lake effect snow 100–1K; what is lake effect snow 10–100 |
| Nor'easter | nor easter 100–1K; what is a nor easter 10–100 |
| MRI | how does mri work 100–1K; how does an mri machine work 100–1K |
| Noise-cancelling headphones | noise cancelling headphones 10K–100K (shopping intent, high competition); how do noise cancelling headphones work 100–1K |
| Wi-Fi | how does wifi work 100–1K ("how does wi-fi work" was merged into it) |
| Undersea cables | undersea internet cables 1K–10K; how do undersea cables work 10–100 |

The "three month change" and "YoY change" columns jump between 0% and 900% because the terms move between buckets. They are not trends.

### Does encryption-first still hold?

Yes, with one change of target.
- **Same bucket for both heads:** in India, "post quantum cryptography" sits in the same 1K–10K bucket as "what is encryption" and "what is cryptography".
- **The encryption cluster is still larger:** it has three terms at 1K–10K, against one for post-quantum cryptography. Worldwide Trends agrees, at about 41 against about 1.
- **What changes is the target phrase:** "how does encryption work" is only 10–100, while "what is encryption" is 1K–10K. So the encryption draft now targets "what is encryption" and lists "what is cryptography" and "symmetric vs asymmetric encryption" as related queries. Its slug and text stay the same.
- **Advertiser value:** post-quantum terms carry the highest top-of-page bids in this export, about INR 47 to 233 for "post quantum cryptography", against near-zero competition on most other terms. That suggests advertiser interest, not a page RPM. It is a reason to publish the post-quantum guide right after the encryption guide.

### Provisional ranking change (India data only)

Superseded by "Final ranking: all locations, with India alongside" below.

| New # | Topic | Was | Why |
|---|---|---|---|
| 1 | Encryption (now targeting "what is encryption") | 1 | Three terms at 1K–10K |
| 2 | Post-quantum cryptography | 2 | Head term at 1K–10K, highest bids |
| 3 | Wind chill | 3 | "wind chill" 1K–10K even in India; US and Canada demand untested |
| 4 | Drought | 4 | 1K–10K |
| 5 | Groundhog Day | 5 | Kept: US-only date, so India data can't judge it |
| 6 | Cold wave | 9 | Highest informational term in the export (10K–100K); needs IMD criteria |
| 7 | Doomsday Clock | 7 | 1K–10K |
| 8 | Undersea internet cables | 15 | 1K–10K; frame the guide around "undersea internet cables" |
| 9 | Heat pump | 8 | How-it-works term only 100–1K; head term is shopping |
| 10 | MRI | 12 | Two terms at 100–1K |
| 11 | Wi-Fi | 14 | 100–1K |
| 12 | Noise-cancelling headphones | 13 | 100–1K; still held until a non-vendor source is found |
| 13 | Lake-effect snow | 10 | Kept: US seasonal, untested |
| 14 | Nor'easter | 11 | Kept: US seasonal, untested |
| 15 | Touchscreens | 6 | 10–100 on both phrasings |

## Final ranking: all locations, with India alongside

Source: Karan's second export of the same 38 terms, downloaded 1 January 2027. It covers December 2025 to November 2026 and has **no location filter** (all locations), priced in INR. Volumes are Google's range buckets, recorded as ranges. This ranking replaces the provisional India-only order above.

Ranking rule, applied mechanically:
1. Compare each topic's highest bucket.
2. If tied, compare the next-highest bucket, and so on.
3. Shopping head terms are left out of the score. These are "heat pump" and "noise cancelling headphones", both 100K–1M.

The buckets are ten times wide, so topics in the same bucket are effectively tied. Their order within a bucket is not a real difference in demand.

| # | Topic | All locations (ranges) | India (ranges, same terms in the same order) | Status |
|---|---|---|---|---|
| 1 | Nor'easter | nor easter 100K–1M; what is a nor easter 10K–100K | 100–1K; 10–100 | Not drafted; needs an angle distinct from `what-is-a-bomb-cyclone` and `what-is-a-blizzard`. The head term is storm-news driven (three-month change -90%, YoY +900%) |
| 2 | Encryption | what is encryption 10K–100K; what is cryptography 10K–100K; how does encryption work 1K–10K; symmetric vs asymmetric encryption 1K–10K; what is aes encryption 1K–10K | 1K–10K; 1K–10K; 10–100; 1K–10K; 100–1K | Drafted in PR #68 (targets "what is encryption") |
| 3 | Post-quantum cryptography | post quantum cryptography 10K–100K; what is post quantum cryptography 1K–10K; quantum safe encryption 1K–10K; harvest now decrypt later 1K–10K | 1K–10K; 100–1K; 100–1K; 100–1K | Drafted in PR #68 |
| 4 | Wind chill | wind chill 10K–100K; what is wind chill 1K–10K; how is wind chill calculated 1K–10K | 1K–10K; 100–1K; 10–100 | Drafted in PR #68 |
| 5 | Drought | what is a drought 10K–100K; what causes drought 1K–10K; flash drought 100–1K | 1K–10K; 100–1K; 10–100 | Drafted in PR #68 |
| 6 | Lake-effect snow | lake effect snow 10K–100K; what is lake effect snow 1K–10K | 100–1K; 10–100 | Merged in PR #69 (ranges not verified against a location-labelled file) |
| 7 | MRI | how does mri work 10K–100K; how does an mri machine work 1K–10K | 100–1K; 100–1K | Not drafted; link `what-is-superconductivity` |
| 8 | Doomsday Clock | what is the doomsday clock 10K–100K; doomsday clock 2027 100–1K | 1K–10K; 10–100 | Merged in PR #69 (ranges not verified against a location-labelled file) |
| 9 | Cold wave | cold wave 10K–100K; what is a cold wave 100–1K | 10K–100K; 100–1K | Merged in PR #69 (ranges not verified against a location-labelled file) |
| 10 | Undersea internet cables | undersea internet cables 10K–100K; how do undersea cables work 100–1K | 1K–10K; 10–100 | Not drafted |
| 11 | Heat pump | how does a heat pump work 10K–100K; heat pump 100K–1M (shopping, not scored) | 100–1K; 10K–100K | Merged in PR #69 (ranges not verified against a location-labelled file) |
| 12 | Noise-cancelling headphones | how do noise cancelling headphones work 10K–100K; noise cancelling headphones 100K–1M (shopping, not scored) | 100–1K; 10K–100K | Held until a non-vendor source is found |
| 13 | Wi-Fi | how does wifi work 10K–100K | 100–1K | Not drafted |
| 14 | Groundhog Day | groundhog day 2027 1K–10K; how accurate is punxsutawney phil 1K–10K; does groundhog day predict the weather: no data | 10–100; 10–100; no data | Drafted in PR #68. A 12-month average understates a topic that peaks in one week, so publish by 26 January anyway |
| 15 | Touchscreens | how do touchscreens work 1K–10K; how does a touch screen work 100–1K | 10–100; 10–100 | Merged in PR #69 (ranges not verified against a location-labelled file) |

What the worldwide data changes:
- **Encryption first still holds.** It has two terms at 10K–100K, against one for post-quantum cryptography. The draft's target, "what is encryption", is one of them.
- **Nor'easter moves from 14th to 1st**, on the largest informational term in either export. It should be the next topic drafted after the two January batches.
- **Lake-effect snow** (13th to 6th) and **MRI** (10th to 7th) rise.
- **Touchscreens and Groundhog Day** sit at the bottom, at 1K–10K.
- **Advertiser interest:** post-quantum terms still carry the highest competition index among the informational terms (20 to 34). That is a sign of advertiser interest, not a revenue estimate.
