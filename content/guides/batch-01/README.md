# SEO content batch 01: 20 draft visual guides

Status: **draft for review. Nothing here is published.** These JSON files are not imported by the app, so they are not routed, prerendered, listed on `/featured` or added to the sitemap. A guide goes live only after it is reviewed and its entry is added to `src/field/guides.ts` (see "Publishing a guide" below).

Prepared 26 December 2026 for issue #21 (200 guides by 31 January 2027). Every source was opened and read on that date. Each fact and FAQ answer names the source that supports it (`source` is an index into that guide's `sources`).

## Duplicate check

Checked against:

- the 8 live guides in `src/field/guides.ts` on `main`
- the 5 drafts in PR #18 (`docs/v28/drafts/`): ocean blue, blood moon, Moon illusion, twinkling stars, shorter winter days
- PR #20 (`feat/v28-ocean-guide`, ocean blue)
- PR #17 (`feat/v27-cloudflare-workers`, no content)

No slug, topic alias, SEO title or meta description repeats any of them. `scripts/check-content-batch.mjs` enforces this for the live and PR #18 slugs.

Seven of the 20 come straight from the P1 list in PR #18's keyword plan (`docs/v28/03-keyword-opportunities.md`): Sun colour (#13–14), umbra vs penumbra (#21–23), annular vs total (#24), daytime Moon (#27), upside-down Moon (#28), solstice vs equinox (#42–43) and what causes tides (#47–48). Ten more are P2 and P3 rows from that list: Mars sunset (#6), snow white (#12), halos (#15–16), lightning (#18), supermoon (#29), Mars red (#34), aurora (#35–36), ice floats (#49), time zones (#44) and leap years (#45). Earthquakes, ocean salt and tallest mountain add a geography cluster.

## The guides

