# SEO content batch 02: 20 draft visual guides

Status: **drafts for review. Nothing here is published.** Like batch 01, these JSON files are not imported by the app, so nothing is routed, prerendered, listed or added to the sitemap.

Prepared 27 December 2026 for issue #21 (200 guides by 31 January 2027). Every source was opened and read on that date. The file format, checks and publishing steps are the same as batch 01: see [`../batch-01/README.md`](../batch-01/README.md).

## Duplicate check

Checked against:

- the 8 live guides in `src/field/guides.ts`
- the 5 drafts in PR #18 and the ocean-blue guide in PR #20
- the 20 guides in batch 01 (PR #22)
- the eight example topics in PR #23's visual schema doc (telescopes, photosynthesis, heat transfer, greenhouse effect, ringed planet, ocean depth zones, volcano, atmosphere composition). Saturn's rings and ocean depth answer different questions from those examples ("why does Saturn have rings", "how deep is the ocean") rather than the generic zone or planet diagram

`scripts/check-content-batch.mjs` now also scans sibling batch folders, so a slug or topic alias that repeats another batch fails the check. Links in `links.batch` may point to guides in any batch.

## The guides

**20 ready, 0 checked, 0 blocked by sources.**

| # | Guide | Category | Primary query | Visual | Sources | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [Why do we only see one side of the Moon?](01-why-do-we-only-see-one-side-of-the-moon.json) | Space | why do we only see one side of the moon | `process` | 2 | **Ready** |
| 2 | [How long does sunlight take to reach Earth?](02-how-long-does-sunlight-take-to-reach-earth.json) | Space | how long does it take for sunlight to reach earth | `cause-effect` | 2 | **Ready** |
| 3 | [Why is Venus so hot?](03-why-is-venus-so-hot.json) | Space | why is venus so hot | `chart` | 2 | **Ready** |
| 4 | [Why does Saturn have rings?](04-why-does-saturn-have-rings.json) | Space | why does saturn have rings | `labelled-diagram` | 2 | **Ready** |
| 5 | [What is a light-year?](05-what-is-a-light-year.json) | Space | what is a light year | `cause-effect` | 2 | **Ready** |
| 6 | [Meteor vs. meteorite: what is a shooting star?](06-meteor-vs-meteorite.json) | Space | meteor vs meteorite | `process` | 2 | **Ready** |
| 7 | [Why is Pluto not a planet anymore?](07-why-is-pluto-not-a-planet.json) | Space | why is pluto not a planet | `comparison` | 2 | **Ready** |
| 8 | [What is a blue moon?](08-what-is-a-blue-moon.json) | Space | what is a blue moon | `comparison` | 2 | **Ready** |
| 9 | [What causes wind?](09-what-causes-wind.json) | Weather | what causes wind | `process` | 2 | **Ready** |
| 10 | [How do hurricanes form?](10-how-do-hurricanes-form.json) | Weather | how do hurricanes form | `process` | 2 | **Ready** |
| 11 | [What is the jet stream?](11-what-is-the-jet-stream.json) | Weather | what is the jet stream | `comparison` | 2 | **Ready** |
| 12 | [How deep is the ocean?](12-how-deep-is-the-ocean.json) | Ocean | how deep is the ocean | `chart` | 3 | **Ready** |
| 13 | [What causes a tsunami?](13-what-causes-a-tsunami.json) | Ocean | what causes a tsunami | `process` | 2 | **Ready** |
| 14 | [How does dew form?](14-how-does-dew-form.json) | Weather | how does dew form | `cause-effect` | 2 | **Ready** |
| 15 | [Why do leaves change colour in autumn?](15-why-do-leaves-change-color-in-fall.json) | Everyday science | why do leaves change color in the fall | `process` | 2 | **Ready** |
| 16 | [Magnetic north vs. true north](16-magnetic-north-vs-true-north.json) | Earth | magnetic north vs true north | `labelled-diagram` | 2 | **Ready** |
| 17 | [Why is the equator hotter than the poles?](17-why-is-the-equator-hotter-than-the-poles.json) | Earth | why is the equator hotter than the poles | `chart` | 2 | **Ready** |
| 18 | [What is the International Date Line?](18-what-is-the-international-date-line.json) | Time | what is the international date line | `cause-effect` | 2 | **Ready** |
| 19 | [How many oceans are there?](19-how-many-oceans-are-there.json) | Ocean | how many oceans are there | `chart` | 2 | **Ready** |
| 20 | [What is a black hole?](20-what-is-a-black-hole.json) | Space | what is a black hole | `process` | 2 | **Ready** |

- **Ready**: every body paragraph is mapped to sources (`bodySources`), every fact and FAQ answer is cited, the visual passes the PR #23 contract and was rendered and checked by screenshot. On 27 Dec the answer, facts, FAQ, common mistake, body and visual notes were re-read line by line against each cited page.
- That re-read reworded 12 lines to match source wording and pointed one citation at the page that supports it (Everest's height). The two misconceptions that had no source ("seven oceans", "distance is tiny") were replaced with ones the sources state. Each change is logged in the file's `provenance`.
- Sources are NASA, NOAA (Ocean Service, NESDIS, JetStream, NCEI, National Weather Service), USGS, NASA JPL and the USDA Forest Service. No Wikipedia text is used.
- Small inferences, such as arithmetic from two NOAA figures, are recorded in each file's `provenance`.

New cluster: I (living world), for autumn leaves. Other guides extend clusters B, C and E–H from batch 01.

## Checks

```bash
node scripts/check-content-batch.mjs content/guides/batch-02
```
