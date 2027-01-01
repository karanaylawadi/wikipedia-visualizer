# Batch 05: 22 source-reviewed guides (content only)

Status: all 22 are `ready` after a line-by-line re-read of answer, body, facts and FAQ against the cited pages (accessed 27 Dec 2026). Not yet imported by `src/field/guides.ts`, so nothing goes live from this folder alone.

Topics: sinkholes, Grand Canyon, Ring of Fire, age of Earth, flash floods, heat index, Mars, Uranus, Neptune, Mercury, rip currents, ocean exploration, Titan, Io, red tide, Europa, ocean waves, king tides, upwelling, James Webb Space Telescope, Earth, solar flares.

Sources: NASA Science, NOAA (Ocean Service, Ocean Exploration, NSSL, SWPC), National Weather Service, USGS and the National Park Service.

Covers: `covers/covers.json` holds one unique cover per slug (`{ bg, body }`, 320×164 SVG body), ready to copy into `src/field/guideCovers.ts` at integration. It sits in a subfolder so the content checker only reads guide files.

To publish: import each JSON in `src/field/guides.ts`, add slugs to `PUBLISHED_BATCH_SLUGS`, copy covers into `guideCovers.ts`, and bump the guide count in `tests/visuals.test.mjs`.
