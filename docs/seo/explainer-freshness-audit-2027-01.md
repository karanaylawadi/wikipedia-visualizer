# Live explainer freshness and source audit (1 January 2027)

This audit covers the 13 explainers listed in `APPROVED_EXPLAINER_SLUGS` on main at `4714929`. For each one I re-fetched the primary pages on 1 January 2027 and checked for later developments. It changes content only; no guide files are touched.

## Fixes in this branch
- **14 Artemis Accords:** the Kazakhstan release carried `published: 2026-12-13`, but the page shows no publication date. 13 December is the signing date given in its text. Set to `null` with a note, so no timestamp is inferred.
- **09 November above 2°C:** two forecasts were worded as if still current. They are now attributed to Copernicus's December bulletin: El Niño expected to peak in December or January, and 2026 virtually certain to finish above 1.5°C.
- **17 Starliner-1:** `whyNow` said "three weeks away", which goes stale every day. It now states the dated NASA target.
- **06 BepiColombo:** `whyNow` said the log was "last updated on 23 December"; the log's latest entry is dated 18 December (sunshield still attached). Reworded to that dated entry.
- `updated` is set to 2027-01-01 on those four files only.

## Per-article result
| # | Slug | Sources re-checked | Freshness (as of 1 Jan 2027) | Result |
|---|---|---|---|---|
| 02 | how-does-the-space-station-stay-cool | NASA ATCS overview PDF re-fetched, all cited figures quoted (−77 °C, 35 kW per loop, 354 kg pump, Loop A S1 / Loop B P1). The Dec 21–29 blogs were confirmed in the 30 Dec review | No later cooling-loop news found | OK |
| 03 | how-does-the-x-59-quiet-the-sonic-boom | Dec 3 explainer and Dec 16 "50th flight" post, confirmed in the 30 Dec review; not re-fetched today | No later milestone found | OK |
| 04 | why-is-artemis-iii-not-landing-on-the-moon | May 13 plan (updated 19 May): Earth-orbit docking test, spacer, pathfinders, heat shield, Artemis IV landing. Dec 28 rollout post (updated 29 Dec) | NASA's Dec 28 post says tanking comes "in the coming days"; no result found yet | OK; add the result when published |
| 05 | why-does-kilauea-erupt-in-episodes | Episode 59 chronology (29 Dec) | USGS update of 30 Dec: paused, no episode 60, next expected "in the coming weeks" | OK; "shortest so far" still true |
| 06 | how-does-bepicolombo-put-two-spacecraft-around-mercury | ESA log re-fetched: latest entry 18 Dec (MOSIF still attached, spacecraft safe, update "latest by mid-January"); 75 h vs 58 h orbit and 9 Dec separation match | No entry after 18 Dec | Fixed whyNow; recheck mid-January |
| 09 | what-does-a-month-above-2c-mean | Copernicus (9 Dec), NOAA NCEI (8/9 Dec) | Copernicus's December and 2026 annual figures are due in January | Fixed wording; recheck when they publish |
| 11 | how-does-icecube-catch-neutrinos | UDaily (16 Dec) re-fetched: $17.5M NSF design award on 15 Dec, 100 sensors at 4× sensitivity, mobile hot-water drill, 3 arrays, ~5× point-source sensitivity, 12 institutions, >5,000 sensors. Nobel PDF confirmed in the 30 Dec review | Nothing newer found | OK |
| 12 | how-will-skyfall-drop-helicopters-on-mars | Heat-shield post (29 Dec) re-fetched: 3 helicopters, Mars 2030, 2.65 m, >5× Ames' largest, C-PICA, MERINO ~4 weeks and ~$1M, first full centre integration. Wind-tunnel post confirmed in the 30 Dec review | Nothing newer found | OK |
| 13 | why-launch-science-balloons-from-antarctica | NASA Dec 21 launch post | NASA's Dec 29 post: second payload, ADAPT, passed readiness review and awaits weather. No EXCITE end-of-flight report found | OK; add the flight end when reported |
| 14 | what-are-the-artemis-accords | Kazakhstan release re-fetched: no publication date; signing "Sunday, Dec. 13, 2026". Dec 28 summary confirmed in the 30 Dec review | No 80th signatory found | Fixed date |
| 15 | which-mars-mission-has-lasted-longest | Record article (23 Dec) re-fetched: 5,112 sols vs Opportunity's 5,111; selfie on 11 and 17 Dec. Dec 8 article confirmed in the 30 Dec review | Nothing newer found | OK |
| 17 | why-is-starliner-flying-without-crew | NASA Dec 17 post re-fetched (last updated 17 Dec): NET 2:35 p.m. EST 19 Jan on Atlas V from SLC-41, western US landing, part two of the review "in a few weeks", then the agency review. Boeing page (updated 28 Sep) not re-fetched | No change to the launch target found | Fixed wording; recheck after the second review and at launch |
| 19 | what-do-romans-first-images-show | First-images page re-fetched (7 Dec, updated 17 Dec): 7 images, Carina ~9 h and >19,000 sq ly, Galactic Center 28 fields and ~300M stars, Beta Carinae coronagraph test | Nothing newer found | OK |

## Re-check dates
- **By 15 January:** BepiColombo sunshield update; Copernicus December and annual 2026 bulletins.
- **As they happen:** Artemis III tanking test result; Kīlauea episode 60; EXCITE flight end and ADAPT launch.
- **Before 19 January:** Starliner-1 launch status.

Record each update as a dated timeline event with its own source. Change `updated` only when the text changes.