| # | Guide | Category | Cluster | Primary query | Sources | Open review note |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [What colour is the Sun really?](01-what-color-is-the-sun.json) | Light | A | what color is the sun | NASA Goddard, NASA Science | — |
| 2 | [Umbra vs. penumbra: what's the difference?](02-umbra-vs-penumbra.json) | Space | B | umbra vs penumbra | NASA Science, NASA Goddard | — |
| 3 | [Annular vs. total solar eclipse](03-annular-vs-total-solar-eclipse.json) | Space | B | annular vs total solar eclipse | NASA Science, NASA Goddard | — |
| 4 | [Why can you see the Moon during the day?](04-why-can-you-see-the-moon-during-the-day.json) | Space | B | why can you see the moon during the day | NASA, timeanddate.com, NASA Science | Visual notes |
| 5 | [Why does the Moon look upside down in the Southern Hemisphere?](05-why-does-the-moon-look-upside-down-in-the-southern-hemisphere.json) | Space | B | why is the moon upside down in the southern hemisphere | timeanddate.com, NASA Science | — |
| 6 | [Solstice vs. equinox: what's the difference?](06-solstice-vs-equinox.json) | Earth | D | solstice vs equinox | National Weather Service, NOAA NCEI, NASA Space Place | Yes |
| 7 | [What causes tides?](07-what-causes-tides.json) | Ocean | E | what causes tides | NOAA Ocean Service, NOAA NESDIS | — |
| 8 | [Why are sunsets blue on Mars?](08-why-are-sunsets-blue-on-mars.json) | Space | A | why is the sunset on mars blue | NASA Science, NASA Space Place | — |
| 9 | [Why is Mars red?](09-why-is-mars-red.json) | Space | C | why is mars red | NASA, NASA Science | — |
| 10 | [What causes the northern lights?](10-what-causes-the-northern-lights.json) | Space | C | what causes the northern lights | NASA Science, NOAA SWPC | Yes |
| 11 | [Supermoon vs. full moon: how much bigger is it?](11-supermoon-vs-full-moon.json) | Space | B | supermoon vs full moon | NASA Science | Yes |
| 12 | [Why does ice float on water?](12-why-does-ice-float.json) | Everyday science | E | why does ice float | USGS Water Science School | Yes |
| 13 | [Why is snow white if ice is clear?](13-why-is-snow-white.json) | Light | A | why is snow white | NSIDC, USGS, NASA Earthdata | Yes |
| 14 | [Why do we see lightning before we hear thunder?](14-why-do-we-see-lightning-before-thunder.json) | Weather | F | why does lightning come before thunder | NOAA JetStream, NOAA NESDIS | Yes |
| 15 | [What causes a halo around the Sun?](15-what-causes-a-halo-around-the-sun.json) | Light | A | what causes a halo around the sun | National Weather Service, Met Office | Yes |
| 16 | [Why is the ocean salty?](16-why-is-the-ocean-salty.json) | Ocean | E | why is the ocean salty | USGS, NOAA Ocean Service | Yes |
| 17 | [What causes earthquakes?](17-what-causes-earthquakes.json) | Earth | G | what causes earthquakes | USGS | Yes |
| 18 | [Why do we have leap years?](18-why-do-we-have-leap-years.json) | Time | D | why do we have leap years | U.S. Naval Observatory, NASA Space Place | Yes |
| 19 | [Why do we have time zones?](19-why-do-we-have-time-zones.json) | Time | H | why do we have time zones | Library of Congress, Royal Museums Greenwich | Yes |
| 20 | [What is the tallest mountain on Earth?](20-what-is-the-tallest-mountain-on-earth.json) | Earth | G | what is the tallest mountain in the world | USGS, NOAA Ocean Service | Yes |

Clusters A–E follow `docs/v28/04-topic-clusters.md`. This batch adds F (weather), G (restless Earth) and H (maps and time). New categories `Weather`, `Time` and `Everyday science` sit beside the existing `Light`, `Space`, `Ocean` and `Earth`.

"Open review note" means the file has a `reviewNote` that a reviewer should settle before publishing. Most are small: a sentence that rests on general physics rather than the cited page, or a figure that the source prints two ways.

## File format

Each file holds one guide:

| Field | Use |
| --- | --- |
| `slug`, `title`, `category`, `answer`, `facts`, `links` | Map onto the existing `guides.ts` entry |
| `topic` | Search alias used by `findGuide`. Kept distinct from every live topic so a search for a general word (for example "Moon") does not jump to a narrow guide |
| `wikipediaTitle` | English Wikipedia article for the further-reading link (the live page builds it from `topic` today) |
| `seoTitle`, `metaDescription` | Proposed `<title>` and description (title ≤ 65 characters, description 120–160) |
| `primaryQuery`, `relatedQueries` | Search intent the page answers. Phrases come from the PR #18 keyword list or are close variants; no search volumes are implied |
| `body` | Paragraphs of 2–4 sentences. `body` in `guides.ts` is one string today; join or trim at publishing |
| `facts` | "Did you know?" items: short headline, one fact, ≤ 60 words, cited |
| `faq` | Question variants, each answered in one or two cited sentences. Ready for FAQ markup once the page supports it |
| `commonMistake` | The misconception the guide corrects |
| `visual` | Diagram spec: `controls` and `notes` map onto the existing toggle diagram; `description` and `altText` brief the illustrator |
| `sources` | URL, publisher, page title, date read and the claims it supports |
| `links.live` / `links.batch` | Internal links to live guides and to other guides in this batch |
| `reviewNote` | Anything the reviewer should decide before publishing |

## Checks

```bash
node scripts/check-content-batch.mjs content/guides/batch-01
```

The checker fails on a duplicate or live slug, a topic alias that is already live, missing fields, an over-long SEO title or meta description, paragraphs outside 2–4 sentences, an uncited fact or FAQ, a broken internal link, a non-https or Wikipedia source, or a phrase banned in `CLAUDE.md`. It warns when a guide has only one source or no inbound link from the batch. Two guides (supermoon, ice) currently have one source each; both sources are primary (NASA, USGS).

## Publishing a guide (after review)

1. Settle the guide's `reviewNote`, if any.
2. Add the entry to `src/field/guides.ts`. `links` there are array indices today, so switching to slugs first (as PR #18 recommends) avoids silent breakage.
3. Add its diagram to `Diagram.tsx` and its cover to `Art.tsx`. Those are shared UI components and were left untouched in this batch.
4. `npm run build`, then `node scripts/check-guides.mjs`.
5. Check the diagram and text on a phone, then merge so the URL reaches `/featured` and the sitemap only through `main`.
