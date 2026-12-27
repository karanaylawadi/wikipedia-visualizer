# Batch 04: 22 source-reviewed guides (content only)

Status: all 22 are `ready` after a line-by-line re-read of answer, body, facts and FAQ against the cited pages (accessed 27 Dec 2026). Not yet imported by `src/field/guides.ts`, so nothing goes live from this folder alone.

Topics: hail, fog, earthquake magnitude, asteroid vs comet, galaxies, age of the universe, nebulae, supernovae, Sun temperature, Great Red Spot, rockets, airplane flight, water cycle, groundwater, acid rain, Apollo 11, Wright brothers' first flight, meteor showers, Kuiper Belt, distance to the Moon, sunspots, ISS.

Sources: NASA (Science, Space Place, Glenn Research Center, nasa.gov), NOAA (NSSL, SciJinks, SWPC, education), USGS, EPA and the National Park Service.

Covers: `covers/covers.json` holds one unique cover per slug (`{ bg, body }`, 320×164 SVG body), ready to copy into `src/field/guideCovers.ts` at integration. It sits in a subfolder so the content checker only reads guide files.

To publish: import each JSON in `src/field/guides.ts`, add slugs to `PUBLISHED_BATCH_SLUGS`, copy covers into `guideCovers.ts`, and bump the guide count in `tests/visuals.test.mjs`.
