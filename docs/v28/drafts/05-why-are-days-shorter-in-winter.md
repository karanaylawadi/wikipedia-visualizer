# Draft 5 — Why are days shorter in winter?

Status: draft, not published. Reviewer: Karan.

- **Slug:** `why-are-days-shorter-in-winter`
- **Topic (Wikipedia):** Daytime · **Category:** Earth
- **Title:** Why are days shorter in winter?
- **Meta description (156 chars):** Earth's tilt turns your hemisphere away from the Sun in winter, so you spend less of each spin in daylight. The change grows with distance from the equator.

## Short answer

Earth's axis is tilted about 23.4 degrees. In winter your hemisphere leans away from the Sun, so as Earth spins you spend less of each turn on the lit side. The farther you live from the equator, the shorter winter days become.

## Body

Picture the line between day and night on a globe. When your hemisphere tilts away from the Sun, that line cuts across your latitude so that most of your circle of travel sits in darkness. Six months later the tilt points the other way and most of the circle is lit.

At the equator the circle is always split almost in half, so day length stays near 12 hours all year. Beyond the Arctic and Antarctic Circles, at about 66.6 degrees, there are winter days when the Sun does not rise at all.

Real days are a little longer than simple geometry predicts. The air bends sunlight over the horizon, and sunrise is counted from the top edge of the Sun, not its centre.

## Interactive visual spec

Left: a globe with the day–night line and a latitude slider. The chosen latitude is drawn as a circle; its lit portion is highlighted. Right: a 24-hour bar showing day and night for that latitude.

| Control | What changes | Note shown |
| --- | --- | --- |
| December solstice | Northern half tilted away | "In December the Northern Hemisphere leans away from the Sun." |
| Equinox | Day–night line through both poles | "At the equinoxes every latitude gets close to 12 hours." |
| June solstice | Northern half tilted toward | "In June the pattern reverses." |
| Latitude slider (0°–70°) | Lit fraction and day-length bar update | Shows computed hours, for example "40° N in December: about 9 h 09 min (geometry only)" |

Computed day lengths (geometry only, Sun's centre, no refraction), from cos H = −tan(latitude) × tan(declination) with declination ±23.44°:

| Latitude | December solstice | Equinox | June solstice |
| --- | --- | --- | --- |
| 0° | 12 h 00 min | 12 h 00 min | 12 h 00 min |
| 20° N | 10 h 47 min | 12 h 00 min | 13 h 13 min |
| 40° N | 9 h 09 min | 12 h 00 min | 14 h 51 min |
| 50° N | 7 h 51 min | 12 h 00 min | 16 h 09 min |
| 60° N | 5 h 31 min | 12 h 00 min | 18 h 29 min |
| 66° N | 1 h 45 min | 12 h 00 min | 22 h 15 min |

The page must label these as geometric. Observed values are a few minutes longer (see equinox fact below).

## Did you know?

- Even on the March 2027 equinox, New York City gets about 12 hours 8 minutes of daylight, because the air bends sunlight over the horizon.

## Common mistakes

- **"Winter days are short because Earth is farther from the Sun."** Earth is closest to the Sun in January, during northern winter.
- **"Days start getting longer as soon as sunrises get earlier."** The latest sunrise and earliest sunset do not fall on the solstice itself; they are shifted by days or weeks depending on latitude. **[check: add a source that states this directly]**

## FAQ

- **Why do days get shorter after June 21?** After the June solstice the Northern Hemisphere starts tilting back from the Sun, so each day's lit share of your latitude circle shrinks.
- **What is polar night?** Beyond the polar circles, the Sun stays below the horizon on midwinter day. Close to the poles this lasts for months.

## Sources (opened 26 Dec 2026)

| Source | Supports |
| --- | --- |
| timeanddate.com, "Earth's Axial Tilt – Obliquity" https://www.timeanddate.com/astronomy/axial-tilt-obliquity.html | Tilt about 23.4° (23.43577° on 26 Dec 2026), slowly decreasing; tilt causes the seasons and more than 12 h daylight in the tilted-toward hemisphere |
| timeanddate.com, "Equinox: Almost Equal Day and Night" https://www.timeanddate.com/astronomy/equinox-not-equal.html | NYC 12 h 8 min on 20 Mar 2027; refraction adds at least 6 minutes; upper-limb definition of sunrise; equator always slightly over 12 h |
| Australian Antarctic Program, "Sunlight hours in Antarctica" https://www.antarctica.gov.au/about-antarctica/weather-and-climate/weather/sunlight-hours/ (updated 4 Jul 2025) | Polar circles at 66°34′; beyond them the Sun stays below the horizon on midwinter day; months of darkness near the poles |
| NASA Space Place, "What Causes the Seasons?" https://spaceplace.nasa.gov/seasons/en/ | Earth closest to the Sun in January, during northern winter |

## Proposed `guides.ts` entry

```ts
{
  slug: "why-are-days-shorter-in-winter",
  topic: "Daytime",
  category: "Earth",
  title: "Why are days shorter in winter?",
  answer:
    "Earth's axis is tilted about 23.4 degrees. In winter your hemisphere leans away from the Sun, so as Earth spins you spend less of each turn on the lit side. The farther you live from the equator, the shorter winter days become.",
  body: "At the equator day length stays near 12 hours all year. Beyond the Arctic and Antarctic Circles there are winter days when the Sun does not rise at all. Real days run a little longer than geometry predicts, because air bends sunlight over the horizon.",
  facts: [
    "Even on the March 2027 equinox, New York City gets about 12 hours 8 minutes of daylight.",
  ],
  source: "https://www.timeanddate.com/astronomy/equinox-not-equal.html",
  publisher: "timeanddate.com",
  controls: ["December solstice", "Equinox", "June solstice"],
  notes: [
    "In December the Northern Hemisphere leans away from the Sun.",
    "At the equinoxes every latitude gets close to 12 hours.",
    "In June the pattern reverses.",
  ],
  links: ["what-causes-the-seasons", "why-does-the-moon-change-shape", "spring-tides-vs-neap-tides"],
}
```

## Reviewer checklist

- [ ] Latitude slider needs a small `Diagram.tsx` extension (continuous control); confirm the existing component can take it, or ship with three fixed latitudes first
- [ ] **[check]** item resolved or the sunrise/sunset bullet removed
- [ ] Southern Hemisphere wording ("your winter") checked so the page is not northern-only
