# Topic hubs and internal links: audit, design and build requirements

Team Visualizer.wiki, 1 January 2027. Workstream 1 of the organic acquisition
plan (issue #36). Content and data only: this PR adds no routes or UI code.
The engineering steps in section 4 are for Antigravity.

## 1. Audit of main at `bb4c1c6` (240 guides)

Measured from `src/field/guides.ts` and a local `next build` of main. Local
build output matches the production route list; live HTML was not fetched
from this environment.

| Check | Result |
|---|---|
| Hub or index routes | `/` (9 guide links), `/featured` (all 240 guide links), `/explained` (explainers only). No topic pages. |
| Click depth from home | Every guide is 2 clicks away, through `/featured`. Depth is not the problem. |
| Server-rendered links | Yes. `/featured` is a client component, but its first render ships all 240 links in the HTML. The category filter changes nothing in the URL, so categories are not crawlable pages. |
| Related links per guide | Capped at 4 by `resolveSlugs(...).slice(0, 4)`. 146 guides have 4, 90 have 3, 4 have 2. None has 6. |
| Inbound related links | 2 guides have none (`what-is-an-exoplanet`, `are-mermaids-real`), 34 have 1 and 48 have 2: **84 guides under 3**. Links pool on a few older guides: the Moon phases guide has 15, clouds 14, seasons and wind 13. |
| Contextual links in body text | None. Guide bodies carry no links to other guides. |
| Breadcrumb | "← Visual Guides / *category*". The category label is not a link. |
| Categories | 12, very uneven: Space 67, Ocean 34, Weather 29, … Light 6, History 6, Geography 1, Science and society 1. Too lopsided to use as hubs. |
| Canonicals | Self-referencing on home, `/featured`, `/explained` and guide pages. |
| Sitemap parity | 258 URLs = 240 guides + 13 explainers + 5 static pages. Matches the routes. `robots.txt` allows all. |

**Conclusion.** Google can reach every guide, but the site gives no topical
structure: one flat 240-card page, four related cards per guide, and no link
from a guide to its topic. That matches the indexing picture in the plan
(many guides "unknown to Google" or "discovered, not indexed"). The smallest
high-value fix is to send more, better-targeted links to each guide.
New taxonomy is a smaller part of it.

## 2. Design

### 2.1 Thirteen topic hubs, no more

`content/hubs/topic-hubs.json` defines 13 hubs. Each has:

- a unique intro of 64–92 words, a title and a meta description;
- 3 to 7 named sections, with each guide in exactly one section;
- an `alsoSee` list of 0–5 guides whose primary hub is elsewhere.

| Hub (`/topics/…`) | Primary | Also see | Total |
|---|---|---|---|
| moon-eclipses-and-tides | 14 | 5 | 19 |
| sun-light-and-colour | 14 | 5 | 19 |
| planets-and-moons | 27 | 3 | 30 |
| stars-galaxies-and-the-universe | 12 | 5 | 17 |
| flight-and-space-exploration | 14 | 3 | 17 |
| how-the-ocean-works | 17 | 5 | 22 |
| ocean-ecosystems | 16 | 4 | 20 |
| marine-wildlife | 23 | 4 | 27 |
| weather-and-storms | 30 | 0 | 30 |
| planet-earth | 26 | 3 | 29 |
| matter-energy-and-particles | 14 | 4 | 18 |
| everyday-technology | 15 | 3 | 18 |
| time-calendars-and-2027 | 16 | 4 | 20 |

238 of 240 guides have a primary hub. `what-is-dna` and
`what-is-the-doomsday-clock` have no real cluster, so they stay in the
directory only rather than being forced into a weak one.

**Why these pages are not thin taxonomy.** There are 13 of them, each with at
least 17 guides. Each has its own intro, and its sections read as a guided
path through the topic. Each card shows the guide's answer. There are no
tag pages, pagination, date archives or per-category pages for the small
categories. The zodiac, numerology and horoscope guides sit in their own
labelled section ("cultural belief, not science") of the time and calendars
hub, as the seasonal-content rules require.

### 2.2 Related links: up to 8, all with a stated reason

`content/hubs/related-links.json` gives each guide an ordered list of up to 8
related guides. Each entry has a reason:

| Reason | Links | Rule |
|---|---|---|
| existing | 862 | Every current link is kept, in its current order. |
| same section | 428 | Other guides in the same hub section. |
| neighbouring section | 55 | A named closely related section (for example rainbows and halos ↔ sky colour, seals ↔ whales). |
| inbound top-up | 15 | A same-section guide gains a link to a guide with under 3 inbound links. |
| curated | 1 | Dust storm → AQI. Dust raises PM10, one of the AQI pollutants. |

Filling slots from anywhere in the same hub was tested and rejected. It
produced weak pairs such as encryption → wind turbines and Europa → Mercury's
day. So 58 guides stay under 6 links instead of being padded.

| Measure | Now | Proposed |
|---|---|---|
| Related links in total | 862 | 1,361 |
| Guides with 6 or more related | 0 | 182 |
| Guides with under 3 inbound | 84 | 3 (the oldest tree, DNA, Doomsday Clock) |

### 2.3 Contextual links in the body

`content/hubs/contextual-links.json` lists 118 in-body link candidates across
87 guides, with at most 3 per guide. Each one links the first exact mention of
another guide's subject, such as "jet stream" in the polar vortex guide or
"Large Hadron Collider" in the Standard Model guide. Ambiguous words were
excluded after review: Earth, Mars, Jupiter, orbit, flight, and "led" as a
verb. The checker confirms every anchor appears verbatim in its paragraph.
No guide text changes.

## 3. Rules for new guides

1. Every new guide gets a primary hub and section in `topic-hubs.json`, or an
   `unassigned` entry with a reason.
2. Every new guide gets a `related-links.json` entry with at least 3 links,
   and at least 3 existing guides link back to it.
3. A new hub needs at least 12 guides and its own intro. Otherwise the guides
   join an existing hub.
4. `node scripts/check-topic-hubs.mjs` must pass.

## 4. Build requirements (for Antigravity)

In priority order. Steps 1 and 2 are the smallest high-value change and can
ship without any new route.

1. **Related links from data.** `buildPublishedGuides` reads
   `related-links.json` for every guide, legacy and batch, and raises the cap
   from 4 to `maxRelated` (8). `LEGACY_RELATED_SLUGS` and the `[0, 1]`
   fallback can then go. Rendering 8 large cards is heavy. One option: show
   4 cards, then the rest as a plain list of text links under the same
   heading. The links must stay in the server HTML.
2. **Breadcrumb to the hub.** On guide pages, replace the category pill with
   "Visual guides / *Hub name*", linked to `/topics/<hub>`. Add BreadcrumbList
   JSON-LD. Unassigned guides keep the current breadcrumb.
3. **Hub route.** Add a static `/topics/[hub]` route (`generateStaticParams`,
   `dynamicParams = false`). Show the h1, intro, one h2 per section with the
   existing guide cards, and an "Also in this topic" block for `alsoSee`.
   Add a self canonical, the hub's title and description, and CollectionPage
   JSON-LD with an ItemList. Add the 13 hubs to `sitemap.ts` (258 → 271 URLs).
4. **Hub links from home and `/featured`.** Add a server-rendered "Browse by
   topic" list of the 13 hubs to the home page and to the top of `/featured`.
   The client category filter can stay.
5. **Contextual links (after 1–4).** In `ArticleSections`, link the first
   occurrence of each anchor listed in `contextual-links.json`. Text stays
   unchanged.
6. **CI.** Run `node scripts/check-topic-hubs.mjs` in verify.

**Out of scope:** no new guides, no guide text changes, no redesign, and no
diagram image files (workstream 2).

**Acceptance checks on the built HTML:** 13 `/topics/*` pages, each with at
least 17 `/guide/` links. The home page links to all 13 hubs. Each guide in a
hub links to its hub. The related-link count per guide matches the data file.
The sitemap has 271 URLs. All canonicals are self-referencing.

## 5. Measurement

Use the baseline in the plan on #36 (1 Jan): 71 of 235 inspected guides
indexed, 132 unknown to Google, and 32 discovered but not indexed. After
release, resubmit the sitemap and request indexing for the 13 hub URLs. Then
compare the Pages report and URL inspection for the same guide set at the
8 Jan and 18 Jan reviews, recording the date range of each pull. The
"Plan SEO growth to AED 10K ads" thread owns those reviews.
