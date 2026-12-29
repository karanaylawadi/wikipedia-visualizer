# Batch 07: 22 source-reviewed guides (content only)

Status: all 22 are `ready` after a line-by-line re-read of answer, body, facts and FAQ against the cited pages (accessed 27 Dec 2026). Not yet imported by `src/field/guides.ts`, so nothing goes live from this folder alone.

Topics: blue whales, humpback migration, great white sharks, orcas, green sea turtles, leatherback turtles, sperm whales, bottlenose dolphins, gray whale migration, belugas, North Atlantic right whales, batteries, nuclear fusion, dark matter, quantum computing, neutrinos, superconductivity, the Higgs boson, antimatter, isotopes, particle accelerators, nuclear reactors.

Sources: NOAA Fisheries species pages and U.S. Department of Energy (DOE Explains, Office of Nuclear Energy).

Covers: `covers/covers.json` holds one unique cover per slug (`{ bg, body }`, 320×164 SVG body), ready to copy into `src/field/guideCovers.ts` at integration. It sits in a subfolder so the content checker only reads guide files.

To publish: import each JSON in `src/field/guides.ts`, add slugs to `PUBLISHED_BATCH_SLUGS`, copy covers into `guideCovers.ts`, and bump the guide count in `tests/visuals.test.mjs`.
