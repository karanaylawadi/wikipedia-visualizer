# AdSense "low value content" audit and pilot

Prepared 29 December 2026 for the AdSense remediation workstream on issue #36. AdSense status was "Needs attention — Low value content" with ads.txt authorised. Nothing here resubmits the site, turns on ads, or changes Cloudflare, GA4, privacy, DNS or spend settings.

The full per-guide matrix is in [`adsense-content-audit.csv`](./adsense-content-audit.csv), one row per published guide (200 rows).

## What was measured

All 200 published guide records were read from `src/field/guides.ts` on `main` at 2399bfe. That covers 9 legacy entries and 191 batch JSON files. Every number below is computed by a script, not estimated, and no one has done a human editorial review of these pages.

| Signal | How it is measured | Flag |
| --- | --- | --- |
| Explanatory depth | Words in answer + body + Did You Know facts ("core words"). FAQ is excluded because the guide test caps core words at 250. | Thin under 140, short 140–159 |
| Source support | Number of cited sources | One source |
| Redundant FAQ | FAQ answer whose content words overlap the answer + body by 60% or more | Each repeat |
| Redundant fact | Did You Know fact whose content words overlap the body by 60% or more | Any repeat |
| Original visual | Visual kind. Process, comparison and cause-effect visuals are boxes of text rather than a diagram or chart. | Text-box visual |
| Duplicated intent | Pairwise word overlap between guides, plus a manual check of slug against H1 | Listed below |

Each flag adds to a score. Thin adds 2 and short adds 1. One source adds 1. FAQ repeats add 1 each, up to 2. A fact repeat adds 1, and a text-box visual adds 1.

The priority bands are P1 for a score of 6 or more, P2 for 4–5 and P3 for 3. Guides scoring 2 or less are marked retain. Consolidation candidates and intent mismatches are set to P1 by hand.

## Findings

- **The pages are short and repetitive rather than wrong.** The median guide has 152 core words. 180 guides have at least one FAQ that repeats the prose, and 160 have a Did You Know fact that repeats the body. A reviewer sees the same sentence two or three times on one page, which reads as padding.
- **Most guides rest on one source.** 118 of 200 cite a single page. Almost all citations come from NASA, NOAA, USGS or DOE, so the sources are trustworthy, but there is rarely a second angle or a real-world example.
- **Most visuals are text boxes.** 134 guides use a process, comparison or cause-effect visual, which is labelled boxes rather than an explanatory picture. Only 38 use a chart, map, cross-section or labelled diagram.
- **The weakest clusters are templated.** The 23 NOAA Fisheries species pages share one shape ("how big / how many are left"), and 22 of them cite one page each. Their median is 142 core words. Ocean and water (34 guides, median 148) and Physics (15 guides, median 143) follow.
- **The 9 legacy guides are still thin in production.** Their rebuilds exist only in draft PRs #39 and #41, which are not merged. The live pages are the old versions, with a median of 100 core words.
- **No guide needs to be deleted.** Every guide is source-backed and answers a real question. The problem is thin delivery, which these pages can fix by improving rather than being removed.

## Matrix summary

| Decision | Priority | Guides |
| --- | --- | --- |
| Consolidate (review) | P1 | 4 |
| Improve, intent mismatch | P1 | 2 |
| Improve | P1 | 53 |
| Improve | P2 | 69 |
| Improve | P3 | 31 |
| Improve, done in this pilot | – | 10 |
| Improve, rebuilt only in draft PRs #39/#41: **not live** until merged (legacy) | – | 9 |
| Retain | – | 22 |

### Consolidate (needs the lead's decision and 301 redirects)

- `how-did-the-hawksbill-turtle-get-its-name`, `why-are-loggerhead-turtles-called-loggerheads` and `why-are-green-sea-turtles-called-green` are three name-trivia pages with the same intent shape. One option is to merge them into a single sea-turtle species guide. The other is to rebuild each around the species' biology.
- `bosons-vs-fermions` overlaps `what-is-the-standard-model`, which now explains both groups. It should be merged, or deepened with spin and the Pauli exclusion principle from a verified source.

