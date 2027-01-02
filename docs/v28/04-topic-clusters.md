# Topic clusters

Each cluster groups guides that share a physical idea, so one diagram type and one set of sources can serve several pages. Numbers in brackets refer to rows in [03-keyword-opportunities.md](03-keyword-opportunities.md).

## A. Colour of light in sky and water

Shared idea: light is scattered, absorbed or bent, and the colour you see depends on the path it takes.

- Live: why-is-the-sky-blue, why-are-clouds-white, how-do-double-rainbows-form
- Draft: **why-is-the-ocean-blue** [1, 2, 4]
- Next: why the Sun looks white in space but yellow from the ground [13, 14]; halos and sun dogs [15, 16]; snow white vs ice clear [12]; blue sunsets on Mars [6]
- Internal links: sky-blue ↔ ocean-blue ("two different reasons for blue"), clouds-white ↔ snow-white ("many surfaces scatter all colours").

## B. Moon, shadows and eclipses

Shared idea: geometry of the Sun, Earth and Moon, plus Earth's atmosphere bending light into its shadow.

- Live: why-does-the-moon-change-shape, why-not-a-solar-eclipse-every-month, solar-vs-lunar-eclipses
- Draft: **why-is-the-moon-red-in-a-lunar-eclipse** [19, 20]; **why-does-the-moon-look-bigger-on-the-horizon** [25, 26]
- Next: umbra vs penumbra [21–23]; annular vs total solar eclipse [24]; Moon in daytime [27]; upside-down Moon in the southern hemisphere [28]; supermoon vs full moon [29]
- Internal links: blood moon ↔ sky-blue (same scattering), blood moon ↔ solar-vs-lunar, moon illusion ↔ supermoon (real vs perceived size).

## C. Stars and planets through air

Shared idea: the atmosphere sits between us and every object in the sky.

- Draft: **why-do-stars-twinkle-but-planets-dont** [32, 33]
- Next: aurora [35, 36]; why Mars is red [34]
- Internal links: twinkle ↔ moon illusion (refraction near the horizon), twinkle ↔ sky-blue.

## D. Earth's tilt, seasons and daylight

Shared idea: a tilted spinning Earth moving around the Sun.

- Live: what-causes-the-seasons
- Draft: **why-are-days-shorter-in-winter** [37–39, 46]
- Next: solstice vs equinox [42, 43]; why Earth is tilted [41]; time zones [44]
- Internal links: seasons ↔ day length (two effects of the same tilt), day length ↔ solstice vs equinox.

## E. Ocean and water

Shared idea: gravity and the behaviour of water.

- Live: spring-tides-vs-neap-tides
- Next: what causes tides [48, 50]; how many high tides a day [47]; why ice floats [49]
- Internal links: tides ↔ moon phases, ocean-blue ↔ tides (cross-cluster, same audience).

## Hub pages

The issue asks for hubs only when they help people navigate. `/featured` already lists every guide. Add a cluster heading on `/featured` once a cluster has **five or more** live guides (A and B reach that after this batch). A separate hub URL is only worth it at roughly ten guides per cluster, and it must carry its own useful overview diagram, not just links.

## Link rules

- Every guide links to at least two guides in its cluster and one outside it.
- Use the guide question as anchor text, not "read more".
- Switch `links` in `guides.ts` from array indices to slugs before this batch lands, so new guides cannot silently break old links.
