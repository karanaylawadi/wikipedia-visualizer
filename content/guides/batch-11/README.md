# Batch 11: New Year 2027 seasonal guides (6)

Seasonal guides for January 2027 search demand. Primary queries are Google Autocomplete phrasings (31 Dec 2026), not search volumes. Keyword and seasonality evidence: `docs/seo/new-year-2027-keyword-research.md`.

| # | Slug | Primary query | Sources |
|---|---|---|---|
| 1 | 2027-horoscope-all-zodiac-signs | 2027 horoscope | Smithsonian, Old Farmer's Almanac, NWS, NASA eclipse site, Astrostyle (sign placements only), NASA ADS + Science Frontiers (Carlson 1985), NASA Goddard (precession) |
| 2 | 2027-numerology-meaning | 2027 numerology | Encyclopedia.com (Gale), Andrew Gregory chapter (UCL Discovery / OUP) |
| 3 | chinese-zodiac-2027-year-of-the-fire-goat | chinese zodiac 2027 | Hong Kong Observatory (2027 and 2028 tables, Gan-Zhi pages), UC San Diego, Smithsonian, The Met |
| 4 | zodiac-signs-dates-and-meanings | zodiac signs dates | Smithsonian, Old Farmer's Almanac, NASA Goddard |
| 5 | mercury-retrograde-2027-dates | mercury retrograde 2027 | Old Farmer's Almanac, Astrostyle (sign placements only), The Planetary Society |
| 6 | astronomical-events-2027 | astronomical events 2027 | Space.com (two pages), NASA Goddard eclipse site, ALPO, American Meteor Society |

Editorial rules for this batch:

- No predictions for any sign, animal or number. Each guide states the astronomical or calendar facts and labels astrological meanings as beliefs, with the evidence (Carlson 1985, Planetary Society, Smithsonian, Gale) cited.
- Astrology sources (Astrostyle, the Almanac zodiac page) are cited only for what astrologers say, such as sign dates and placements, never for claims about the world.
- Dates computed independently with the astronomy-engine ephemeris (Mercury stations, eclipses, Sun sign ingresses, Mars opposition) matched every cited date; the computation is not cited as a source.

Each answer, body sentence, fact and FAQ was checked against the cited page on 31 Dec 2026; the claims each source supports are listed in `sources[].supports`. Each guide has its own VisualSpec diagram (timeline, process, labelled zodiac wheel, astronomy sight-line diagram, moonlight chart) and a unique cover (`covers/covers.json`, wired into `src/field/guideCovers.ts`).

Inbound links added: what-is-a-constellation → zodiac signs, what-causes-meteor-showers → astronomical events 2027, why-is-mercury-day-so-long → Mercury retrograde 2027.
