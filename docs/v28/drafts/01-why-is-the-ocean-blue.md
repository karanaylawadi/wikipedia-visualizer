# Draft 1 — Why is the ocean blue if water is clear?

Status: draft, not published. Reviewer: Karan.

- **Slug:** `why-is-the-ocean-blue`
- **Topic (Wikipedia):** Color of water · **Category:** Ocean
- **Title:** Why is the ocean blue if water is clear?
- **Meta description (149 chars):** Water absorbs red light and lets blue through. A glass is too shallow to show it, but metres of seawater filter out enough red to turn the view blue.

## Short answer

Water absorbs red light a little more than blue light. In a glass the effect is too small to see. Through many metres of ocean, most of the red is gone and the light that comes back to you is blue.

## Body

Sunlight carries every colour. As it travels down through seawater, the water soaks up the red end of the spectrum first. What survives the trip down and back up is mostly blue.

The surface does reflect some sky, which is why the sea looks grey on an overcast day. But the deep blue of open water comes from the water itself, not from the sky above it.

Other things in the water change the colour. Floating sediment and particles can turn the sea green, red or brown near coasts and river mouths.

## Interactive visual spec

A tall cutaway of water with a beam of white light entering from the top. A colour bar beside the beam shows how much red, green and blue remains at each depth. A small glass of water sits at the left for comparison.

| Control | What changes | Note shown |
| --- | --- | --- |
| Glass | Beam passes through a few centimetres; colour bar stays almost white | "A glass is too thin for water to remove much red." |
| 10 m | Red band visibly shorter | "Red fades first as light goes deeper." |
| 100 m | Only blue and a little green remain | "By now most of the red light is gone." |
| Coastal water | Particles appear; returned light shifts green-brown | "Sediment and particles bounce light back in other colours." |

Accessibility: each state also changes a text label ("Light remaining: mostly blue"). Colour bar has a text legend; no meaning is carried by colour alone.

## Did you know?

- Hardly any sunlight reaches below about 200 metres (656 feet) of ocean, and none reaches below about 1,000 metres (3,280 feet).

## Common mistakes

- **"The ocean is blue because it reflects the sky."** Reflection matters at the surface, but water filters colour on its own.
- **"Water is perfectly clear."** It is very nearly clear in small amounts. The tint only builds up over long distances.

## FAQ (real autocomplete variants)

- **Why is the ocean blue but a glass of water is clear?** Light crosses only a few centimetres of water in a glass. That is far too little water to remove a visible amount of red. **[check: confirm wording against NASA Ocean Color PDF before publishing]**
- **Why is some sea water green?** Particles and sediment in the water can give it green, red or other hues.

## Sources (opened 26 Dec 2026)

| Source | Supports |
| --- | --- |
| NOAA National Ocean Service, "Why is the ocean blue?" https://oceanservice.noaa.gov/facts/oceanblue.html (last updated 23 Sep 2026) | Water absorbs red and leaves blue; sediments and particles give green, red or other hues; little light below 656 ft and none below 3,280 ft |
| NASA Ocean Color, "Blue, Bluer, Bluest Ocean" https://oceancolor.gsfc.nasa.gov/outreach/ocsciencefocus/BlueBluerBluestOcean.pdf | Water preferentially absorbs red, and to a lesser extent yellow and green **[check: located by search, PDF not yet read in full]** |

## Proposed `guides.ts` entry

```ts
{
  slug: "why-is-the-ocean-blue",
  topic: "Color of water",
  category: "Ocean",
  title: "Why is the ocean blue if water is clear?",
  answer:
    "Water absorbs red light a little more than blue light. In a glass the effect is too small to see. Through many metres of ocean, most of the red is gone and the light that comes back to you is blue.",
  body: "Sunlight carries every colour. As it travels down through seawater, the water soaks up the red end of the spectrum first. The surface reflects some sky, but the deep blue of open water comes from the water itself. Sediment and particles can turn coastal water green or brown.",
  facts: [
    "Hardly any sunlight reaches below about 200 metres of ocean, and none reaches below about 1,000 metres.",
  ],
  source: "https://oceanservice.noaa.gov/facts/oceanblue.html",
  publisher: "NOAA Ocean Service",
  controls: ["Glass", "10 m", "100 m", "Coastal water"],
  notes: [
    "A glass is too thin for water to remove much red.",
    "Red fades first as light goes deeper.",
    "By now most of the red light is gone.",
    "Sediment and particles bounce light back in other colours.",
  ],
  links: ["why-is-the-sky-blue", "why-are-clouds-white", "spring-tides-vs-neap-tides"], // slugs, see audit item 7
}
```

## Reviewer checklist

- [ ] Both **[check]** items resolved
- [ ] Depth stages in the visual are labelled as illustrative, not measured spectra
- [ ] Controls usable at 375 px width
- [ ] Links to sky-blue explain the different reason for blue (scattering vs absorption)
