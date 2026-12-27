# SEO content batch 03: 20 draft visual guides

Status: **wired into `src/field/guides.ts` (import, `RAW_BATCH_GUIDES`, `PUBLISHED_BATCH_SLUGS`), each with a unique cover in `src/field/guideCovers.ts`. They go live when this branch merges to `main`.** The JSON stays the canonical record; only `readiness.status: "ready"` files on the allowlist publish.

Prepared 27 December 2026 for issue #21 (200 guides by 31 January 2027). Every source was opened and read on that date. The file format, checks and publishing steps are the same as batch 01: see [`../batch-01/README.md`](../batch-01/README.md).

This batch adds everyday technology (GPS, solar panels, wind turbines, LEDs, microwave ovens, satellites) and the living world, alongside more Earth, weather and geography questions.

## Duplicate check

Checked against the 8 live guides, the PR #18 drafts, PR #20, the eight PR #23 schema examples, and batches 01 and 02. `scripts/check-content-batch.mjs` scans sibling batch folders, so a repeated slug or topic alias fails the check. Close neighbours that answer different questions:

- Glaciers here is how they form; batch 01's snow guide covers why glacier ice looks blue.
- Tornadoes and El Niño sit next to batch 02's wind, hurricane and jet-stream guides but answer separate questions.
- The ozone layer is a stratosphere topic; PR #23's atmosphere-composition example is a gas-mix diagram.

## The guides

**20 ready, 0 checked, 0 blocked by sources.**

| # | Guide | Category | Primary query | Visual | Sources | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [How does GPS work?](01-how-does-gps-work.json) | Technology | how does gps work | `process` | 3 | **Ready** |
| 2 | [How do solar panels work?](02-how-do-solar-panels-work.json) | Technology | how do solar panels work | `process` | 3 | **Ready** |
| 3 | [How do wind turbines work?](03-how-do-wind-turbines-work.json) | Technology | how do wind turbines work | `process` | 2 | **Ready** |
| 4 | [How do LED lights work?](04-how-do-led-lights-work.json) | Technology | how do led lights work | `comparison` | 3 | **Ready** |
| 5 | [How does a microwave oven heat food?](05-how-do-microwave-ovens-heat-food.json) | Technology | how does a microwave heat food | `process` | 2 | **Ready** |
| 6 | [How do satellites stay in orbit?](06-how-do-satellites-stay-in-orbit.json) | Space | how do satellites stay in orbit | `cause-effect` | 2 | **Ready** |
| 7 | [What is bioluminescence?](07-what-is-bioluminescence.json) | Nature | what is bioluminescence | `comparison` | 2 | **Ready** |
| 8 | [How do coral reefs form?](08-how-do-coral-reefs-form.json) | Ocean | how do coral reefs form | `process` | 2 | **Ready** |
| 9 | [What causes coral bleaching?](09-what-causes-coral-bleaching.json) | Ocean | what causes coral bleaching | `process` | 2 | **Ready** |
| 10 | [What is the oldest tree in the world?](10-what-is-the-oldest-tree-in-the-world.json) | Nature | what is the oldest tree in the world | `comparison` | 2 | **Ready** |
| 11 | [Why do birds migrate?](11-why-do-birds-migrate.json) | Nature | why do birds migrate | `chart` | 2 | **Ready** |
| 12 | [How do geysers work?](12-how-do-geysers-work.json) | Earth | how do geysers work | `process` | 3 | **Ready** |
| 13 | [How are caves formed?](13-how-are-caves-formed.json) | Earth | how are caves formed | `process` | 2 | **Ready** |
| 14 | [How do glaciers form?](14-how-do-glaciers-form.json) | Earth | how do glaciers form | `process` | 2 | **Ready** |
| 15 | [What is permafrost?](15-what-is-permafrost.json) | Earth | what is permafrost | `chart` | 3 | **Ready** |
| 16 | [What is the largest desert in the world?](16-what-is-the-largest-desert-in-the-world.json) | Earth | what is the largest desert in the world | `comparison` | 4 | **Ready** |
| 17 | [How do tornadoes form?](17-how-do-tornadoes-form.json) | Weather | how do tornadoes form | `process` | 3 | **Ready** |
| 18 | [What is El Niño?](18-what-is-el-nino.json) | Weather | what is el nino | `cause-effect` | 3 | **Ready** |
| 19 | [What is the ozone layer?](19-what-is-the-ozone-layer.json) | Earth | what is the ozone layer | `timeline` | 2 | **Ready** |
| 20 | [What is DNA?](20-what-is-dna.json) | Everyday science | what is dna | `cause-effect` | 2 | **Ready** |

- **Ready**: every body paragraph is mapped to sources (`bodySources`), every fact and FAQ answer is cited, and the visual passes the PR #23 contract and was rendered and checked by screenshot. The answer, facts, FAQ, common mistake, body and visual notes were re-read line by line against each cited page on 27 Dec.
- That re-read corrected the ozone layer's height to EPA's 15–40 km, softened Prometheus's cutting date to "the 1960s" (NPS dates the sampling to summer 1964 but not the felling), matched El Niño's U.S. winter effects and name origin to NOAA's wording, and removed three bird-migration details the Smithsonian pages do not state.
- Where sources disagree, the guide follows one and logs why in `provenance`: NSIDC's 25% permafrost coverage over NASA's 15%; NSSL's 1,200 U.S. tornadoes a year; National Geographic and NASA on Antarctica as the largest desert, over an older USGS page that calls the Sahara the largest.
- Sources: ENERGY STAR, GPS.gov, NASA, NASA Astrobiology, NASA Science, NASA Space Place, NOAA, NOAA NESDIS, NOAA National Severe Storms Laboratory, NOAA Ocean Exploration, NOAA Ocean Service, NOAA PMEL, National Geographic Society, National Human Genome Research Institute, National Park Service, National Park Service (Great Basin), National Park Service (Yellowstone), National Snow and Ice Data Center, Smithsonian's National Zoo, U.S. Department of Energy, U.S. Energy Information Administration, U.S. Environmental Protection Agency, U.S. Food and Drug Administration, USGS. No Wikipedia text is used.

New clusters: J (everyday technology), K (ice and cold) and L (world records). Other guides extend clusters E, F, G and I.

## Checks

```bash
node scripts/check-content-batch.mjs content/guides/batch-03
```