### Intent mismatches (fix before anything else in the cluster)

- `how-deep-do-leatherback-turtles-dive`: the URL promises dive depth, but the H1 answers "What is the largest turtle in the world?". It also overlaps `what-is-the-smallest-sea-turtle` (similarity 0.57). It should be retitled around diving, which the page already sources.
- `why-do-humpback-whales-migrate`: the URL asks why, but the H1 answers how far. It also overlaps `how-far-do-gray-whales-migrate`.

### Other overlap pairs checked and kept

These pairs share a topic but answer different searches, so each page keeps its own intent:

- `who-was-the-first-person-in-space` and `who-was-the-first-american-in-space`
- `what-is-the-hubble-space-telescope` and `what-is-the-james-webb-space-telescope`
- `what-is-the-kuiper-belt` and `what-is-the-asteroid-belt`
- the tides, eclipses and seasons groups

### P1 improve list, by cluster

- **A. Sky and stars** (5): `what-is-a-constellation`, `what-causes-meteor-showers`, `what-is-a-nebula`, `what-is-a-supernova`, `what-is-an-exoplanet`
- **B. Solar system** (9): `how-far-away-is-the-moon`, `what-is-enceladus`, `what-is-io`, `what-is-titan`, `asteroid-vs-comet`, `does-europa-have-an-ocean`, `what-are-sunspots`, `what-is-jupiters-great-red-spot`, `what-is-the-largest-moon-in-the-solar-system`
- **B. Sun and solar system** (1): `how-many-moons-does-mars-have`
- **E. Ocean and water** (16): `what-causes-ocean-waves`, `what-causes-sea-foam`, `what-is-an-ocean-gyre`, `what-is-marine-snow`, `what-is-upwelling`, `are-mermaids-real`, `how-much-oxygen-comes-from-the-ocean`, `how-much-water-is-on-earth`, `what-are-hydrothermal-vents`, `what-are-mangroves`, `what-are-microplastics`, `what-causes-red-tide`, `what-is-a-kelp-forest`, `what-is-a-king-tide`, `what-is-the-global-ocean-conveyor-belt`, `what-is-the-great-pacific-garbage-patch`
- **F. Weather** (1): `what-are-the-horse-latitudes`
- **H. Air and climate** (2): `is-sea-level-rising`, `what-is-ocean-acidification`
- **J. Everyday technology (new)** (4): `how-do-batteries-work`, `what-is-the-hubble-space-telescope`, `what-is-the-international-space-station`, `what-is-the-perseverance-rover`
- **M. History of exploration (new)** (3): `first-airplane-flight`, `what-was-explorer-1`, `who-was-the-first-american-in-space`
- **N. Ocean life (new)** (9): `are-orcas-dolphins`, `how-big-do-atlantic-sturgeon-get`, `how-big-is-a-manta-ray`, `how-deep-do-leatherback-turtles-dive`, `how-long-do-bottlenose-dolphins-live`, `how-many-hawaiian-monk-seals-are-left`, `what-is-the-largest-pacific-salmon`, `why-are-beluga-whales-white`, `why-do-humpback-whales-migrate`
- **O. Physics and energy (new)** (5): `what-are-quarks`, `what-is-quantum-computing`, `how-do-particle-accelerators-work`, `what-are-muons`, `what-is-plasma`

## The 10-guide pilot

The pilot covers 10 flagship guides from different clusters. They include the two the lead spot-checked: the Sargasso Sea and the colour of the Sun.

Each guide got four changes:

- **New visual.** The text-box visual was replaced with a diagram, chart or cross-section that explains the idea.
- **No repeats.** Repeated facts and FAQs were removed, and FAQs now answer a different question from the prose.
- **Real-world examples.** Each guide has at least one concrete example, all from official sources.
- **Second source where one exists.** A second official source was added where it gave a new verified claim.

URLs, titles, meta descriptions, existing citations and internal links are unchanged. No guide is above the 250-word test cap.

