# Draft 2 — Why does the Moon turn red in a lunar eclipse?

Status: draft, not published. Reviewer: Karan.

- **Slug:** `why-is-the-moon-red-in-a-lunar-eclipse`
- **Topic (Wikipedia):** Lunar eclipse · **Category:** Space
- **Title:** Why does the Moon turn red in a lunar eclipse?
- **Meta description (152 chars):** Earth blocks direct sunlight, but its air bends reddish light into the shadow. NASA compares the result to every sunrise and sunset falling on the Moon.

## Short answer

During a total lunar eclipse, Earth blocks direct sunlight from the Moon. Some sunlight still passes through Earth's atmosphere, which scatters away blue light and bends the remaining reddish light into the shadow. That light gives the Moon its red or orange glow.

## Body

A total lunar eclipse happens when the Moon moves into the umbra, the dark inner part of Earth's shadow. If Earth had no air, the Moon would almost vanish. Instead, a thin ring of atmosphere around the planet lets some sunlight through.

Air scatters blue light more strongly than red, the same reason sunsets look red. The light that makes it through and bends into the shadow is mostly red and orange.

The exact shade changes from one eclipse to the next. It depends on how much dust, cloud or volcanic haze is in Earth's atmosphere at the time.

## Interactive visual spec

Side view of Sun, Earth and Moon, not to scale. Earth has a visible thin atmosphere ring. Rays from the Sun pass through the ring and bend into the umbra. The Moon on the right changes colour by state.

| Control | What changes | Note shown |
| --- | --- | --- |
| No air | Atmosphere ring removed; Moon in umbra is nearly black | "Without air, almost no sunlight would reach the Moon." |
| Clear air | Red-orange rays fill the umbra; Moon glows copper | "Air scatters blue away and bends red light into the shadow." |
| Hazy air | Rays dimmer; Moon darker red | "Dust and haze change how bright and how red the Moon looks." |
| Penumbra only | Moon in outer shadow; only slightly dimmed, not red | "In the outer shadow, part of the Sun is still visible from the Moon." |

Label "Not to scale" on the diagram. Shadow names (umbra, penumbra) appear as text labels.

## Did you know?

- NASA describes the red light on an eclipsed Moon as all of Earth's sunrises and sunsets projected onto it at once.

## Common mistakes

- **"A blood moon is a different kind of moon."** It is an ordinary full Moon inside Earth's umbra.
- **"The Moon disappears in a lunar eclipse."** It usually stays visible because Earth's atmosphere lights the shadow.

## FAQ

- **Why is it called a blood moon?** It is a popular name for the red colour of a totally eclipsed Moon.
- **Why does a penumbral eclipse not turn the Moon red?** The Moon is only in the outer shadow, so it still gets direct sunlight from part of the Sun.

## Sources (opened 26 Dec 2026)

| Source | Supports |
| --- | --- |
| NASA Science, "Eclipses and the Moon" https://science.nasa.gov/moon/eclipses/ (updated 17 Dec 2026) | Blue scatters, reddish light reaches the Moon; "sunrises and sunsets" comparison; more dust or clouds make it redder; umbra and penumbra definitions; penumbral eclipse |
| NASA JPL blog, "Red, Red Moon and Other Lunar Eclipse Phenomena", D. Diner, 20 Dec 2010 https://www.jpl.nasa.gov/blog/2010/12/red-red-moon-and-other-lunar-eclipse-phenomena | Atmosphere refracts and scatters light into the shadow; colour depends on particles in the atmosphere; high volcanic aerosols can deepen the red |

Note for reviewer: NASA Science says more dust makes the Moon redder, while the JPL post says low-level pollution tends to mute the colour. The draft avoids a direction claim and says the shade "depends on" atmospheric conditions.

## Proposed `guides.ts` entry

```ts
{
  slug: "why-is-the-moon-red-in-a-lunar-eclipse",
  topic: "Lunar eclipse",
  category: "Space",
  title: "Why does the Moon turn red in a lunar eclipse?",
  answer:
    "During a total lunar eclipse, Earth blocks direct sunlight from the Moon. Earth's atmosphere scatters away blue light and bends the remaining reddish light into the shadow, giving the Moon a red or orange glow.",
  body: "If Earth had no air, the eclipsed Moon would almost vanish. Air scatters blue light more strongly than red, the same reason sunsets look red. The exact shade depends on how much dust, cloud or volcanic haze is in the atmosphere at the time.",
  facts: [
    "NASA describes the red light on an eclipsed Moon as all of Earth's sunrises and sunsets projected onto it at once.",
  ],
  source: "https://science.nasa.gov/moon/eclipses/",
  publisher: "NASA Science",
  controls: ["No air", "Clear air", "Hazy air", "Penumbra only"],
  notes: [
    "Without air, almost no sunlight would reach the Moon.",
    "Air scatters blue away and bends red light into the shadow.",
    "Dust and haze change how bright and how red the Moon looks.",
    "In the outer shadow, part of the Sun is still visible from the Moon.",
  ],
  links: ["solar-vs-lunar-eclipses", "why-is-the-sky-blue", "why-not-a-solar-eclipse-every-month"],
}
```

## Reviewer checklist

- [ ] "No air" state labelled as a thought experiment
- [ ] Bending angle in the diagram exaggerated and labelled "not to scale"
- [ ] Do not add a specific upcoming eclipse date unless checked against NASA's eclipse catalogue
