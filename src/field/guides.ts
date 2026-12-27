import batch01Guides from "./batch01Guides.json" with { type: "json" };
import type { GuideWithVisual } from "./visuals/types";

export const origin = "https://www.visualizer.wiki";
const legacyGuides: GuideWithVisual[] = [
  {
    slug: "why-is-the-sky-blue",
    topic: "Sky",
    category: "Light",
    title: "Why is the sky blue?",
    answer:
      "Air molecules scatter blue light more strongly than red light. Look away from the Sun and some of that scattered blue light reaches your eyes from every direction.",
    body: "Sunlight contains many colors. When the Sun is low, its light travels through a longer stretch of air to reach you. Much of the blue has scattered away before the direct beam arrives. The light left in that beam looks warmer.",
    facts: [
      "The blue sky and a red sunset are two views of the same scattering process.",
      "From the Moon, the daytime sky looks black because there is almost no atmosphere to scatter sunlight.",
    ],
    source: "https://spaceplace.nasa.gov/blue-sky/en/",
    publisher: "NASA Space Place",
    controls: ["Midday", "Sunset"],
    notes: [
      "A shorter route through air leaves most colors in the direct beam.",
      "The longer route scatters more blue out of the direct beam.",
    ],
    links: [6, 5, 8, 3],
  },
  {
    slug: "why-does-the-moon-change-shape",
    topic: "Lunar phase",
    category: "Space",
    title: "Why does the Moon change shape?",
    answer:
      "The Sun always lights about half the Moon, except during an eclipse. As the Moon circles Earth, we see a different fraction of that bright half.",
    body: "Hold a ball at arm’s length beside a lamp. Turn slowly with the ball and watch the bright patch grow and shrink. The lamp stays on the whole time. Your changing view creates the phases.",
    facts: [
      "A quarter Moon looks half lit. The word “quarter” describes how far it has traveled through its cycle.",
      "The cycle from one new moon to the next takes about 29.5 days.",
    ],
    source: "https://science.nasa.gov/moon/moon-phases/",
    publisher: "NASA Science",
    controls: ["New", "First quarter", "Full", "Last quarter"],
    notes: [
      "The lit side faces away from us.",
      "Half the visible disk is bright and the lit portion is growing.",
      "We see nearly the entire sunlit side.",
      "Half the disk is bright and the lit portion is shrinking.",
    ],
    links: [4, 2, 7],
  },
  {
    slug: "spring-tides-vs-neap-tides",
    topic: "Tide",
    category: "Ocean",
    title: "Spring tides vs. neap tides",
    answer:
      "Spring tides have a bigger gap between high and low water. Neap tides have a smaller one. The difference comes from how the Moon and Sun line up with Earth.",
    body: "Around new and full moons, the tidal effects of the Moon and Sun reinforce each other. At first and last quarter they partly cancel. The shape of a bay and the depth of the water also affect what you see at a particular beach.",
    facts: [
      "Spring tides happen in every season.",
      "It takes about a week to go from spring tides to neap tides.",
    ],
    source: "https://oceanservice.noaa.gov/facts/springtide.html",
    publisher: "NOAA Ocean Service",
    controls: ["Spring", "Neap"],
    notes: [
      "Around new and full moon, high water rises higher and low water falls lower.",
      "Near a quarter moon, both levels move closer to the average.",
    ],
    links: [1, 3, 8],
  },
  {
    slug: "what-causes-the-seasons",
    topic: "Season",
    category: "Earth",
    title: "What causes the seasons?",
    answer:
      "Earth spins on a tilted axis. As Earth travels around the Sun, each hemisphere takes a turn leaning toward the light. That side gets longer days and more direct sunlight.",
    body: "Shine a flashlight straight down on a table. Now tilt it. The spot spreads out, so each part of the table gets less light. Winter sunshine hits the ground at a shallower angle in much the same way.",
    facts: [
      "Earth is closest to the Sun in early January, during winter in the Northern Hemisphere.",
      "When Canada has its longest day, Australia has its shortest.",
    ],
    source: "https://spaceplace.nasa.gov/seasons/en/",
    publisher: "NASA Space Place",
    controls: ["June", "December"],
    notes: [
      "At the June solstice the Northern Hemisphere leans toward the Sun.",
      "At the December solstice the Southern Hemisphere leans toward the Sun.",
    ],
    links: [0, 4],
  },
  {
    slug: "why-not-a-solar-eclipse-every-month",
    topic: "Solar eclipse",
    category: "Space",
    title: "Why isn’t there a solar eclipse every month?",
    answer:
      "The Moon usually passes a little above or below the Sun in our sky at new moon. Its orbit tilts about five degrees relative to Earth’s path around the Sun.",
    body: "Picture two hoops crossing at an angle. There are just two points where the hoops meet. For a solar eclipse, the new moon must pass near one of those crossings so that its shadow reaches Earth.",
    facts: [
      "A solar eclipse can only happen at new moon.",
      "A lunar eclipse can only happen at full moon.",
    ],
    source: "https://science.nasa.gov/moon/eclipses/",
    publisher: "NASA Science",
    controls: ["Usual new moon", "Eclipse"],
    notes: [
      "The Moon’s shadow misses Earth. The offset is exaggerated here.",
      "With the three bodies lined up, the Moon casts a shadow on Earth.",
    ],
    links: [1, 3, 7],
  },
  {
    slug: "how-do-double-rainbows-form",
    topic: "Rainbow",
    category: "Light",
    title: "How do double rainbows form?",
    answer:
      "Some sunlight bounces twice inside raindrops before coming back toward you. That extra reflection creates a second, fainter arc with its colors in reverse order.",
    body: "A drop bends incoming sunlight by a slightly different amount for each color. One internal reflection sends a bright arc back toward you. Light that takes a second bounce reaches you at a wider angle, so the second bow appears outside the first.",
    facts: [
      "Red sits on the outside of the primary bow and the inside of the secondary bow.",
      "The strip of sky between the arcs often looks darker than the sky on either side.",
    ],
    source:
      "https://weather.metoffice.gov.uk/learn-about/weather/optical-effects/rainbows",
    publisher: "Met Office",
    controls: ["One reflection", "Two reflections"],
    notes: [
      "The inner bow has red along its outer edge.",
      "Compare the red edges. They face each other across the darker band.",
    ],
    links: [0, 2],
  },
  {
    slug: "why-are-clouds-white",
    topic: "Cloud",
    category: "Light",
    title: "Why are clouds white — or grey?",
    answer:
      "Tiny water droplets in clouds scatter the colours of sunlight about equally, so the scattered light looks white. A thick cloud can look grey from below because less light reaches its base.",
    body: "Imagine looking up at two clouds under the same midday Sun. Light can travel through the thinner one more easily. In a thicker cloud, repeated scattering sends much of the incoming light back upward or sideways, leaving the underside dimmer. Cloud thickness and lighting both affect how bright a cloud appears.",
    facts: [
      "The particles in a cloud are much larger than the air molecules responsible for the blue sky.",
      "At sunset, clouds can look orange or red because they receive sunlight that has already lost much of its blue light.",
    ],
    source: "https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/clouds/why-are-clouds-white",
    publisher: "Met Office",
    controls: ["Thin cloud", "Thick cloud"],
    notes: [
      "More light escapes from the base, making the underside brighter.",
      "More light is scattered back or sideways; less escapes from the base, which looks darker.",
    ],
    links: [0, 5],
  },
  {
    slug: "solar-vs-lunar-eclipses",
    topic: "Lunar eclipse",
    category: "Space",
    title: "How are solar and lunar eclipses different?",
    answer:
      "In a solar eclipse, the Moon blocks sunlight from reaching part of Earth. In a lunar eclipse, Earth blocks direct sunlight from reaching the Moon. The difference is which body sits in the middle.",
    body: "Imagine a lamp and two balls in a straight line. Switch the order of the balls to change which one lies in shadow. A solar eclipse requires a new Moon; a lunar eclipse requires a full Moon. Most months the Moon passes above or below the alignment because its orbit is tilted.",
    facts: [
      "A lunar eclipse can be seen from places on Earth where the Moon is above the horizon.",
      "During a total lunar eclipse, some sunlight filtered through Earth’s atmosphere illuminates the Moon with a reddish glow.",
    ],
    source: "https://science.nasa.gov/moon/eclipses/",
    publisher: "NASA Science",
    controls: ["Solar eclipse", "Lunar eclipse"],
    notes: [
      "The Moon is in the middle. Its narrow dark shadow reaches a small part of Earth.",
      "Earth is in the middle. The Moon moves through Earth’s much wider shadow.",
    ],
    links: [4, 1, 0],
  },
  {
    slug: "why-is-the-ocean-blue",
    topic: "Ocean",
    category: "Ocean",
    title: "Why is the ocean blue?",
    answer:
      "Water absorbs red and orange wavelengths of sunlight more readily than blue wavelengths. Blue light can travel farther through clear water and some returns toward our eyes, giving the ocean its familiar colour.",
    body: "Imagine looking through a thin layer of clear water, then through a much longer column of the same water. The longer path removes more warm-coloured light. The ocean is not simply a mirror of the sky: water itself changes the mixture of light you see. Suspended particles and sediments can also make seawater appear green, brown or other colours.",
    facts: [
      "Most sunlight is lost within the upper 200 metres of the ocean; the deepest ocean has no sunlight.",
      "The colour of the sea depends on what is in the water as well as the light reaching it.",
    ],
    source: "https://oceanservice.noaa.gov/facts/oceanblue.html",
    publisher: "NOAA Ocean Service",
    controls: ["Short water path", "Long water path"],
    notes: [
      "Both red and blue light remain after a short path through clear water.",
      "Over a longer path, red light is reduced more strongly than blue light. Eventually both fade.",
    ],
    links: [0, 6, 2],
  },
];
export const guides: GuideWithVisual[] = [
  ...legacyGuides,
  ...(batch01Guides as GuideWithVisual[]),
];
export type Guide = GuideWithVisual;
// Match complete guide aliases, not partial or fuzzy queries. Normalize both
// sides so a question typed without punctuation reaches its original guide.
function normalizeGuideTerm(term: string) {
  return term
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[-_–—.]+/g, " ")
    .replace(/[?!]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
export function findGuide(term: string) {
  const key = normalizeGuideTerm(term.trim());
  if (!key) return undefined;
  return guides.find((g) =>
    [g.title, g.topic, g.slug].some((s) => normalizeGuideTerm(s) === key),
  );
}
export function destination(term: string) {
  const g = findGuide(term);
  return g
    ? "/guide/" + g.slug
    : "/results?topic=" + encodeURIComponent(term.trim());
}
