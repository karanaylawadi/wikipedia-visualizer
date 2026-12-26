# Draft 4 — Why do stars twinkle but planets don't?

Status: draft, not published. Reviewer: Karan.

- **Slug:** `why-do-stars-twinkle-but-planets-dont`
- **Topic (Wikipedia):** Twinkling · **Category:** Space
- **Title:** Why do stars twinkle but planets don't?
- **Meta description (158 chars):** Moving air bends starlight in tiny, shifting ways. A star is a single point, so it flickers. A planet is a small disk, and the flickers across it average out.

## Short answer

Starlight passes through moving pockets of air that bend it slightly in different directions. A star is so far away that it looks like a single point, so each bend makes it flicker. A planet looks like a tiny disk, and the flickers from different parts of the disk cancel out.

## Body

Wind stirs the atmosphere into pockets of warmer and cooler air. Each pocket bends light by a slightly different amount. Astronomers call the resulting flicker scintillation.

A star's light arrives as one thin thread, so every shift changes its brightness and position. A planet like Jupiter is wide enough that light from its edges is bent in opposite directions at once. The changes average out and it shines steadily.

The rule has exceptions. Near the horizon, light crosses much more air, so even planets can twinkle. Different colours bend by slightly different amounts, which is why a low star can flash red and blue.

## Interactive visual spec

A column of atmosphere drawn as drifting translucent cells. Above it, a point star on the left and a small planet disk on the right. Rays pass through the cells to an eye at the bottom. Below the eye, a live brightness trace for each object.

| Control | What changes | Note shown |
| --- | --- | --- |
| Still air | Cells stop; both traces flat | "Without moving air, nothing would twinkle." |
| Windy night | Cells drift; star trace jumps, planet trace nearly flat | "Many rays from a disk average out. One ray from a point does not." |
| Near horizon | Path through air lengthens; planet trace starts to wobble; star shows colour flashes | "Low in the sky, light crosses far more air." |
| Above the air | Viewer moves above atmosphere; both traces flat | "Space telescopes see no twinkling at all." **[check: source for this sentence]** |

Animation respects `prefers-reduced-motion`: show static before/after traces instead.

## Did you know?

- Large ground telescopes measure twinkling as it happens and bend a flexible mirror to cancel it, a technique called adaptive optics.

## Common mistakes

- **"Stars twinkle because they are burning or flickering."** The flicker happens in our air, not in the star.
- **"Planets never twinkle."** Low on the horizon they can.

## FAQ

- **Why do stars twinkle (class 10 answer)?** Light from a star is refracted again and again by layers of air with changing density. Because a star is a point source, these changes make its brightness and position flicker. Planets are extended sources, so the changes average out.
- **Why do stars twinkle red and blue?** Air bends different colours by slightly different amounts, so a star near the horizon can flash colours.

## Sources (opened 26 Dec 2026)

| Source | Supports |
| --- | --- |
| Scientific American, "What Makes Stars Twinkle?", Phil Plait, 16 May 2025 https://www.scientificamerican.com/article/what-makes-stars-twinkle/ | Scintillation; wind-stirred parcels of air; shifts of a few arcseconds; stronger near horizon; colour flashes; planets several dozen arcseconds wide; adaptive optics with deformable mirrors |
| EarthSky, "Why do stars twinkle, but planets don't?", Deborah Byrd, 28 Jun 2026 https://earthsky.org/astronomy-essentials/why-dont-planets-twinkle-as-stars-do/ | Stars are pinpoints; light from opposite edges of a planet's disk cancels; planets may twinkle low in the sky |

## Proposed `guides.ts` entry

```ts
{
  slug: "why-do-stars-twinkle-but-planets-dont",
  topic: "Twinkling",
  category: "Space",
  title: "Why do stars twinkle but planets don't?",
  answer:
    "Starlight passes through moving pockets of air that bend it slightly in different directions. A star looks like a single point, so each bend makes it flicker. A planet looks like a tiny disk, and the flickers from different parts of the disk cancel out.",
  body: "Astronomers call the flicker scintillation. Light from opposite edges of a planet like Jupiter is bent in opposite directions at once, so the changes average out. Near the horizon light crosses much more air, so even planets can twinkle and low stars can flash red and blue.",
  facts: [
    "Large ground telescopes measure twinkling as it happens and bend a flexible mirror to cancel it, a technique called adaptive optics.",
  ],
  source: "https://www.scientificamerican.com/article/what-makes-stars-twinkle/",
  publisher: "Scientific American",
  controls: ["Still air", "Windy night", "Near horizon", "Above the air"],
  notes: [
    "Without moving air, nothing would twinkle.",
    "Many rays from a disk average out. One ray from a point does not.",
    "Low in the sky, light crosses far more air.",
    "Space telescopes see no twinkling at all.",
  ],
  links: ["why-does-the-moon-look-bigger-on-the-horizon", "why-is-the-sky-blue", "why-does-the-moon-change-shape"],
}
```

## Reviewer checklist

- [ ] **[check]** item resolved or "Above the air" note reworded
- [ ] Class-10 FAQ wording reviewed for accuracy against NCERT phrasing (no copying)
- [ ] Reduced-motion fallback verified
