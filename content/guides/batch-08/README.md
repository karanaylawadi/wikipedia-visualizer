# Batch 08: 22 source-reviewed guides (content only)

Status: all 22 are `ready` after a line-by-line re-read of answer, body, facts and FAQ against the cited pages (accessed 27 Dec 2026). Not yet imported by `src/field/guides.ts`, so nothing goes live from this folder alone.

Topics: mermaid legends, sea foam, mangroves, sea level rise, hydrothermal vents, plasma, quarks, the Standard Model, muons, Kemp's ridley (smallest sea turtle), giant manta rays, Hawaiian monk seals, hawksbill turtles, Steller sea lions, smalltooth sawfish, Yuri Gagarin, Alan Shepard, Sputnik, Explorer 1, the Hubble Space Telescope, the Perseverance rover, hurricane naming.

Sources: NOAA National Ocean Service facts, NOAA Fisheries species pages, U.S. Department of Energy (DOE Explains), NASA history pages and NASA Science mission pages.

Covers: `covers/covers.json` holds one unique cover per slug (`{ bg, body }`, 320×164 SVG body), ready to copy into `src/field/guideCovers.ts` at integration. It sits in a subfolder so the content checker only reads guide files.

To publish: import each JSON in `src/field/guides.ts`, add slugs to `PUBLISHED_BATCH_SLUGS`, copy covers into `guideCovers.ts`, and bump the guide count in `tests/visuals.test.mjs`.
