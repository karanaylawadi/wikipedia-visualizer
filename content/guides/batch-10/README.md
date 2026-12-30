# Batch 10: 10 evergreen visual guides

The topics were chosen from the January wave of the 100-topic backlog on issue #36 (comment 8185014820), focused on the light, weather, space and ocean gaps the lead asked for on 30 Dec. Primary queries are Google Autocomplete phrasings, not search volumes.

| # | Slug | Primary query | Sources |
|---|---|---|---|
| 1 | how-do-clouds-form | how do clouds form | NOAA JetStream, NASA Science, University of Hawaiʻi Geography 101 |
| 2 | what-is-humidity | what is humidity | NWS Louisville, NOAA SciJinks |
| 3 | sleet-vs-freezing-rain | what is freezing rain | NOAA NSSL (two pages), NWS Northern Indiana, NWS New York |
| 4 | what-is-a-blizzard | what is a blizzard | NWS glossary, UCAR, NWS snow safety |
| 5 | what-is-a-dust-storm | what is a dust storm | NOAA, NWS dust storm safety |
| 6 | what-is-a-monsoon | what is a monsoon | NOAA SciJinks, NWS Tucson, NOAA NESDIS |
| 7 | what-is-the-north-star | what is the north star | NASA Science, NASA APOD, NASA Goddard |
| 8 | what-is-the-milky-way | what is the milky way | NASA Imagine the Universe (two pages), OpenStax Astronomy 2e, NASA Science |
| 9 | when-is-earth-closest-to-the-sun | what is perihelion | NASA APOD, NASA Space Place, NASA Science (Milankovitch cycles) |
| 10 | how-long-does-it-take-to-get-to-mars | how long does it take to get to mars | NASA, NASA JPL (two pages) |

Every guide cites at least two sources. A quality pass on 30 Dec, using the AdSense audit rubric from PR #44, replaced facts and FAQs that repeated the body with new sourced details, and swapped six text-box visuals for cross-sections and labelled diagrams (clouds, sleet, dust storm, North Star, Milky Way, perihelion). Each answer, body sentence, fact and FAQ was checked against the cited page on 30 Dec 2026, and the claims each source supports are listed in `sources[].supports`. Each guide has its own VisualSpec diagram and a unique cover (`covers/covers.json`, also wired into `src/field/guideCovers.ts`).

Six existing guides gained a contextual link to a new guide: how-big-is-mars, solstice-vs-equinox, how-does-dew-form, what-is-the-heat-index, what-is-a-constellation and what-is-a-flash-flood.
