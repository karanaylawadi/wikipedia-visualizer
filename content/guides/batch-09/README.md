# Batch 09: 21 source-reviewed guides (content only)

Status: all 21 are `ready` after a line-by-line re-read of answer, body, facts and FAQ against the cited pages (accessed 27 Dec 2026). Not yet imported by `src/field/guides.ts`, so nothing goes live from this folder alone.

Topics: the Sargasso Sea, marine snow, the global ocean conveyor belt, microplastics, the doldrums, the horse latitudes, rogue waves, plankton, Gulf Stream speed, vaquitas, Atlantic sturgeon, narwhal tusks, loggerhead turtles, bosons vs fermions, coronal mass ejections, Chinook salmon, Jupiter's size, Saturn's moons, Mars's moons, Neptune's discovery, Uranus's discovery.

Sources: NOAA National Ocean Service facts, NOAA Fisheries species pages, NOAA Space Weather Prediction Center, U.S. Department of Energy (DOE Explains) and NASA Science planet pages.

Covers: `covers/covers.json` holds one unique cover per slug (`{ bg, body }`, 320×164 SVG body), ready to copy into `src/field/guideCovers.ts` at integration. It sits in a subfolder so the content checker only reads guide files.

To publish: import each JSON in `src/field/guides.ts`, add slugs to `PUBLISHED_BATCH_SLUGS`, copy covers into `guideCovers.ts`, and bump the guide count in `tests/visuals.test.mjs`.
