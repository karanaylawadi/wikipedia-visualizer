# Batch 16: five more January search drafts

The last five of the 15 topics in `docs/seo/january-2027-opportunity-list.md`: nor'easters, MRI, noise-cancelling headphones, Wi-Fi and undersea internet cables. This batch edits no guide from batches 14 or 15.

After the lead's decision on PR #70, the five guides are integrated: they are imported in `src/field/guides.ts`, listed in `PUBLISHED_BATCH_SLUGS`, have covers in `src/field/guideCovers.ts` and dates in `content/guides/updated-dates.json`. They go live only when PR #70 is merged and deployed.

## Demand evidence

Two Keyword Planner exports from Karan, both 1 January 2027, both covering December 2025 to November 2026 and priced in INR. Google's numbers are range buckets, so they are quoted as ranges: 50 = 10–100, 500 = 100–1K, 5,000 = 1K–10K, 50,000 = 10K–100K, 500,000 = 100K–1M. No volume below is an estimate.

- **19:29:07 export:** has an explicit "India" segmentation row. Location confirmed as India.
- **19:30:52 export:** has only an "All" row and names no location. Its total (2,272,500) is about 11 times the India file's (197,550), which suggests all locations, but **the location is unconfirmed** until Karan checks the setting. The order below is provisional for that reason.

| Guide | Target query | 19:30:52 (location unconfirmed) | India (19:29:07) | Other queries |
|---|---|---|---|---|
| what-is-a-noreaster | what is a nor easter | 10K–100K | 10–100 | nor easter: 100K–1M (unconfirmed), 100–1K (India); three-month change −90%, so much of the demand follows storm news |
| how-does-mri-work | how does mri work | 10K–100K | 100–1K | how does an mri machine work: 1K–10K (unconfirmed), 100–1K (India) |
| how-do-noise-cancelling-headphones-work | how do noise cancelling headphones work | 10K–100K | 100–1K | noise cancelling headphones: 100K–1M, high competition, shopping intent, not targeted |
| how-does-wifi-work | how does wifi work | 10K–100K | 100–1K | — |
| how-do-undersea-internet-cables-work | undersea internet cables | 10K–100K | 1K–10K | how do undersea cables work: 100–1K (unconfirmed), 10–100 (India) |

All five target queries sit in the same 10K–100K bucket in the 19:30:52 file, so that file cannot rank them against each other. In the India file, undersea cables is highest (1K–10K) and the nor'easter query lowest (10–100), as expected for a US storm term.

## Overlap check

Checked against all 235 guides on `main` (including batch 15) by slug, topic and content.

- Nor'easter is kept apart from `what-is-a-bomb-cyclone` (pressure-fall test) and `what-is-a-blizzard` (wind and visibility test). This guide answers the name and the geography: why the wind on the coast blows from the northeast. It links to both, and to `what-is-lake-effect-snow`.
- MRI: `what-is-superconductivity` mentions MRI magnets in one sentence. This guide explains the scan itself and links there.
- No existing guide covers noise cancelling, Wi-Fi or undersea cables. `how-does-gps-work` shares only radio basics with Wi-Fi.

## Guides

| # | Slug | Sources | Readiness | Visual | Notes |
|---|---|---|---|---|---|
| 1 | what-is-a-noreaster | NWS Nor'easters, NOAA NESIS release (Jan 2016), NWS Louisville pressure basics | ready | Map-style diagram: coast, Gulf Stream, low with counterclockwise flow, northeast wind, storm track | The wind-direction geometry is derived from two NWS statements (see provenance) |
| 2 | how-does-mri-work | NIST (May 2025), National MagLab, FDA benefits and risks | ready | Three rings (magnet, gradient coils, RF coil) around a patient | Educational explanation of how the scanner works, not clinical advice. The one safety FAQ is quoted from the FDA. NIBIB pages block automated fetching, so NIST and MagLab are the explainers |
| 3 | how-do-noise-cancelling-headphones-work | University of Michigan EECS Technology Brief 22, Royal Academy of Engineering (Ingenia) | ready | Ear cup cross-section with two microphones, plus noise + flipped wave = flat line | Both sources are independent of headphone makers, which `next-20-topics.md` required. No history claims, as none could be checked on a primary source |
| 4 | how-does-wifi-work | The Conversation (USC electrical engineering professor), FCC Chairman's letters (Apr 2020), Federal Register 85 FR 31390 | ready | House cut-away: router, radio arcs, wall, cable to provider | Targets the how-it-works query, not the network-finding head term |
| 5 | how-do-undersea-internet-cables-work | ITU (Apr 2026), ICPC/UNEP-WCMC report (2009), NOAA Submarine cables | ready | Cable cross-section: fibres, strength wires, copper, polyethylene | 2025 repair count is from the ITU, citing the ICPC |

## Links

Internal links point only to guides already on `main`. Wi-Fi links to MRI and undersea cables. Each new guide also has an inbound link from an existing guide, placed first in its list so it survives the four-link display cap: `what-is-a-bomb-cyclone` → nor'easter, `what-is-superconductivity` → MRI, `what-are-rogue-waves` → noise cancelling, `how-does-gps-work` → Wi-Fi, `how-much-of-the-ocean-has-been-explored` → undersea cables. Those five guides keep their existing updated dates, because only a link was added.

Check: `node scripts/check-content-batch.mjs content/guides/batch-16`
