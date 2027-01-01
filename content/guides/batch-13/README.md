# Batch 13: Google Trends picks (3)

Chosen from Google Trends "Trending now" for the United States, India, the United Kingdom, the UAE and Canada, Science and Climate categories, past 7 days, captured on 31 Dec 2026 at 23:33 Dubai time. Search figures are Trends' own volume buckets for the trend in that country over the window ("50K+" means Google reported more than 50,000 searches), not keyword volumes or traffic forecasts.

All three are evergreen "what is" guides rather than timely explainers. The trends were driven by news stories, so each page answers the durable question behind the spike and does not retell the news.

## Top 10 opportunities found

| # | Opportunity | Trends signal | Decision |
|---|---|---|---|
| 1 | What is a bomb cyclone | US Climate: "bomb cyclone" 50K+; CA: "winter" 100K+, "snow" 50K+, nor'easter in breakdown | Built: `what-is-a-bomb-cyclone` |
| 2 | What is the South Atlantic Anomaly | US Science: "nasa south atlantic anomaly" 5K+; CA Science: "earth's magnetic field" 2K+ | Built: `what-is-the-south-atlantic-anomaly` |
| 3 | What is AQI | IN Climate: "aqi" 10K+ (Delhi temperature in breakdown) | Built: `what-is-aqi` |
| 4 | What is a cold wave | IN Climate: "शीत लहर" (cold wave) 10K+ | Next candidate; needs IMD criteria as source |
| 5 | Quadrantid meteor shower | GB Science: "meteor shower start of 2027" 5K+ | Not built: covered by `astronomical-events-2027` and `what-causes-meteor-showers`; improve those instead |
| 6 | What is a nor'easter / winter storm warning | US Climate: "winter storm warnings snow gusts" 20K+; CA 10K+ | Next candidate; overlaps blizzard guide, needs a distinct angle |
| 7 | What is calima (Saharan dust) | GB Climate: "calima lanzarote airport" 2K+ | Hold: partial overlap with `what-is-a-dust-storm` |
| 8 | What is a fast radio burst | CA Science: "fast radio burst" 100+ | Hold: low signal |
| 9 | Why does it rain in the UAE in winter | AE Climate: "مطر" (rain) 10K+, "weather tomorrow" 100K+ | Hold: forecast intent, needs an NCM source |
| 10 | Chernobyl | US Science 2K+; CA 200+ | Not built: history news spike with no clear science question |

Moon phase (US "moon phase today" 2K+) and earthquakes (US "terremoto" 50K+, IN "भूकम्प" 2K+) were also trending but already have live guides. AI and business trends (for example "alexandr wang", "superintelligence") are outside the site's scope.

## Guides

| # | Slug | Sources | Notes |
|---|---|---|---|
| 1 | what-is-a-bomb-cyclone | NOAA National Ocean Service, Scientific American (The Conversation), NOAA Ocean Prediction Center, Penn State EARTH 107 | Diagram is schematic |
| 2 | what-is-the-south-atlantic-anomaly | NASA, ESA Swarm (2020), ESA Swarm (2025) | Diagram is schematic, not to scale; Canada strong-field fact serves the CA trend |
| 3 | what-is-aqi | Indian Economic Service Arthapedia (National AQI), AirNow (US EPA), Environment and Climate Change Canada | Band widths drawn to scale; India shades are illustrative |

Inbound links added: what-is-the-polar-vortex → bomb cyclone; magnetic-north-vs-true-north and what-was-explorer-1 → South Atlantic Anomaly; what-causes-acid-rain → AQI. Each guide has a unique cover in `covers/covers.json`, wired into `src/field/guideCovers.ts`.
