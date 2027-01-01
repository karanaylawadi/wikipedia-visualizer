# Batch 12: Keyword-led 2027 sky and calendar guides (6)

New guides chosen from Google Keyword Planner exports shared on 31 Dec 2026 (INR account, location not stated). Volumes are Keyword Planner ranges of average monthly searches, not traffic forecasts or difficulty.

| # | Slug | Primary query (Keyword Planner range) | Why a new page, not an edit | Sources |
|---|---|---|---|---|
| 1 | chinese-new-year-2027 | chinese new year 2027 (100K–1M); lunar new year 2027 (100K–1M) | Date, how it is set, Lantern Festival and customs. The Fire Goat guide keeps the zodiac-animal intent. | Hong Kong Observatory (2026, 2027, 2028 tables; "What year is it today?"), Smithsonian, NASA moon phases, NASA eclipse site |
| 2 | solar-eclipse-2027 | solar eclipse 2027 (10K–100K); august 2 2027 solar eclipse (1K–10K) | City totality times, both paths, eye safety. The events guide keeps the whole-year overview. | Space.com (Jamie Carter, city table), Space.com (annular), NASA eclipse site, NASA eclipse safety |
| 3 | lunar-eclipse-2027 | lunar eclipse 2027 (1K–10K); eclipses in 2027 (1K–10K) | No existing page covers the three 2027 penumbral eclipses. | NASA eclipse site, NASA lunar-eclipse decade table, NASA Science, NASA moon phases |
| 4 | full-moon-calendar-2027 | full moon calendar 2027 (1K–10K) | All 12 dates with UTC times, names and time-zone shifts. | NASA moon phases, Old Farmer's Almanac, NASA eclipse site |
| 5 | what-is-mercury-retrograde | what is mercury retrograde (10K–100K); mercury retrograde meaning (10K–100K) | Evergreen explainer; the 2027 dates guide now targets "is mercury in retrograde" (100K–1M) and "next mercury retrograde" (1K–10K). | The Planetary Society, National Geographic, Old Farmer's Almanac |
| 6 | zodiac-elements | zodiac elements (10K–100K) | Element groups, history (Empedocles, Ptolemy) and evidence. The zodiac signs guide keeps sign dates. | Old Farmer's Almanac (two pages), Stanford Encyclopedia of Philosophy, Ptolemy's Tetrabiblos (LacusCurtius/Loeb), Smithsonian, Science Frontiers |

Not built: "personal year calculator" (1K–10K) is tool intent. A useful answer needs an interactive calculator (UI work outside a content batch) and no non-commercial source for the method was found beyond the Gale numerology entry already cited in the 2027 numerology guide.

Retargeted merged guides (batch 11), so the new pages do not compete with them:

- chinese-zodiac-2027-year-of-the-fire-goat: dropped the "chinese new year 2027 date / start and end" related queries; links to the new date guide first.
- zodiac-signs-dates-and-meanings: SEO title adds "star signs"; new "What is my zodiac sign?" FAQ; element paragraph shortened; links to zodiac-elements first.
- mercury-retrograde-2027-dates: SEO title targets "Is Mercury in retrograde now?"; new FAQ with the three 2027 windows; links to the evergreen explainer first.
- astronomical-events-2027: eclipse-path related queries moved to the solar eclipse guide; links to the solar, lunar and full-moon guides first.

Inbound links added: annular-vs-total-solar-eclipse → solar-eclipse-2027, umbra-vs-penumbra → lunar-eclipse-2027, what-is-a-blue-moon → full-moon-calendar-2027.

Editorial rules: no forecasts for any sign, animal or date; astrology pages are cited only for what astrologers say; element traits are labelled as traditional beliefs with the Carlson (1985) result. UTC times come from NASA; local times in FAQs and body text are plain time-zone conversions. Eclipse geometry in the lunar diagram is drawn to scale from NASA's penumbral and umbral magnitudes; the Mercury loop is schematic. Each guide has a unique cover in `covers/covers.json`, wired into `src/field/guideCovers.ts`.
