# Draft visual guides (not published)

Five drafts for review. None is in `src/field/guides.ts`, so none is routed, prerendered or listed in the sitemap.

| # | Draft | Cluster | Target phrases (rows in 03) | Concept sketch |
| --- | --- | --- | --- | --- |
| 1 | [Why is the ocean blue if water is clear?](01-why-is-the-ocean-blue.md) | A. Light | 1, 2, 4 | [svg](01-why-is-the-ocean-blue.svg) |
| 2 | [Why does the Moon turn red in a lunar eclipse?](02-why-is-the-moon-red-in-a-lunar-eclipse.md) | B. Moon | 19, 20 | [svg](02-why-is-the-moon-red-in-a-lunar-eclipse.svg) |
| 3 | [Why does the Moon look bigger near the horizon?](03-why-does-the-moon-look-bigger-on-the-horizon.md) | B. Moon | 25, 26 | [svg](03-why-does-the-moon-look-bigger-on-the-horizon.svg) |
| 4 | [Why do stars twinkle but planets don't?](04-why-do-stars-twinkle-but-planets-dont.md) | C. Sky | 32, 33 | [svg](04-why-do-stars-twinkle-but-planets-dont.svg) |
| 5 | [Why are days shorter in winter?](05-why-are-days-shorter-in-winter.md) | D. Earth | 37, 38, 39, 46 | [svg](05-why-are-days-shorter-in-winter.svg) |

## Each draft contains

- Proposed slug, title, meta description and short answer
- Body text (2–4 sentences per paragraph)
- Interactive visual spec: controls, states and the note shown for each state
- "Did you know?" items with one fact each
- A common-mistakes section and FAQ for real query variants
- Sources, each opened and read on 26 Dec 2026, with the claims it supports
- A proposed `guides.ts` entry in the existing shape
- A reviewer checklist

## Publishing steps (after sign-off)

1. Add the entry to `src/field/guides.ts`, the diagram to `Diagram.tsx` and the cover to `Art.tsx`.
2. Check controls and text on a phone.
3. `npm run build` then `node scripts/check-guides.mjs`.
4. Confirm the new URL appears on `/featured` and in the sitemap of the production build only after merge.
