# SEO content batch 01: 20 draft visual guides

Status: **drafts for review. Nothing here is published.** These JSON files are not imported by the app, so they are not routed, prerendered, listed on `/featured` or added to the sitemap. A guide goes live only after it is reviewed and its entry is added to `src/field/guides.ts` (see "Publishing a guide" below).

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

Updated 27 December 2026. **20 ready, 0 checked, 0 blocked by sources.** The first five were re-read after the integration review on PR #22; the other 15 were re-read line by line against their sources later the same day.

| # | Guide | Category | Primary query | Visual | Sources | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [What colour is the Sun really?](01-what-color-is-the-sun.json) | Light | what color is the sun | `cause-effect` | 3 | **Ready** |
| 2 | [Umbra vs. penumbra: what's the difference?](02-umbra-vs-penumbra.json) | Space | umbra vs penumbra | `labelled-diagram` | 3 | **Ready** |
| 3 | [Annular vs. total solar eclipse](03-annular-vs-total-solar-eclipse.json) | Space | annular vs total solar eclipse | `astronomy` | 3 | **Ready** |
| 4 | [Why can you see the Moon during the day?](04-why-can-you-see-the-moon-during-the-day.json) | Space | why can you see the moon during the day | `astronomy` | 3 | **Ready** |
| 5 | [Why does the Moon look upside down in the Southern Hemisphere?](05-why-does-the-moon-look-upside-down-in-the-southern-hemisphere.json) | Space | why is the moon upside down in the southern hemisphere | `comparison` | 2 | **Ready** |
| 6 | [Solstice vs. equinox: what's the difference?](06-solstice-vs-equinox.json) | Earth | solstice vs equinox | `cause-effect` | 3 | **Ready** |
| 7 | [What causes tides?](07-what-causes-tides.json) | Ocean | what causes tides | `process` | 3 | **Ready** |
| 8 | [Why are sunsets blue on Mars?](08-why-are-sunsets-blue-on-mars.json) | Space | why is the sunset on mars blue | `comparison` | 2 | **Ready** |
| 9 | [Why is Mars red?](09-why-is-mars-red.json) | Space | why is mars red | `cause-effect` | 2 | **Ready** |
| 10 | [What causes the northern lights?](10-what-causes-the-northern-lights.json) | Space | what causes the northern lights | `process` | 2 | **Ready** |
| 11 | [Supermoon vs. full moon: how much bigger is it?](11-supermoon-vs-full-moon.json) | Space | supermoon vs full moon | `chart` | 2 | **Ready** |
| 12 | [Why does ice float on water?](12-why-does-ice-float.json) | Everyday science | why does ice float | `geography` | 2 | **Ready** |
| 13 | [Why is snow white if ice is clear?](13-why-is-snow-white.json) | Light | why is snow white | `cause-effect` | 3 | **Ready** |
| 14 | [Why do we see lightning before we hear thunder?](14-why-do-we-see-lightning-before-thunder.json) | Weather | why does lightning come before thunder | `chart` | 3 | **Ready** |
| 15 | [What causes a halo around the Sun?](15-what-causes-a-halo-around-the-sun.json) | Light | what causes a halo around the sun | `labelled-diagram` | 2 | **Ready** |
| 16 | [Why is the ocean salty?](16-why-is-the-ocean-salty.json) | Ocean | why is the ocean salty | `process` | 2 | **Ready** |
| 17 | [What causes earthquakes?](17-what-causes-earthquakes.json) | Earth | what causes earthquakes | `process` | 2 | **Ready** |
| 18 | [Why do we have leap years?](18-why-do-we-have-leap-years.json) | Time | why do we have leap years | `timeline` | 2 | **Ready** |
| 19 | [Why do we have time zones?](19-why-do-we-have-time-zones.json) | Time | why do we have time zones | `timeline` | 2 | **Ready** |
| 20 | [What is the tallest mountain on Earth?](20-what-is-the-tallest-mountain-on-earth.json) | Earth | what is the tallest mountain in the world | `chart` | 2 | **Ready** |

- **Ready**: every sentence of the answer, body, facts, FAQ, common mistake and visual notes re-read against its sources on 27 Dec, visual rendered and checked. Guides 1, 2, 3, 7 and 16 were checked first and are suggested as the first to publish.
- The re-read of the other 15 reworded 40 lines to match source wording (for example, "sets 50 minutes later" rather than "rises and sets", "more than 10,210 m" for Mauna Kea, and the 1918 Standard Time Act as the first federal standard-time law). Each change is logged in the file's `provenance`.
- All 13 review notes from 26 Dec are resolved and moved into each file's `provenance`, with what changed. Both single-source guides now have a second primary source (NASA JPL for supermoon, NASA Astrobiology for ice).

Clusters A–E follow `docs/v28/04-topic-clusters.md`. This batch adds F (weather), G (restless Earth) and H (maps and time). New categories `Weather`, `Time` and `Everyday science` sit beside the existing `Light`, `Space`, `Ocean` and `Earth`.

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
| `visual` | `controls` (2–4) and `notes` (one per control) map onto the guide entry; `spec` is a concrete `VisualSpec` from PR #23 (`docs/GUIDE_VISUAL_SCHEMA.md`), copied as the entry's `visual`; `defaultState` is optional; `altText` and `brief` describe it |
| `sources` | URL, publisher, page title, date read and the claims it supports |
| `links.live` / `links.batch` | Internal links to live guides and to other guides in this batch |
| `bodySources` | One list per body paragraph: the indices of the sources that support it |
| `readiness` | `ready` or `checked`, the date checked and any blockers |
| `provenance` | Resolved review notes and other source decisions, with dates |

## Checks

```bash
node scripts/check-content-batch.mjs content/guides/batch-01
```

The checker fails on a duplicate or live slug, a topic alias that is already live, missing fields, an over-long SEO title or meta description, paragraphs outside 2–4 sentences, an uncited fact or FAQ, a broken internal link, a non-https or Wikipedia source, or a phrase banned in `CLAUDE.md`. It also fails on an unresolved `reviewNote`, a body paragraph without sources, or a visual that breaks the PR #23 contract: 2–4 controls, one note per control, per-kind cardinality (states, steps, events or callouts equal to controls), accent tokens, canvas bounds and labels that would be truncated by `wrapLines`. It warns when a guide has only one source or no inbound link from the batch.

The specs were also type-checked against `src/field/visuals/types.ts` on the PR #23 branch, and every state was rendered with its `VisualRenderer` and checked by screenshot. That check ran in a scratch worktree and is not committed, because PR #23 is not merged.

## Publishing a guide (after review)

1. Publish `ready` guides first. A `checked` guide needs its answer, facts and FAQ re-read against sources, then its status set to `ready`.
2. Add the entry to `src/field/guides.ts`. `links` there are array indices today, so switching to slugs first (as PR #18 recommends) avoids silent breakage.
3. Once PR #23 is merged, copy `visual.spec` into the entry as `visual` (and `defaultState` if set). No `Diagram.tsx` change is needed. Add a cover to `Art.tsx` if the directory card needs one. Neither shared component is touched here.
4. `npm run build`, then `node scripts/check-guides.mjs`.
5. Check the diagram and text on a phone, then merge so the URL reaches `/featured` and the sitemap only through `main`.
