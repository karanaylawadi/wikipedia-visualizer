# Batch 06: 22 source-reviewed guides (content only)

Status: all 22 are `ready` after a line-by-line re-read of answer, body, facts and FAQ against the cited pages (accessed 27 Dec 2026). Not yet imported by `src/field/guides.ts`, so nothing goes live from this folder alone.

Topics: exoplanets, asteroid belt, Ganymede, Enceladus, Voyager 1, constellations, Halley's Comet, Oort Cloud, ocean oxygen, Great Pacific Garbage Patch, dead zones, kelp forests, ocean acidification, storm surge, estuaries, seiches, ocean gyres, polar vortex, thunderstorms, straight-line winds, Earth's water, watersheds.

Sources: NASA Science, NASA Space Place, NOAA (Ocean Service, SciJinks, NSSL) and USGS.

Covers: `covers/covers.json` holds one unique cover per slug (`{ bg, body }`, 320×164 SVG body), ready to copy into `src/field/guideCovers.ts` at integration. It sits in a subfolder so the content checker only reads guide files.

To publish: import each JSON in `src/field/guides.ts`, add slugs to `PUBLISHED_BATCH_SLUGS`, copy covers into `guideCovers.ts`, and bump the guide count in `tests/visuals.test.mjs`.
