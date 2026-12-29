# Next 20 guide topics (January wave)

Chosen from the validated 100-topic backlog on #36 (comment 8185014820,
section 8). That backlog was checked against all 200 existing guides.

- **Evidence** is the exact phrase Google Autocomplete returned on 29 Dec
  (`hl=en`, `gl=us`). It shows that people type the phrase, not how often.
  No search volumes are given or implied.
- **Advertiser fit** is a qualitative judgement, not a CPC or RPM.
- **Closest existing guide** is the page most likely to compete. The new guide
  must answer a different primary query and link to that page, not restate it.
- **Source plan** lists the publishers to read first. Every claim still needs a
  line-by-line check against the fetched page before a guide is marked `ready`.

Order: four V28 drafts already written in PR #18 first, then the
highest-advertiser and Gulf-relevant topics, then ones that feed the
best-performing existing guides.

| # | Guide | Primary query (autocomplete) | Intent | Advertiser fit | Closest existing guide (do not duplicate) | Source plan |
|---|---|---|---|---|---|---|
| 1 | Why does the Moon turn red in a lunar eclipse? | why is the moon red during a lunar eclipse | Explain | Med | solar-vs-lunar-eclipses (keeps the red glow to one fact, no FAQ) | Draft in PR #18; NASA Science eclipses, OpenStax 4.7 |
| 2 | Why does the Moon look bigger near the horizon? | why does the moon look bigger on the horizon | Misconception | Med | supermoon-vs-full-moon (real size change vs illusion) | Draft in PR #18; NASA Science |
| 3 | Why do stars twinkle but planets don't? | why do stars twinkle | Compare | Med | what-is-a-constellation | Draft in PR #18; NASA Space Place |
| 4 | Why are days shorter in winter? | why are days shorter in winter | Explain | Med | what-causes-the-seasons (owns "why seasons"); solstice-vs-equinox | Draft in PR #18; OpenStax 4.2, NASA Space Place |
| 5 | Total solar eclipse of 2 August 2027 | when is the next total solar eclipse | Event | High | annular-vs-total-solar-eclipse; why-not-a-solar-eclipse-every-month | NASA eclipse pages; date and path to verify before writing |
| 6 | How does an air conditioner work? | how does an air conditioner work | Process | High | none; link heat-index | U.S. Department of Energy (energy.gov) |
| 7 | How does a heat pump work? | how does a heat pump work | Process | High | none; sibling of #6, cross-link | energy.gov |
| 8 | How do electric cars work? | how do electric cars work | Explain | High | how-do-batteries-work (keeps battery chemistry) | energy.gov AFDC, fueleconomy.gov |
| 9 | How does Wi-Fi work? | how does wifi work | Explain | High | how-does-gps-work (radio basics only) | FCC consumer guides, NIST |
| 10 | How does 5G work? | how does 5g work | Explain | High | none; sibling of #9 | FCC |
| 11 | How does a refrigerator work? | how does a refrigerator work | Process | High | none; sibling of #6 | energy.gov |
| 12 | What is humidity? | what is humidity | Explain | High | what-is-the-heat-index; how-does-dew-form | NOAA National Weather Service, Met Office |
| 13 | What is a dust storm? | what is a dust storm | Explain | Med (Gulf audience) | what-is-the-largest-desert-in-the-world | NOAA NWS, NASA Earth Observatory |
| 14 | What is a monsoon? | what is a monsoon | Explain | Med | what-causes-wind | NOAA NWS, Met Office |
| 15 | Midnight sun vs polar night | what is the midnight sun | Compare | High (travel) | solstice-vs-equinox; what-causes-the-seasons | OpenStax 4.2, Met Office |
| 16 | Why is the Dead Sea so salty? | why is the dead sea so salty | Explain | High (travel) | why-is-the-ocean-salty (keeps rivers-and-rocks story) | USGS, NASA Earth Observatory |
| 17 | How long does it take to get to Mars? | how long does it take to get to mars | Explain | Med | how-big-is-mars; perseverance guide | NASA Science mission pages |
| 18 | How long does it take to get to the Moon? | how long does it take to get to the moon | Explain | Med | how-far-away-is-the-moon (distance, not travel time); first-moon-landing | NASA Science, NASA History |
| 19 | How do clouds form? | how do clouds form | Process | Low | why-are-clouds-white (best-ranking guide; colour, not formation) | Met Office, NOAA SciJinks |
| 20 | How do snowflakes form? | how do snowflakes form | Process | Low (seasonal) | why-is-snow-white | NOAA SciJinks, NOAA NSSL |

Held back from this 20 on purpose:

- **Greenhouse effect** and **photosynthesis**: PR #23 used them as schema
  examples. Check whether those count as taken before writing.
- **Starlink** and **noise-cancelling headphones**: the best sources found so
  far are company pages. Write them only once an independent source is found.

Gate: write these only after at least half of the 200 guides are indexed
(see the target dashboard). If the gate fails, the time goes to deepening
existing guides.