| Guide | Core words | Sources | FAQ repeats | Fact repeats | Visual | What the reader now learns |
| --- | --- | --- | --- | --- | --- | --- |
| `what-is-the-sargasso-sea` | 140 → 188 | 1 → 3 | 2 → 0 | 1 → 0 | process → Four-current gyre map (labelled diagram) | Gulf Stream, North Atlantic, Canary and Equatorial currents shown as one clockwise loop; Coriolis explanation; eels, marlin, humpbacks |
| `what-color-is-the-sun` | 202 → 193 | 3 → 3 | 1 → 1 | 1 → 0 | cause-effect → Atmosphere path diagram | Short midday path vs long sunset path through the air; why eyes read sunlight as white |
| `how-big-is-a-blue-whale` | 160 → 181 | 1 → 5 | 1 → 1 | 2 → 0 | cause-effect → Size chart vs 4 other ocean giants | Length and weight against humpback, sperm whale, orca and white shark from NOAA species pages; baleen filter feeding |
| `what-is-the-standard-model` | 141 → 190 | 1 → 2 | 2 → 0 | 3 → 0 | comparison → Particle grid | 12 matter particles in 3 generations, 4 force carriers, Higgs; graviton gap; CERN added as second publisher |
| `how-do-thunderstorms-form` | 135 → 191 | 1 → 2 | 2 → 2 | 2 → 0 | process → 3-stage air-current cross-section | Updraft/downdraft per stage; mature-stage hazards and 30-minute cell life from NOAA JetStream |
| `what-is-the-ring-of-fire` | 148 → 179 | 1 → 1 | 2 → 2 | 2 → 0 | process → Subduction cross-section | Trench, sinking plate, magma, volcano; why trenches and deep quakes share a cause; 2006 NW Rota-1 eruption |
| `how-do-airplanes-fly` | 108 → 202 | 1 → 2 | 2 → 1 | 2 → 0 | comparison → Four-forces diagram | NASA airliner thrust example; gliders and the Space Shuttle as real-world proof the wings carry the weight |
| `who-was-the-first-person-in-space` | 120 → 142 | 2 → 3 | 2 → 2 | 0 → 0 | timeline → Gagarin vs Shepard chart | 108-minute orbit vs 15 min 22 s suborbital hop; Vostok 1 speed and parachute landing |
| `what-is-a-galaxy` | 115 → 127 | 1 → 2 | 2 → 2 | 1 → 0 | process → Milky Way map | Where the Sun sits (8 kpc, Orion Arm) and the galaxy's 100,000 light-year width |
| `what-is-an-estuary` | 108 → 176 | 1 → 3 | 2 → 1 | 2 → 0 | process → Salt-wedge / tide / mixed cross-sections | Salt wedge (Mississippi), Hudson tides 200 km upstream, 22 of 32 largest cities on estuaries |
Every new claim was checked on 29 December against the cited page. New sources:

- NOAA Sargasso Sea MPA page and the NOAA Ocean Service currents tutorial
- CERN's Standard Model page
- NOAA JetStream's thunderstorm life cycle
- NASA's "April 12, 1961: First Human Entered Space"
- NASA Goddard's Milky Way page
- two lessons of NOAA's estuaries tutorial
- NOAA Fisheries species pages for the blue whale comparison, already cited by sibling guides

Three pilots still have one source each: thunderstorms gained a second, but Ring of Fire and airplanes did not. NOAA Ocean Explorer and NASA Glenn are the authoritative pages for those topics. No other official page fetched cleanly with a claim worth adding.

## Open decisions for the lead

1. **Word cap.** `tests/field.test.mjs` caps answer + body + facts at 250 words. Deeper guides will hit it. The pilot stays under the cap by cutting repetition, not depth. Raising the cap to about 320 words for improved guides is the lead's call.
2. **Consolidation.** Merging the four candidates needs 301 redirects (for example in `next.config` or the Worker). That is outside this content-only PR.
3. **Rollout.** If the pilot is accepted, the next step is the 59 P1 guides in cluster order. Fix the two intent mismatches and the ocean-life template first, then Ocean and water, Solar system and Physics. That is improvement work and does not add any new guides.
4. **Diagram review.** Antigravity's rendered UX/diagram review should cover these 10 new visuals and the shared visual components. This PR does not touch any component.
