# Draft 3 — Why does the Moon look bigger near the horizon?

Status: draft, not published. Reviewer: Karan.

- **Slug:** `why-does-the-moon-look-bigger-on-the-horizon`
- **Topic (Wikipedia):** Moon illusion · **Category:** Space
- **Title:** Why does the Moon look bigger near the horizon?
- **Meta description (155 chars):** The rising Moon is the same width as the Moon overhead. Photos prove it. The size jump happens in your brain, and scientists still argue about exactly why.

## Short answer

It does not get bigger. Photos taken with the same zoom show the Moon is the same width near the horizon and high in the sky. The difference is an illusion created by how your brain judges size, and there is still no complete explanation for it.

## Body

The Moon illusion is easy to test. Hold your little fingernail at arm's length against the rising Moon, then repeat a few hours later when it is high. It covers the same amount of sky both times.

Scientists have proposed several reasons. Trees and buildings near the horizon may make the Moon seem far away and therefore large. Your brain may also treat the sky as a flattened dome. NASA notes that none of these ideas fully explains the effect.

The atmosphere does change two real things near the horizon. It can squash the Moon slightly from top to bottom, and it makes the Moon look more yellow or orange.

## Interactive visual spec

Two side-by-side scenes of the same night sky: Moon on the horizon behind a skyline, and Moon high overhead. A draggable "fingernail" circle can be moved onto each Moon.

| Control | What changes | Note shown |
| --- | --- | --- |
| What you see | Horizon Moon drawn larger, warmer colour; overhead Moon smaller, white | "This is how many people describe it." |
| Measure it | Both Moons drawn at true equal size; fingernail circle covers both exactly | "Measured, the two are the same width." |
| Remove skyline | Horizon Moon on a blank horizon, same size | "Scientists still debate how much the foreground matters." |
| Atmosphere | Horizon Moon slightly squashed vertically, orange tint | "Air near the horizon flattens and tints the Moon a little." |

## Did you know?

- A fingernail held at arm's length covers the rising Moon and the overhead Moon equally, which you can check on any clear night.

## Common mistakes

- **"The Moon is closer when it rises."** It is not. The illusion appears every night, whatever the Moon's distance.
- **"The atmosphere magnifies it."** The atmosphere slightly flattens the Moon. It does not make it wider.
- **"Giant Moon photos prove it is bigger."** Those photos use long zoom lenses on distant foreground objects.

## FAQ

- **Why is the Moon orange tonight?** Near the horizon its light passes through more air, which makes it look more yellow or orange.
- **Is a supermoon the same thing?** No. A supermoon is a real, small change in size from the Moon's distance. The horizon illusion is perceived only. (Link to future supermoon guide.)

## Sources (opened 26 Dec 2026)

| Source | Supports |
| --- | --- |
| NASA Science, "The Moon Illusion: Why Does the Moon Look So Big Sometimes?" https://science.nasa.gov/solar-system/moon/the-moon-illusion-why-does-the-moon-look-so-big-sometimes/ (updated 13 Feb 2025) | Same width in photos; no rock-solid explanation; Ponzo and foreground ideas incomplete; fingernail and same-zoom photo tests; slight vertical squash from refraction; more yellow or orange near horizon; zoom-lens photos |

**[check]** Add a second independent source before publishing, for example the Scientific American explainer on the Moon illusion (located by search, not yet read).

## Proposed `guides.ts` entry

```ts
{
  slug: "why-does-the-moon-look-bigger-on-the-horizon",
  topic: "Moon illusion",
  category: "Space",
  title: "Why does the Moon look bigger near the horizon?",
  answer:
    "It does not get bigger. Photos taken with the same zoom show the Moon is the same width near the horizon and high in the sky. The difference is an illusion created by how your brain judges size, and there is still no complete explanation for it.",
  body: "Hold your little fingernail at arm's length against the rising Moon, then again when it is high. It covers the same amount of sky both times. Near the horizon the atmosphere slightly squashes the Moon and tints it orange, but it does not make it wider.",
  facts: [
    "A fingernail held at arm's length covers the rising Moon and the overhead Moon equally.",
  ],
  source: "https://science.nasa.gov/solar-system/moon/the-moon-illusion-why-does-the-moon-look-so-big-sometimes/",
  publisher: "NASA Science",
  controls: ["What you see", "Measure it", "Remove skyline", "Atmosphere"],
  notes: [
    "This is how many people describe it.",
    "Measured, the two are the same width.",
    "Scientists still debate how much the foreground matters.",
    "Air near the horizon flattens and tints the Moon a little.",
  ],
  links: ["why-does-the-moon-change-shape", "why-do-stars-twinkle-but-planets-dont", "why-is-the-sky-blue"],
}
```

## Reviewer checklist

- [ ] Second source added
- [ ] "What you see" state clearly labelled as perception, so the page never shows a false size as fact
- [ ] Fingernail drag works by touch and has a keyboard alternative
