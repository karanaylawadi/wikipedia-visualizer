import type { GuideWithVisual, VisualSpec } from "./visuals/types";

export const origin = "https://www.visualizer.wiki";
const legacyGuides: GuideWithVisual[] = [
  {
    slug: "why-is-the-sky-blue",
    topic: "Sky",
    category: "Light",
    title: "Why is the sky blue?",
    answer: "Air molecules scatter blue light more strongly than red light. Look away from the Sun and some of that scattered blue light reaches your eyes from every direction.",
    body: "This effect is called Rayleigh scattering, after the physicist Lord Rayleigh (John William Strutt). The shorter a color's wavelength, the more the air scatters it. Blue and violet have the shortest wavelengths, and red has the longest.\n\nSunlight contains many colors. When the Sun is low, its light travels through a longer stretch of air to reach you. Much of the blue has scattered away before the direct beam arrives. The light left in that beam looks warmer.",
    paragraphs: [
      "This effect is called Rayleigh scattering, after the physicist Lord Rayleigh (John William Strutt). The shorter a color's wavelength, the more the air scatters it. Blue and violet have the shortest wavelengths, and red has the longest.",
      "Sunlight contains many colors. When the Sun is low, its light travels through a longer stretch of air to reach you. Much of the blue has scattered away before the direct beam arrives. The light left in that beam looks warmer."
    ],
    facts: [
      "The blue sky and a red sunset are two views of the same scattering process.",
      "From the Moon, the daytime sky looks black because there is almost no atmosphere to scatter sunlight."
    ],
    factItems: [
      {
        "text": "The blue sky and a red sunset are two views of the same scattering process.",
        "source": 0
      },
      {
        "text": "From the Moon, the daytime sky looks black because there is almost no atmosphere to scatter sunlight.",
        "source": 1
      }
    ],
    faq: [
      {
        "q": "Why isn't the sky violet?",
        "a": "Violet scatters even more than blue, but sunlight reaching the atmosphere holds more blue than violet, and human eyes are more sensitive to blue. The mix looks blue to us.",
        "source": 1
      },
      {
        "q": "Why is the sky black on the Moon?",
        "a": "The Moon has almost no atmosphere, so sunlight is not scattered and the sky looks black even in daytime. On Earth, air scatters blue light toward you from every direction.",
        "source": 1
      },
      {
        "q": "Why are sunsets red and orange?",
        "a": "Low sunlight crosses far more air to reach you. Most of its blue scatters out of the beam on the way, so the light that arrives looks red and orange.",
        "source": 0
      }
    ],
    source: "https://spaceplace.nasa.gov/blue-sky/en/",
    publisher: "NASA Space Place",
    sources: [
      {
        "url": "https://spaceplace.nasa.gov/blue-sky/en/",
        "publisher": "NASA Space Place",
        "title": "Why Is the Sky Blue?"
      },
      {
        "url": "https://www.rmg.co.uk/stories/space-astronomy/why-sky-blue",
        "publisher": "Royal Observatory Greenwich",
        "title": "Why is the sky blue?"
      }
    ],
    altText: "Diagram comparing short and long paths of sunlight through Earth's atmosphere.",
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
    answer: "The Moon itself never changes shape. The Sun always lights half of it, and as the Moon circles Earth we see a different share of that lit half. Earth's shadow does not cause the phases.",
    body: "Hold a ball at arm's length beside a lamp. Turn slowly with the ball and watch the bright patch grow and shrink. The lamp stays on the whole time; only your view of the lit side changes.\n\nThe cycle has eight named phases: new Moon, waxing crescent, first quarter, waxing gibbous, full Moon, waning gibbous, third quarter and waning crescent. Waxing means the lit part is growing. Waning means it is shrinking.\n\nMany people think Earth's shadow makes the dark part of the Moon. In fact, Earth's shadow misses the Moon in most months and falls on it only during a lunar eclipse. The dark part of a crescent is simply the half of the Moon facing away from the Sun.\n\nThe phase also tells you when the Moon is up. A first-quarter Moon rises around noon and sets around midnight. A full Moon sits opposite the Sun, rising at sunset and setting at sunrise.",
    paragraphs: [
      "Hold a ball at arm's length beside a lamp. Turn slowly with the ball and watch the bright patch grow and shrink. The lamp stays on the whole time; only your view of the lit side changes.",
      "The cycle has eight named phases: new Moon, waxing crescent, first quarter, waxing gibbous, full Moon, waning gibbous, third quarter and waning crescent. Waxing means the lit part is growing. Waning means it is shrinking.",
      "Many people think Earth's shadow makes the dark part of the Moon. In fact, Earth's shadow misses the Moon in most months and falls on it only during a lunar eclipse. The dark part of a crescent is simply the half of the Moon facing away from the Sun.",
      "The phase also tells you when the Moon is up. A first-quarter Moon rises around noon and sets around midnight. A full Moon sits opposite the Sun, rising at sunset and setting at sunrise."
    ],
    facts: [
      "The Moon orbits Earth in about 27.3 days, but it takes about 29.5 days to go from one new Moon to the next.",
      "A quarter Moon looks half lit. The word \"quarter\" describes how far the Moon has traveled through its cycle.",
      "The Moon makes no light of its own. Moonlight is sunlight reflected off the Moon's surface."
    ],
    factItems: [
      {
        "headline": "Two different months",
        "text": "The Moon orbits Earth in about 27.3 days, but it takes about 29.5 days to go from one new Moon to the next.",
        "source": 0
      },
      {
        "headline": "A half-lit quarter",
        "text": "A quarter Moon looks half lit. The word \"quarter\" describes how far the Moon has traveled through its cycle.",
        "source": 0
      },
      {
        "headline": "Borrowed light",
        "text": "The Moon makes no light of its own. Moonlight is sunlight reflected off the Moon's surface.",
        "source": 1
      }
    ],
    faq: [
      {
        "q": "Does Earth's shadow cause the phases of the Moon?",
        "a": "No. Phases come from our changing view of the Moon's sunlit half. Earth's shadow reaches the Moon only during a lunar eclipse.",
        "source": 2
      },
      {
        "q": "What are the 8 phases of the Moon?",
        "a": "New Moon, waxing crescent, first quarter, waxing gibbous, full Moon, waning gibbous, third quarter and waning crescent.",
        "source": 1
      },
      {
        "q": "How long does the Moon take to go through all its phases?",
        "a": "About 29.5 days from one new Moon to the next. That is a little longer than the Moon's 27.3-day orbit around Earth.",
        "source": 0
      }
    ],
    commonMistake: "\"Earth's shadow makes the Moon's phases.\" Earth's shadow touches the Moon only during a lunar eclipse. A crescent's dark side is the Moon's own night side.",
    source: "https://science.nasa.gov/moon/moon-phases/",
    publisher: "NASA Science",
    sources: [
      {
        "url": "https://science.nasa.gov/moon/moon-phases/",
        "publisher": "NASA Science",
        "title": "Moon Phases"
      },
      {
        "url": "https://spaceplace.nasa.gov/moon-phases/",
        "publisher": "NASA Space Place",
        "title": "What Are the Moon's Phases?"
      },
      {
        "url": "https://openstax.org/books/astronomy/pages/4-5-phases-and-motions-of-the-moon",
        "publisher": "OpenStax Astronomy",
        "title": "Phases and Motions of the Moon"
      }
    ],
    altText: "Diagram showing the illuminated portions of the Moon seen during its main phases.",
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
    answer: "Spring tides have the biggest gap between high and low water, and neap tides have the smallest. Spring tides come near new and full Moon, when the Sun and Moon line up with Earth. Neap tides come near the quarter Moons, when the two pull at right angles.",
    body: "The Moon raises the main tide, and the Sun adds a smaller one, about half as large. Around new and full Moon the two line up, so their effects add together. High water rises higher and low water falls lower.\n\nAbout seven days later, the Sun and Moon sit at right angles to each other as seen from Earth. The solar tide then partly cancels the lunar tide, giving moderate neap tides around the first and third quarter Moon.\n\nThe name has nothing to do with the season. \"Spring\" comes from the idea of the tide springing forth, and spring tides happen twice every lunar month all year round.\n\nDistance changes the size of tides too. The Moon's distance from Earth varies by about 31,000 miles over a month, and tidal ranges are above average when it is closest. Earth is also closest to the Sun around 2 January, which slightly enlarges the range. The shape of a bay and the depth of the water also affect what you see at a particular beach.",
    paragraphs: [
      "The Moon raises the main tide, and the Sun adds a smaller one, about half as large. Around new and full Moon the two line up, so their effects add together. High water rises higher and low water falls lower.",
      "About seven days later, the Sun and Moon sit at right angles to each other as seen from Earth. The solar tide then partly cancels the lunar tide, giving moderate neap tides around the first and third quarter Moon.",
      "The name has nothing to do with the season. \"Spring\" comes from the idea of the tide springing forth, and spring tides happen twice every lunar month all year round.",
      "Distance changes the size of tides too. The Moon's distance from Earth varies by about 31,000 miles over a month, and tidal ranges are above average when it is closest. Earth is also closest to the Sun around 2 January, which slightly enlarges the range. The shape of a bay and the depth of the water also affect what you see at a particular beach."
    ],
    facts: [
      "Each lunar month has two sets of spring tides and two sets of neap tides.",
      "The Sun's tidal effect is about half the size of the Moon's.",
    ],
    factItems: [
      {
        "headline": "Two of each",
        "text": "Each lunar month has two sets of spring tides and two sets of neap tides.",
        "source": 1
      },
      {
        "headline": "Half as strong",
        "text": "The Sun's tidal effect is about half the size of the Moon's.",
        "source": 1
      }
    ],
    faq: [
      {
        "q": "Do spring tides only happen in spring?",
        "a": "No. The name comes from the tide \"springing forth\". Spring tides happen twice every lunar month in every season.",
        "source": 0
      },
      {
        "q": "When do neap tides happen?",
        "a": "Around the first and third quarter Moon, when the Moon looks half full and the Sun and Moon pull at right angles to each other.",
        "source": 0
      },
      {
        "q": "Why are some spring tides bigger than others?",
        "a": "Tidal ranges are larger than average when the Moon is closest to Earth in its orbit, and slightly larger again around early January, when Earth is closest to the Sun.",
        "source": 1
      }
    ],
    commonMistake: "\"Spring tides only happen in spring.\" They happen twice a month in every season.",
    source: "https://oceanservice.noaa.gov/facts/springtide.html",
    publisher: "NOAA Ocean Service",
    sources: [
      {
        "url": "https://oceanservice.noaa.gov/facts/springtide.html",
        "publisher": "NOAA Ocean Service",
        "title": "What are spring and neap tides?"
      },
      {
        "url": "https://oceanservice.noaa.gov/education/tutorial_tides/tides06_variations.html",
        "publisher": "NOAA Ocean Service",
        "title": "Tidal Variations: The Influence of Position and Distance"
      }
    ],
    altText: "Comparison of spring tides around aligned Moon phases and neap tides around quarter Moon phases.",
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
    answer: "Earth's axis is tilted about 23.5 degrees. As Earth orbits the Sun, each hemisphere takes a turn leaning toward the light, which gives it longer days and more direct sunlight. That is summer. Distance from the Sun is not the cause.",
    body: "Shine a flashlight straight down on a table, then tilt it. The spot spreads out, so each part of the table gets less light. Winter sunshine reaches the ground at a shallower angle in the same way, and the same beam can cover more than twice the area it covers in summer.\n\nDay length adds to the effect. In much of the United States the Sun stays up for about 15 hours in June and about 9 hours in December. Longer days and steeper sunlight together give summer its heat.\n\nDistance matters very little. Earth's distance from the Sun changes by only about 3 percent, and Earth is closest to the Sun in early January, during northern winter. If distance caused the seasons, both hemispheres would have summer at the same time; instead their seasons are opposite.\n\nThe tilt also sets the season markers. The solstices fall around 21 June and 21 December, and the equinoxes around 21 March and 21 September. The hottest northern weather usually comes in July and August, weeks after the June solstice.",
    paragraphs: [
      "Shine a flashlight straight down on a table, then tilt it. The spot spreads out, so each part of the table gets less light. Winter sunshine reaches the ground at a shallower angle in the same way, and the same beam can cover more than twice the area it covers in summer.",
      "Day length adds to the effect. In much of the United States the Sun stays up for about 15 hours in June and about 9 hours in December. Longer days and steeper sunlight together give summer its heat.",
      "Distance matters very little. Earth's distance from the Sun changes by only about 3 percent, and Earth is closest to the Sun in early January, during northern winter. If distance caused the seasons, both hemispheres would have summer at the same time; instead their seasons are opposite.",
      "The tilt also sets the season markers. The solstices fall around 21 June and 21 December, and the equinoxes around 21 March and 21 September. The hottest northern weather usually comes in July and August, weeks after the June solstice."
    ],
    facts: [
      "Earth is closest to the Sun in early January, during winter in the Northern Hemisphere.",
      "Each pole gets about six months of sunshine and six months of darkness every year."
    ],
    factItems: [
      {
        "headline": "Closest in January",
        "text": "Earth is closest to the Sun in early January, during winter in the Northern Hemisphere.",
        "source": 0
      },
      {
        "headline": "Six months of daylight",
        "text": "Each pole gets about six months of sunshine and six months of darkness every year.",
        "source": 1
      }
    ],
    faq: [
      {
        "q": "Is summer caused by Earth being closer to the Sun?",
        "a": "No. Earth's distance from the Sun varies by only about 3 percent, and Earth is closest in January, during northern winter.",
        "source": 1
      },
      {
        "q": "How much is Earth's axis tilted?",
        "a": "About 23.5 degrees. Because of that tilt, the noon Sun passes directly overhead at about 23 degrees north on the June solstice and 23 degrees south on the December solstice.",
        "source": 1
      },
      {
        "q": "Why are seasons weak near the equator?",
        "a": "Near the equator, days and nights each last about 12 hours all year, so the amount of daylight barely changes from month to month.",
        "source": 1
      }
    ],
    commonMistake: "\"Summer happens when Earth is closest to the Sun.\" Earth is closest in January, in the middle of northern winter. The tilt of the axis causes the seasons.",
    source: "https://spaceplace.nasa.gov/seasons/en/",
    publisher: "NASA Space Place",
    sources: [
      {
        "url": "https://spaceplace.nasa.gov/seasons/en/",
        "publisher": "NASA Space Place",
        "title": "What Causes the Seasons?"
      },
      {
        "url": "https://openstax.org/books/astronomy/pages/4-2-the-seasons",
        "publisher": "OpenStax Astronomy",
        "title": "The Seasons"
      }
    ],
    altText: "Diagram comparing Earth's tilt toward the Sun in June and December.",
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
    answer: "The Moon's orbit is tilted about 5 degrees to Earth's path around the Sun. At most new Moons, the Moon passes a little above or below the Sun in our sky, so its shadow misses Earth.",
    body: "Picture two hoops crossing at an angle. There are just two points where the hoops meet. For a solar eclipse, the new Moon must pass near one of those crossings so that its shadow reaches Earth.\n\nThe Sun lines up with those crossings twice a year. Astronomers call each window an eclipse season, and eclipses are possible only then. In all, the Sun, Earth and Moon line up well enough for an eclipse four to seven times a year.\n\nEven then, few people see a total solar eclipse. Totality is visible only along a narrow band, with a partial eclipse visible within about 3,000 kilometres on either side. At any one place, totality never lasts more than about 7 minutes.\n\nIf you do catch one, protect your eyes. While any part of the Sun's disk is uncovered, look only through safe eclipse glasses or watch a pinhole projection.",
    paragraphs: [
      "Picture two hoops crossing at an angle. There are just two points where the hoops meet. For a solar eclipse, the new Moon must pass near one of those crossings so that its shadow reaches Earth.",
      "The Sun lines up with those crossings twice a year. Astronomers call each window an eclipse season, and eclipses are possible only then. In all, the Sun, Earth and Moon line up well enough for an eclipse four to seven times a year.",
      "Even then, few people see a total solar eclipse. Totality is visible only along a narrow band, with a partial eclipse visible within about 3,000 kilometres on either side. At any one place, totality never lasts more than about 7 minutes.",
      "If you do catch one, protect your eyes. While any part of the Sun's disk is uncovered, look only through safe eclipse glasses or watch a pinhole projection."
    ],
    facts: [
      "A solar eclipse can only happen at new moon.",
      "A lunar eclipse can only happen at full moon.",
      "The Sun, Earth and Moon line up well enough for a solar or lunar eclipse four to seven times a year."
    ],
    factItems: [
      {
        "headline": "New Moon only",
        "text": "A solar eclipse can only happen at new moon.",
        "source": 0
      },
      {
        "headline": "Full Moon only",
        "text": "A lunar eclipse can only happen at full moon.",
        "source": 0
      },
      {
        "headline": "Four to seven a year",
        "text": "The Sun, Earth and Moon line up well enough for a solar or lunar eclipse four to seven times a year.",
        "source": 0
      }
    ],
    faq: [
      {
        "q": "How often do eclipses happen?",
        "a": "Four to seven times a year, the Sun, Earth and Moon line up closely enough for a solar or lunar eclipse.",
        "source": 0
      },
      {
        "q": "Why isn't there a lunar eclipse every full Moon?",
        "a": "The same 5-degree tilt. At most full Moons, the Moon passes above or below Earth's shadow.",
        "source": 0
      },
      {
        "q": "How long can a total solar eclipse last?",
        "a": "No more than about 7 minutes at any one place.",
        "source": 1
      }
    ],
    commonMistake: "\"The Moon orbits in the same flat plane as Earth.\" Its orbit is tilted about 5 degrees, which is why most new Moons pass without an eclipse.",
    source: "https://science.nasa.gov/moon/eclipses/",
    publisher: "NASA Science",
    sources: [
      {
        "url": "https://science.nasa.gov/moon/eclipses/",
        "publisher": "NASA Science",
        "title": "Eclipses and the Moon"
      },
      {
        "url": "https://openstax.org/books/astronomy/pages/4-7-eclipses-of-the-sun-and-moon",
        "publisher": "OpenStax Astronomy",
        "title": "Eclipses of the Sun and Moon"
      }
    ],
    altText: "Diagram comparing the usual offset of the Moon at new Moon with an eclipse alignment.",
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
    answer: "Some sunlight reflects twice inside raindrops before coming back toward you. That extra reflection makes a second, fainter bow outside the first, with its colors reversed: red on the inside edge and violet on the outside.",
    body: "Each raindrop bends sunlight as it enters, reflects it off the back of the drop and bends it again on the way out. Violet bends the most and red the least, so the colors fan apart. One reflection makes the bright primary bow, with red on top and violet underneath.\n\nSome light reflects a second time before it leaves the drop. That extra bounce flips the color order and sends the light out at a wider angle: about 50 degrees for red, compared with 42 degrees in the primary bow. So the secondary bow sits above the first.\n\nThe secondary bow is always fainter. Between the two arcs, the sky often looks darker. This strip is called Alexander's band, and it looks dark because the drops there send no sunlight toward you.\n\nYou need the Sun behind you and falling rain in front of you. When the Sun is high, only a small part of the arc shows above the horizon.",
    paragraphs: [
      "Each raindrop bends sunlight as it enters, reflects it off the back of the drop and bends it again on the way out. Violet bends the most and red the least, so the colors fan apart. One reflection makes the bright primary bow, with red on top and violet underneath.",
      "Some light reflects a second time before it leaves the drop. That extra bounce flips the color order and sends the light out at a wider angle: about 50 degrees for red, compared with 42 degrees in the primary bow. So the secondary bow sits above the first.",
      "The secondary bow is always fainter. Between the two arcs, the sky often looks darker. This strip is called Alexander's band, and it looks dark because the drops there send no sunlight toward you.",
      "You need the Sun behind you and falling rain in front of you. When the Sun is high, only a small part of the arc shows above the horizon."
    ],
    facts: [
      "Red sits on the outside of the primary bow and on the inside of the secondary bow, so the two red edges face each other across the dark band.",
      "A rainbow is a full circle. The ground usually hides the lower half, but the whole ring can sometimes be seen from an airplane."
    ],
    factItems: [
      {
        "headline": "Red edges face each other",
        "text": "Red sits on the outside of the primary bow and on the inside of the secondary bow, so the two red edges face each other across the dark band.",
        "source": 0
      },
      {
        "headline": "Really a circle",
        "text": "A rainbow is a full circle. The ground usually hides the lower half, but the whole ring can sometimes be seen from an airplane.",
        "source": 1
      }
    ],
    faq: [
      {
        "q": "What is the color order of a double rainbow?",
        "a": "The primary bow runs red, orange, yellow, green, blue, indigo and violet from the outside in. The secondary bow reverses that order, with violet on the outside.",
        "source": 0
      },
      {
        "q": "Why is the second rainbow upside down?",
        "a": "Its colors are reversed, not the arc itself. Light reflects twice inside each drop instead of once, and the extra reflection flips the color order.",
        "source": 1
      },
      {
        "q": "Why is the sky darker between the two bows?",
        "a": "That strip is Alexander's band. Raindrops in that part of the sky send no sunlight toward you, so it looks darker than the sky around it.",
        "source": 0
      },
      {
        "q": "Where do I look for a double rainbow?",
        "a": "Stand with the Sun behind you and rain in front of you. Look for the main bow first, then search above it for a fainter arc.",
        "source": 0
      }
    ],
    commonMistake: "\"The second bow is a reflection of the first.\" It is made by different sunlight that reflects twice inside the raindrops, which is why it appears at a wider angle.",
    source: "https://weather.metoffice.gov.uk/learn-about/weather/optical-effects/rainbows",
    publisher: "Met Office",
    sources: [
      {
        "url": "https://weather.metoffice.gov.uk/learn-about/weather/optical-effects/rainbows",
        "publisher": "Met Office",
        "title": "Rainbows: optical wonders"
      },
      {
        "url": "https://scijinks.gov/rainbow",
        "publisher": "NOAA SciJinks",
        "title": "What causes a rainbow?"
      }
    ],
    altText: "Diagram comparing one internal raindrop reflection with two reflections that form a double rainbow.",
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
    answer: "Tiny water droplets in clouds scatter the colours of sunlight about equally, so the scattered light looks white. A thick cloud can look grey from below because less light reaches its base.",
    body: "Cloud droplets and ice crystals are much larger than the air molecules that make the sky blue. Particles this size scatter every colour of sunlight about equally. Water also absorbs very little light, so the colours bouncing between droplets still add up to white.\n\nA grey cloud base comes from the same scattering. Inside a thick cloud, most of the scattered light heads upward or sideways, so little sunlight reaches the underside. The base is made of the same droplets as the bright top; it just receives less light.\n\nRain clouds look darker still. Just before rain, droplets near the base grow larger, and a deep rain cloud reflects or absorbs most sunlight before it reaches the bottom. That is why a heavy, dark cloud base often comes just before rain.\n\nAt sunset, sunlight crosses a long path through the air, which scatters much of its blue away. Clouds reflect the red and orange light that is left. Low clouds turn red before sunset, while high clouds catch the colour shortly after.",
    paragraphs: [
      "Cloud droplets and ice crystals are much larger than the air molecules that make the sky blue. Particles this size scatter every colour of sunlight about equally. Water also absorbs very little light, so the colours bouncing between droplets still add up to white.",
      "A grey cloud base comes from the same scattering. Inside a thick cloud, most of the scattered light heads upward or sideways, so little sunlight reaches the underside. The base is made of the same droplets as the bright top; it just receives less light.",
      "Rain clouds look darker still. Just before rain, droplets near the base grow larger, and a deep rain cloud reflects or absorbs most sunlight before it reaches the bottom. That is why a heavy, dark cloud base often comes just before rain.",
      "At sunset, sunlight crosses a long path through the air, which scatters much of its blue away. Clouds reflect the red and orange light that is left. Low clouds turn red before sunset, while high clouds catch the colour shortly after."
    ],
    facts: [
      "Clouds have no colour of their own at sunset. They reflect reddened sunlight, much like a red spotlight on a white sheet.",
      "Because Earth is curved, low clouds turn red before sunset and high clouds turn red shortly after it."
    ],
    factItems: [
      {
        "headline": "A spotlight on a sheet",
        "text": "Clouds have no colour of their own at sunset. They reflect reddened sunlight, much like a red spotlight on a white sheet.",
        "source": 1
      },
      {
        "headline": "Low clouds first",
        "text": "Because Earth is curved, low clouds turn red before sunset and high clouds turn red shortly after it.",
        "source": 1
      }
    ],
    faq: [
      {
        "q": "Why are some clouds darker than others?",
        "a": "Thickness and droplet size. A thicker cloud lets less sunlight reach its base, and rain clouds have bigger droplets near the bottom, so less light comes out of the underside.",
        "source": 0
      },
      {
        "q": "What is a white cloud made of?",
        "a": "Tiny water droplets or ice crystals. They are large enough to scatter all colours of sunlight strongly and absorb very little, so the scattered light looks white.",
        "source": 1
      },
      {
        "q": "Why do rain clouds look dark?",
        "a": "A deep rain cloud reflects or absorbs most sunlight before it reaches the base. The larger droplets that form just before rain absorb more light too.",
        "source": 1
      },
      {
        "q": "Why do clouds turn orange or red at sunset?",
        "a": "Low sunlight passes through so much air that most of its blue is scattered away. Clouds reflect the red and orange light that remains.",
        "source": 1
      }
    ],
    commonMistake: "\"Grey clouds are made of dirtier water.\" Grey bases are made of the same droplets as white tops. Less sunlight gets through to the underside, so it looks darker.",
    source: "https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/clouds/why-are-clouds-white",
    publisher: "Met Office",
    sources: [
      {
        "url": "https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/clouds/why-are-clouds-white",
        "publisher": "Met Office",
        "title": "Why are clouds white?"
      },
      {
        "url": "https://www.hko.gov.hk/en/education/earth-science/optical-phenomena/00349-colours-of-clouds.html",
        "publisher": "Hong Kong Observatory",
        "title": "Colours of Clouds"
      }
    ],
    altText: "Cross-section comparing light escaping from a thin cloud and being reduced in a thick cloud.",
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
    answer: "In a solar eclipse, the Moon blocks sunlight from reaching part of Earth. In a lunar eclipse, Earth blocks direct sunlight from reaching the Moon. The difference is which body sits in the middle.",
    body: "Imagine a lamp and two balls in a straight line. Switch the order of the balls to change which one lies in shadow. A solar eclipse requires a new Moon; a lunar eclipse requires a full Moon. Most months the Moon passes above or below the alignment because its orbit is tilted.\n\nWho can see them differs a lot. People in the Moon's dark inner shadow see a total solar eclipse, while those in its fainter outer shadow see only a partial one. A lunar eclipse is visible from the whole night side of Earth.\n\nTheir length differs too. Totality during a solar eclipse never lasts more than about 7 minutes. A total lunar eclipse can last up to 1 hour and 40 minutes.\n\nWatching them is different as well. While any part of the Sun is uncovered, you must protect your eyes with safe eclipse glasses or use a pinhole projector.",
    paragraphs: [
      "Imagine a lamp and two balls in a straight line. Switch the order of the balls to change which one lies in shadow. A solar eclipse requires a new Moon; a lunar eclipse requires a full Moon. Most months the Moon passes above or below the alignment because its orbit is tilted.",
      "Who can see them differs a lot. People in the Moon's dark inner shadow see a total solar eclipse, while those in its fainter outer shadow see only a partial one. A lunar eclipse is visible from the whole night side of Earth.",
      "Their length differs too. Totality during a solar eclipse never lasts more than about 7 minutes. A total lunar eclipse can last up to 1 hour and 40 minutes.",
      "Watching them is different as well. While any part of the Sun is uncovered, you must protect your eyes with safe eclipse glasses or use a pinhole projector."
    ],
    facts: [
      "Each lunar eclipse is visible from half of Earth.",
      "During a total lunar eclipse, some sunlight filtered through Earth’s atmosphere illuminates the Moon with a reddish glow.",
      "NASA describes the red eclipsed Moon as if all the world's sunrises and sunsets were projected onto it."
    ],
    factItems: [
      {
        "headline": "Half the world watches",
        "text": "Each lunar eclipse is visible from half of Earth.",
        "source": 0
      },
      {
        "headline": "A reddish glow",
        "text": "During a total lunar eclipse, some sunlight filtered through Earth’s atmosphere illuminates the Moon with a reddish glow.",
        "source": 0
      },
      {
        "headline": "Every sunset at once",
        "text": "NASA describes the red eclipsed Moon as if all the world's sunrises and sunsets were projected onto it.",
        "source": 0
      }
    ],
    faq: [
      {
        "q": "Can everyone see a lunar eclipse?",
        "a": "Everyone on the night side of Earth can, so each lunar eclipse is visible from half the planet.",
        "source": 1
      },
      {
        "q": "Is it safe to look at a solar eclipse?",
        "a": "Only during the brief total phase. While any part of the Sun is uncovered, use safe eclipse glasses or a pinhole projector.",
        "source": 1
      },
      {
        "q": "How long does a lunar eclipse last?",
        "a": "Totality can last up to 1 hour and 40 minutes, and each partial phase lasts at least an hour.",
        "source": 1
      }
    ],
    source: "https://science.nasa.gov/moon/eclipses/",
    publisher: "NASA Science",
    sources: [
      {
        "url": "https://science.nasa.gov/moon/eclipses/",
        "publisher": "NASA Science",
        "title": "Eclipses and the Moon"
      },
      {
        "url": "https://openstax.org/books/astronomy/pages/4-7-eclipses-of-the-sun-and-moon",
        "publisher": "OpenStax Astronomy",
        "title": "Eclipses of the Sun and Moon"
      }
    ],
    altText: "Diagram comparing the Moon in the middle for a solar eclipse and Earth in the middle for a lunar eclipse.",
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
    answer: "Water absorbs red and orange wavelengths of sunlight more readily than blue wavelengths. Blue light can travel farther through clear water and some returns toward our eyes, giving the ocean its familiar colour.",
    body: "Imagine looking through a thin layer of clear water, then through a much longer column of the same water. The longer path removes more warm-coloured light. Like a filter, the water leaves behind the blue part of sunlight for us to see.\n\nThe ocean is not simply a mirror of the sky: water itself changes the mixture of light you see. Light bouncing off floating sediments and particles can give the sea green, red or other colours.\n\nLiving things change the colour too. Tiny drifting organisms called phytoplankton are plentiful near the surface, and scientists read ocean colour from satellites to track them. NASA has reported that 56 percent of the global sea surface changed colour significantly over the past 20 years.\n\nBelow the surface, the light runs out. Hardly any sunlight reaches deeper than 200 metres, and none passes 1,000 metres, so most of the ocean is completely dark.",
    paragraphs: [
      "Imagine looking through a thin layer of clear water, then through a much longer column of the same water. The longer path removes more warm-coloured light. Like a filter, the water leaves behind the blue part of sunlight for us to see.",
      "The ocean is not simply a mirror of the sky: water itself changes the mixture of light you see. Light bouncing off floating sediments and particles can give the sea green, red or other colours.",
      "Living things change the colour too. Tiny drifting organisms called phytoplankton are plentiful near the surface, and scientists read ocean colour from satellites to track them. NASA has reported that 56 percent of the global sea surface changed colour significantly over the past 20 years.",
      "Below the surface, the light runs out. Hardly any sunlight reaches deeper than 200 metres, and none passes 1,000 metres, so most of the ocean is completely dark."
    ],
    facts: [
      "No sunlight reaches deeper than about 1,000 metres, so most of the ocean is completely dark.",
      "Scientists treat the colour of the sea surface as a sign of the ecosystem living beneath it.",
      "The colour of the sea depends on what is in the water as well as the light reaching it."
    ],
    factItems: [
      {
        "headline": "Dark below 1,000 metres",
        "text": "No sunlight reaches deeper than about 1,000 metres, so most of the ocean is completely dark.",
        "source": 0
      },
      {
        "headline": "Colour as a clue",
        "text": "Scientists treat the colour of the sea surface as a sign of the ecosystem living beneath it.",
        "source": 1
      },
      {
        "headline": "More than water",
        "text": "The colour of the sea depends on what is in the water as well as the light reaching it.",
        "source": 0
      }
    ],
    faq: [
      {
        "q": "Is the ocean blue because it reflects the sky?",
        "a": "Not mainly. Water absorbs colours in the red part of sunlight, which leaves the blue for us to see.",
        "source": 0
      },
      {
        "q": "Why is the sea sometimes green or brown?",
        "a": "Light bounces off floating sediments and particles, which can give the water green, red or other hues.",
        "source": 0
      },
      {
        "q": "How deep does sunlight reach in the ocean?",
        "a": "Hardly any light gets below 200 metres, and none below 1,000 metres.",
        "source": 0
      }
    ],
    commonMistake: "\"The sea is blue only because it reflects the sky.\" Water itself absorbs red light, which leaves the blue we see.",
    source: "https://oceanservice.noaa.gov/facts/oceanblue.html",
    publisher: "NOAA Ocean Service",
    sources: [
      {
        "url": "https://oceanservice.noaa.gov/facts/oceanblue.html",
        "publisher": "NOAA Ocean Service",
        "title": "Why is the ocean blue?"
      },
      {
        "url": "https://science.nasa.gov/earth/earth-observatory/climate-change-lends-new-color-to-the-ocean-151894/",
        "publisher": "NASA Earth Observatory",
        "title": "Climate Change Lends New Color to the Ocean"
      }
    ],
    altText: "Diagram comparing blue and red light paths through short and long columns of clear water.",
    controls: ["Short water path", "Long water path"],
    notes: [
      "Both red and blue light remain after a short path through clear water.",
      "Over a longer path, red light is reduced more strongly than blue light. Eventually both fade.",
    ],
    links: [0, 6, 2],
  },
];
import raw0 from "../../content/guides/batch-01/01-what-color-is-the-sun.json" with { type: "json" };
import raw1 from "../../content/guides/batch-01/02-umbra-vs-penumbra.json" with { type: "json" };
import raw2 from "../../content/guides/batch-01/03-annular-vs-total-solar-eclipse.json" with { type: "json" };
import raw3 from "../../content/guides/batch-01/04-why-can-you-see-the-moon-during-the-day.json" with { type: "json" };
import raw4 from "../../content/guides/batch-01/05-why-does-the-moon-look-upside-down-in-the-southern-hemisphere.json" with { type: "json" };
import raw5 from "../../content/guides/batch-01/06-solstice-vs-equinox.json" with { type: "json" };
import raw6 from "../../content/guides/batch-01/07-what-causes-tides.json" with { type: "json" };
import raw7 from "../../content/guides/batch-01/08-why-are-sunsets-blue-on-mars.json" with { type: "json" };
import raw8 from "../../content/guides/batch-01/09-why-is-mars-red.json" with { type: "json" };
import raw9 from "../../content/guides/batch-01/10-what-causes-the-northern-lights.json" with { type: "json" };
import raw10 from "../../content/guides/batch-01/11-supermoon-vs-full-moon.json" with { type: "json" };
import raw11 from "../../content/guides/batch-01/12-why-does-ice-float.json" with { type: "json" };
import raw12 from "../../content/guides/batch-01/13-why-is-snow-white.json" with { type: "json" };
import raw13 from "../../content/guides/batch-01/14-why-do-we-see-lightning-before-thunder.json" with { type: "json" };
import raw14 from "../../content/guides/batch-01/15-what-causes-a-halo-around-the-sun.json" with { type: "json" };
import raw15 from "../../content/guides/batch-01/16-why-is-the-ocean-salty.json" with { type: "json" };
import raw16 from "../../content/guides/batch-01/17-what-causes-earthquakes.json" with { type: "json" };
import raw17 from "../../content/guides/batch-01/18-why-do-we-have-leap-years.json" with { type: "json" };
import raw18 from "../../content/guides/batch-01/19-why-do-we-have-time-zones.json" with { type: "json" };
import raw19 from "../../content/guides/batch-01/20-what-is-the-tallest-mountain-on-earth.json" with { type: "json" };
import raw20 from "../../content/guides/batch-02/01-why-do-we-only-see-one-side-of-the-moon.json" with { type: "json" };
import raw21 from "../../content/guides/batch-02/02-how-long-does-sunlight-take-to-reach-earth.json" with { type: "json" };
import raw22 from "../../content/guides/batch-02/03-why-is-venus-so-hot.json" with { type: "json" };
import raw23 from "../../content/guides/batch-02/04-why-does-saturn-have-rings.json" with { type: "json" };
import raw24 from "../../content/guides/batch-02/05-what-is-a-light-year.json" with { type: "json" };
import raw25 from "../../content/guides/batch-02/06-meteor-vs-meteorite.json" with { type: "json" };
import raw26 from "../../content/guides/batch-02/07-why-is-pluto-not-a-planet.json" with { type: "json" };
import raw27 from "../../content/guides/batch-02/08-what-is-a-blue-moon.json" with { type: "json" };
import raw28 from "../../content/guides/batch-02/09-what-causes-wind.json" with { type: "json" };
import raw29 from "../../content/guides/batch-02/10-how-do-hurricanes-form.json" with { type: "json" };
import raw30 from "../../content/guides/batch-02/11-what-is-the-jet-stream.json" with { type: "json" };
import raw31 from "../../content/guides/batch-02/12-how-deep-is-the-ocean.json" with { type: "json" };
import raw32 from "../../content/guides/batch-02/13-what-causes-a-tsunami.json" with { type: "json" };
import raw33 from "../../content/guides/batch-02/14-how-does-dew-form.json" with { type: "json" };
import raw34 from "../../content/guides/batch-02/15-why-do-leaves-change-color-in-fall.json" with { type: "json" };
import raw35 from "../../content/guides/batch-02/16-magnetic-north-vs-true-north.json" with { type: "json" };
import raw36 from "../../content/guides/batch-02/17-why-is-the-equator-hotter-than-the-poles.json" with { type: "json" };
import raw37 from "../../content/guides/batch-02/18-what-is-the-international-date-line.json" with { type: "json" };
import raw38 from "../../content/guides/batch-02/19-how-many-oceans-are-there.json" with { type: "json" };
import raw39 from "../../content/guides/batch-02/20-what-is-a-black-hole.json" with { type: "json" };
import raw40 from "../../content/guides/batch-03/01-how-does-gps-work.json" with { type: "json" };
import raw41 from "../../content/guides/batch-03/02-how-do-solar-panels-work.json" with { type: "json" };
import raw42 from "../../content/guides/batch-03/03-how-do-wind-turbines-work.json" with { type: "json" };
import raw43 from "../../content/guides/batch-03/04-how-do-led-lights-work.json" with { type: "json" };
import raw44 from "../../content/guides/batch-03/05-how-do-microwave-ovens-heat-food.json" with { type: "json" };
import raw45 from "../../content/guides/batch-03/06-how-do-satellites-stay-in-orbit.json" with { type: "json" };
import raw46 from "../../content/guides/batch-03/07-what-is-bioluminescence.json" with { type: "json" };
import raw47 from "../../content/guides/batch-03/08-how-do-coral-reefs-form.json" with { type: "json" };
import raw48 from "../../content/guides/batch-03/09-what-causes-coral-bleaching.json" with { type: "json" };
import raw49 from "../../content/guides/batch-03/10-what-is-the-oldest-tree-in-the-world.json" with { type: "json" };
import raw50 from "../../content/guides/batch-03/11-why-do-birds-migrate.json" with { type: "json" };
import raw51 from "../../content/guides/batch-03/12-how-do-geysers-work.json" with { type: "json" };
import raw52 from "../../content/guides/batch-03/13-how-are-caves-formed.json" with { type: "json" };
import raw53 from "../../content/guides/batch-03/14-how-do-glaciers-form.json" with { type: "json" };
import raw54 from "../../content/guides/batch-03/15-what-is-permafrost.json" with { type: "json" };
import raw55 from "../../content/guides/batch-03/16-what-is-the-largest-desert-in-the-world.json" with { type: "json" };
import raw56 from "../../content/guides/batch-03/17-how-do-tornadoes-form.json" with { type: "json" };
import raw57 from "../../content/guides/batch-03/18-what-is-el-nino.json" with { type: "json" };
import raw58 from "../../content/guides/batch-03/19-what-is-the-ozone-layer.json" with { type: "json" };
import raw59 from "../../content/guides/batch-03/20-what-is-dna.json" with { type: "json" };

import raw60 from "../../content/guides/batch-04/01-how-does-hail-form.json" with { type: "json" };
import raw61 from "../../content/guides/batch-04/02-what-is-fog.json" with { type: "json" };
import raw62 from "../../content/guides/batch-04/03-how-is-earthquake-magnitude-measured.json" with { type: "json" };
import raw63 from "../../content/guides/batch-04/04-asteroid-vs-comet.json" with { type: "json" };
import raw64 from "../../content/guides/batch-04/05-what-is-a-galaxy.json" with { type: "json" };
import raw65 from "../../content/guides/batch-04/06-how-old-is-the-universe.json" with { type: "json" };
import raw66 from "../../content/guides/batch-04/07-what-is-a-nebula.json" with { type: "json" };
import raw67 from "../../content/guides/batch-04/08-what-is-a-supernova.json" with { type: "json" };
import raw68 from "../../content/guides/batch-04/09-how-hot-is-the-sun.json" with { type: "json" };
import raw69 from "../../content/guides/batch-04/10-what-is-jupiters-great-red-spot.json" with { type: "json" };
import raw70 from "../../content/guides/batch-04/11-how-do-rockets-work.json" with { type: "json" };
import raw71 from "../../content/guides/batch-04/12-how-do-airplanes-fly.json" with { type: "json" };
import raw72 from "../../content/guides/batch-04/13-what-is-the-water-cycle.json" with { type: "json" };
import raw73 from "../../content/guides/batch-04/14-what-is-groundwater.json" with { type: "json" };
import raw74 from "../../content/guides/batch-04/15-what-causes-acid-rain.json" with { type: "json" };
import raw75 from "../../content/guides/batch-04/16-first-moon-landing.json" with { type: "json" };
import raw76 from "../../content/guides/batch-04/17-first-airplane-flight.json" with { type: "json" };
import raw77 from "../../content/guides/batch-04/18-what-causes-meteor-showers.json" with { type: "json" };
import raw78 from "../../content/guides/batch-04/19-what-is-the-kuiper-belt.json" with { type: "json" };
import raw79 from "../../content/guides/batch-04/20-how-far-away-is-the-moon.json" with { type: "json" };
import raw80 from "../../content/guides/batch-04/21-what-are-sunspots.json" with { type: "json" };
import raw81 from "../../content/guides/batch-04/22-what-is-the-international-space-station.json" with { type: "json" };

import raw82 from "../../content/guides/batch-05/01-what-causes-sinkholes.json" with { type: "json" };
import raw83 from "../../content/guides/batch-05/02-how-was-the-grand-canyon-formed.json" with { type: "json" };
import raw84 from "../../content/guides/batch-05/03-what-is-the-ring-of-fire.json" with { type: "json" };
import raw85 from "../../content/guides/batch-05/04-how-old-is-the-earth.json" with { type: "json" };
import raw86 from "../../content/guides/batch-05/05-what-is-a-flash-flood.json" with { type: "json" };
import raw87 from "../../content/guides/batch-05/06-what-is-the-heat-index.json" with { type: "json" };
import raw88 from "../../content/guides/batch-05/07-how-big-is-mars.json" with { type: "json" };
import raw89 from "../../content/guides/batch-05/08-why-does-uranus-spin-on-its-side.json" with { type: "json" };
import raw90 from "../../content/guides/batch-05/09-why-is-neptune-blue.json" with { type: "json" };
import raw91 from "../../content/guides/batch-05/10-why-is-mercury-day-so-long.json" with { type: "json" };
import raw92 from "../../content/guides/batch-05/11-what-is-a-rip-current.json" with { type: "json" };
import raw93 from "../../content/guides/batch-05/12-how-much-of-the-ocean-has-been-explored.json" with { type: "json" };
import raw94 from "../../content/guides/batch-05/13-what-is-titan.json" with { type: "json" };
import raw95 from "../../content/guides/batch-05/14-what-is-io.json" with { type: "json" };
import raw96 from "../../content/guides/batch-05/15-what-causes-red-tide.json" with { type: "json" };
import raw97 from "../../content/guides/batch-05/16-does-europa-have-an-ocean.json" with { type: "json" };
import raw98 from "../../content/guides/batch-05/17-what-causes-ocean-waves.json" with { type: "json" };
import raw99 from "../../content/guides/batch-05/18-what-is-a-king-tide.json" with { type: "json" };
import raw100 from "../../content/guides/batch-05/19-what-is-upwelling.json" with { type: "json" };
import raw101 from "../../content/guides/batch-05/20-what-is-the-james-webb-space-telescope.json" with { type: "json" };
import raw102 from "../../content/guides/batch-05/21-how-big-is-the-earth.json" with { type: "json" };
import raw103 from "../../content/guides/batch-05/22-what-is-a-solar-flare.json" with { type: "json" };

import raw104 from "../../content/guides/batch-06/01-what-is-an-exoplanet.json" with { type: "json" };
import raw105 from "../../content/guides/batch-06/02-what-is-the-asteroid-belt.json" with { type: "json" };
import raw106 from "../../content/guides/batch-06/03-what-is-the-largest-moon-in-the-solar-system.json" with { type: "json" };
import raw107 from "../../content/guides/batch-06/04-what-is-enceladus.json" with { type: "json" };
import raw108 from "../../content/guides/batch-06/05-where-is-voyager-1.json" with { type: "json" };
import raw109 from "../../content/guides/batch-06/06-what-is-a-constellation.json" with { type: "json" };
import raw110 from "../../content/guides/batch-06/07-when-will-halleys-comet-return.json" with { type: "json" };
import raw111 from "../../content/guides/batch-06/08-what-is-the-oort-cloud.json" with { type: "json" };
import raw112 from "../../content/guides/batch-06/09-how-much-oxygen-comes-from-the-ocean.json" with { type: "json" };
import raw113 from "../../content/guides/batch-06/10-what-is-the-great-pacific-garbage-patch.json" with { type: "json" };
import raw114 from "../../content/guides/batch-06/11-what-is-a-dead-zone.json" with { type: "json" };
import raw115 from "../../content/guides/batch-06/12-what-is-a-kelp-forest.json" with { type: "json" };
import raw116 from "../../content/guides/batch-06/13-what-is-ocean-acidification.json" with { type: "json" };
import raw117 from "../../content/guides/batch-06/14-what-is-storm-surge.json" with { type: "json" };
import raw118 from "../../content/guides/batch-06/15-what-is-an-estuary.json" with { type: "json" };
import raw119 from "../../content/guides/batch-06/16-what-is-a-seiche.json" with { type: "json" };
import raw120 from "../../content/guides/batch-06/17-what-is-an-ocean-gyre.json" with { type: "json" };
import raw121 from "../../content/guides/batch-06/18-what-is-the-polar-vortex.json" with { type: "json" };
import raw122 from "../../content/guides/batch-06/19-how-do-thunderstorms-form.json" with { type: "json" };
import raw123 from "../../content/guides/batch-06/20-what-are-straight-line-winds.json" with { type: "json" };
import raw124 from "../../content/guides/batch-06/21-how-much-water-is-on-earth.json" with { type: "json" };
import raw125 from "../../content/guides/batch-06/22-what-is-a-watershed.json" with { type: "json" };

import raw126 from "../../content/guides/batch-07/01-how-big-is-a-blue-whale.json" with { type: "json" };
import raw127 from "../../content/guides/batch-07/02-why-do-humpback-whales-migrate.json" with { type: "json" };
import raw128 from "../../content/guides/batch-07/03-how-big-do-great-white-sharks-get.json" with { type: "json" };
import raw129 from "../../content/guides/batch-07/04-are-orcas-dolphins.json" with { type: "json" };
import raw130 from "../../content/guides/batch-07/05-why-are-green-sea-turtles-called-green.json" with { type: "json" };
import raw131 from "../../content/guides/batch-07/06-how-deep-do-leatherback-turtles-dive.json" with { type: "json" };
import raw132 from "../../content/guides/batch-07/07-how-deep-do-sperm-whales-dive.json" with { type: "json" };
import raw133 from "../../content/guides/batch-07/08-how-long-do-bottlenose-dolphins-live.json" with { type: "json" };
import raw134 from "../../content/guides/batch-07/09-how-far-do-gray-whales-migrate.json" with { type: "json" };
import raw135 from "../../content/guides/batch-07/10-why-are-beluga-whales-white.json" with { type: "json" };
import raw136 from "../../content/guides/batch-07/11-how-many-north-atlantic-right-whales-are-left.json" with { type: "json" };
import raw137 from "../../content/guides/batch-07/12-how-do-batteries-work.json" with { type: "json" };
import raw138 from "../../content/guides/batch-07/13-what-is-nuclear-fusion.json" with { type: "json" };
import raw139 from "../../content/guides/batch-07/14-what-is-dark-matter.json" with { type: "json" };
import raw140 from "../../content/guides/batch-07/15-what-is-quantum-computing.json" with { type: "json" };
import raw141 from "../../content/guides/batch-07/16-what-are-neutrinos.json" with { type: "json" };
import raw142 from "../../content/guides/batch-07/17-what-is-superconductivity.json" with { type: "json" };
import raw143 from "../../content/guides/batch-07/18-what-is-the-higgs-boson.json" with { type: "json" };
import raw144 from "../../content/guides/batch-07/19-what-is-antimatter.json" with { type: "json" };
import raw145 from "../../content/guides/batch-07/20-what-are-isotopes.json" with { type: "json" };
import raw146 from "../../content/guides/batch-07/21-how-do-particle-accelerators-work.json" with { type: "json" };
import raw147 from "../../content/guides/batch-07/22-how-does-a-nuclear-reactor-work.json" with { type: "json" };

import raw148 from "../../content/guides/batch-08/01-are-mermaids-real.json" with { type: "json" };
import raw149 from "../../content/guides/batch-08/02-what-causes-sea-foam.json" with { type: "json" };
import raw150 from "../../content/guides/batch-08/03-what-are-mangroves.json" with { type: "json" };
import raw151 from "../../content/guides/batch-08/04-is-sea-level-rising.json" with { type: "json" };
import raw152 from "../../content/guides/batch-08/05-what-are-hydrothermal-vents.json" with { type: "json" };
import raw153 from "../../content/guides/batch-08/06-what-is-plasma.json" with { type: "json" };
import raw154 from "../../content/guides/batch-08/07-what-are-quarks.json" with { type: "json" };
import raw155 from "../../content/guides/batch-08/08-what-is-the-standard-model.json" with { type: "json" };
import raw156 from "../../content/guides/batch-08/09-what-are-muons.json" with { type: "json" };
import raw157 from "../../content/guides/batch-08/10-what-is-the-smallest-sea-turtle.json" with { type: "json" };
import raw158 from "../../content/guides/batch-08/11-how-big-is-a-manta-ray.json" with { type: "json" };
import raw159 from "../../content/guides/batch-08/12-how-many-hawaiian-monk-seals-are-left.json" with { type: "json" };
import raw160 from "../../content/guides/batch-08/13-how-did-the-hawksbill-turtle-get-its-name.json" with { type: "json" };
import raw161 from "../../content/guides/batch-08/14-how-big-is-a-steller-sea-lion.json" with { type: "json" };
import raw162 from "../../content/guides/batch-08/15-what-are-sawfish.json" with { type: "json" };
import raw163 from "../../content/guides/batch-08/16-who-was-the-first-person-in-space.json" with { type: "json" };
import raw164 from "../../content/guides/batch-08/17-who-was-the-first-american-in-space.json" with { type: "json" };
import raw165 from "../../content/guides/batch-08/18-what-was-sputnik.json" with { type: "json" };
import raw166 from "../../content/guides/batch-08/19-what-was-explorer-1.json" with { type: "json" };
import raw167 from "../../content/guides/batch-08/20-what-is-the-hubble-space-telescope.json" with { type: "json" };
import raw168 from "../../content/guides/batch-08/21-what-is-the-perseverance-rover.json" with { type: "json" };
import raw169 from "../../content/guides/batch-08/22-how-are-hurricanes-named.json" with { type: "json" };

import raw170 from "../../content/guides/batch-09/01-what-is-the-sargasso-sea.json" with { type: "json" };
import raw171 from "../../content/guides/batch-09/02-what-is-marine-snow.json" with { type: "json" };
import raw172 from "../../content/guides/batch-09/03-what-is-the-global-ocean-conveyor-belt.json" with { type: "json" };
import raw173 from "../../content/guides/batch-09/04-what-are-microplastics.json" with { type: "json" };
import raw174 from "../../content/guides/batch-09/05-what-are-the-doldrums.json" with { type: "json" };
import raw175 from "../../content/guides/batch-09/06-what-are-the-horse-latitudes.json" with { type: "json" };
import raw176 from "../../content/guides/batch-09/07-what-are-rogue-waves.json" with { type: "json" };
import raw177 from "../../content/guides/batch-09/08-what-are-plankton.json" with { type: "json" };
import raw178 from "../../content/guides/batch-09/09-how-fast-is-the-gulf-stream.json" with { type: "json" };
import raw179 from "../../content/guides/batch-09/10-how-many-vaquitas-are-left.json" with { type: "json" };
import raw180 from "../../content/guides/batch-09/11-how-big-do-atlantic-sturgeon-get.json" with { type: "json" };
import raw181 from "../../content/guides/batch-09/12-what-is-a-narwhal-tusk.json" with { type: "json" };
import raw182 from "../../content/guides/batch-09/13-why-are-loggerhead-turtles-called-loggerheads.json" with { type: "json" };
import raw183 from "../../content/guides/batch-09/14-bosons-vs-fermions.json" with { type: "json" };
import raw184 from "../../content/guides/batch-09/15-what-is-a-coronal-mass-ejection.json" with { type: "json" };
import raw185 from "../../content/guides/batch-09/16-what-is-the-largest-pacific-salmon.json" with { type: "json" };
import raw186 from "../../content/guides/batch-09/17-how-big-is-jupiter.json" with { type: "json" };
import raw187 from "../../content/guides/batch-09/18-how-many-moons-does-saturn-have.json" with { type: "json" };
import raw188 from "../../content/guides/batch-09/19-how-many-moons-does-mars-have.json" with { type: "json" };
import raw189 from "../../content/guides/batch-09/20-how-was-neptune-discovered.json" with { type: "json" };
import raw190 from "../../content/guides/batch-09/21-who-discovered-uranus.json" with { type: "json" };

import raw191 from "../../content/guides/batch-10/01-how-do-clouds-form.json" with { type: "json" };
import raw192 from "../../content/guides/batch-10/02-what-is-humidity.json" with { type: "json" };
import raw193 from "../../content/guides/batch-10/03-sleet-vs-freezing-rain.json" with { type: "json" };
import raw194 from "../../content/guides/batch-10/04-what-is-a-blizzard.json" with { type: "json" };
import raw195 from "../../content/guides/batch-10/05-what-is-a-dust-storm.json" with { type: "json" };
import raw196 from "../../content/guides/batch-10/06-what-is-a-monsoon.json" with { type: "json" };
import raw197 from "../../content/guides/batch-10/07-what-is-the-north-star.json" with { type: "json" };
import raw198 from "../../content/guides/batch-10/08-what-is-the-milky-way.json" with { type: "json" };
import raw199 from "../../content/guides/batch-10/09-when-is-earth-closest-to-the-sun.json" with { type: "json" };
import raw200 from "../../content/guides/batch-10/10-how-long-does-it-take-to-get-to-mars.json" with { type: "json" };
import raw201 from "../../content/guides/batch-11/01-2027-horoscope-all-zodiac-signs.json" with { type: "json" };
import raw202 from "../../content/guides/batch-11/02-2027-numerology-meaning.json" with { type: "json" };
import raw203 from "../../content/guides/batch-11/03-chinese-zodiac-2027-year-of-the-fire-goat.json" with { type: "json" };
import raw204 from "../../content/guides/batch-11/04-zodiac-signs-dates-and-meanings.json" with { type: "json" };
import raw205 from "../../content/guides/batch-11/05-mercury-retrograde-2027-dates.json" with { type: "json" };
import raw206 from "../../content/guides/batch-11/06-astronomical-events-2027.json" with { type: "json" };
import raw207 from "../../content/guides/batch-12/01-chinese-new-year-2027.json" with { type: "json" };
import raw208 from "../../content/guides/batch-12/02-solar-eclipse-2027.json" with { type: "json" };
import raw209 from "../../content/guides/batch-12/03-lunar-eclipse-2027.json" with { type: "json" };
import raw210 from "../../content/guides/batch-12/04-full-moon-calendar-2027.json" with { type: "json" };
import raw211 from "../../content/guides/batch-12/05-what-is-mercury-retrograde.json" with { type: "json" };
import raw212 from "../../content/guides/batch-12/06-zodiac-elements.json" with { type: "json" };
import raw213 from "../../content/guides/batch-13/01-what-is-a-bomb-cyclone.json" with { type: "json" };
import raw214 from "../../content/guides/batch-13/02-what-is-the-south-atlantic-anomaly.json" with { type: "json" };
import raw215 from "../../content/guides/batch-13/03-what-is-aqi.json" with { type: "json" };

interface RawBatchGuide {
  slug: string;
  topic: string;
  wikipediaTitle?: string;
  category: string;
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  answer: string;
  body: string[];
  facts: Array<{ headline?: string; text: string; source?: number }>;
  faq?: Array<{ q: string; a: string; source?: number }>;
  commonMistake?: string;
  sources: Array<{ url: string; publisher: string; title?: string }>;
  visual: {
    controls: string[];
    notes: string[];
    spec: VisualSpec;
    altText?: string;
    defaultState?: number;
  };
  links?: {
    live?: string[];
    batch?: string[];
  };
  readiness?: {
    status?: string;
  };
}

const RAW_BATCH_GUIDES: RawBatchGuide[] = [
  raw0 as unknown as RawBatchGuide,
  raw1 as unknown as RawBatchGuide,
  raw2 as unknown as RawBatchGuide,
  raw3 as unknown as RawBatchGuide,
  raw4 as unknown as RawBatchGuide,
  raw5 as unknown as RawBatchGuide,
  raw6 as unknown as RawBatchGuide,
  raw7 as unknown as RawBatchGuide,
  raw8 as unknown as RawBatchGuide,
  raw9 as unknown as RawBatchGuide,
  raw10 as unknown as RawBatchGuide,
  raw11 as unknown as RawBatchGuide,
  raw12 as unknown as RawBatchGuide,
  raw13 as unknown as RawBatchGuide,
  raw14 as unknown as RawBatchGuide,
  raw15 as unknown as RawBatchGuide,
  raw16 as unknown as RawBatchGuide,
  raw17 as unknown as RawBatchGuide,
  raw18 as unknown as RawBatchGuide,
  raw19 as unknown as RawBatchGuide,
  raw20 as unknown as RawBatchGuide,
  raw21 as unknown as RawBatchGuide,
  raw22 as unknown as RawBatchGuide,
  raw23 as unknown as RawBatchGuide,
  raw24 as unknown as RawBatchGuide,
  raw25 as unknown as RawBatchGuide,
  raw26 as unknown as RawBatchGuide,
  raw27 as unknown as RawBatchGuide,
  raw28 as unknown as RawBatchGuide,
  raw29 as unknown as RawBatchGuide,
  raw30 as unknown as RawBatchGuide,
  raw31 as unknown as RawBatchGuide,
  raw32 as unknown as RawBatchGuide,
  raw33 as unknown as RawBatchGuide,
  raw34 as unknown as RawBatchGuide,
  raw35 as unknown as RawBatchGuide,
  raw36 as unknown as RawBatchGuide,
  raw37 as unknown as RawBatchGuide,
  raw38 as unknown as RawBatchGuide,
  raw39 as unknown as RawBatchGuide,
  raw40 as unknown as RawBatchGuide,
  raw41 as unknown as RawBatchGuide,
  raw42 as unknown as RawBatchGuide,
  raw43 as unknown as RawBatchGuide,
  raw44 as unknown as RawBatchGuide,
  raw45 as unknown as RawBatchGuide,
  raw46 as unknown as RawBatchGuide,
  raw47 as unknown as RawBatchGuide,
  raw48 as unknown as RawBatchGuide,
  raw49 as unknown as RawBatchGuide,
  raw50 as unknown as RawBatchGuide,
  raw51 as unknown as RawBatchGuide,
  raw52 as unknown as RawBatchGuide,
  raw53 as unknown as RawBatchGuide,
  raw54 as unknown as RawBatchGuide,
  raw55 as unknown as RawBatchGuide,
  raw56 as unknown as RawBatchGuide,
  raw57 as unknown as RawBatchGuide,
  raw58 as unknown as RawBatchGuide,
  raw59 as unknown as RawBatchGuide,
  raw60 as unknown as RawBatchGuide,
  raw61 as unknown as RawBatchGuide,
  raw62 as unknown as RawBatchGuide,
  raw63 as unknown as RawBatchGuide,
  raw64 as unknown as RawBatchGuide,
  raw65 as unknown as RawBatchGuide,
  raw66 as unknown as RawBatchGuide,
  raw67 as unknown as RawBatchGuide,
  raw68 as unknown as RawBatchGuide,
  raw69 as unknown as RawBatchGuide,
  raw70 as unknown as RawBatchGuide,
  raw71 as unknown as RawBatchGuide,
  raw72 as unknown as RawBatchGuide,
  raw73 as unknown as RawBatchGuide,
  raw74 as unknown as RawBatchGuide,
  raw75 as unknown as RawBatchGuide,
  raw76 as unknown as RawBatchGuide,
  raw77 as unknown as RawBatchGuide,
  raw78 as unknown as RawBatchGuide,
  raw79 as unknown as RawBatchGuide,
  raw80 as unknown as RawBatchGuide,
  raw81 as unknown as RawBatchGuide,
  raw82 as unknown as RawBatchGuide,
  raw83 as unknown as RawBatchGuide,
  raw84 as unknown as RawBatchGuide,
  raw85 as unknown as RawBatchGuide,
  raw86 as unknown as RawBatchGuide,
  raw87 as unknown as RawBatchGuide,
  raw88 as unknown as RawBatchGuide,
  raw89 as unknown as RawBatchGuide,
  raw90 as unknown as RawBatchGuide,
  raw91 as unknown as RawBatchGuide,
  raw92 as unknown as RawBatchGuide,
  raw93 as unknown as RawBatchGuide,
  raw94 as unknown as RawBatchGuide,
  raw95 as unknown as RawBatchGuide,
  raw96 as unknown as RawBatchGuide,
  raw97 as unknown as RawBatchGuide,
  raw98 as unknown as RawBatchGuide,
  raw99 as unknown as RawBatchGuide,
  raw100 as unknown as RawBatchGuide,
  raw101 as unknown as RawBatchGuide,
  raw102 as unknown as RawBatchGuide,
  raw103 as unknown as RawBatchGuide,
  raw104 as unknown as RawBatchGuide,
  raw105 as unknown as RawBatchGuide,
  raw106 as unknown as RawBatchGuide,
  raw107 as unknown as RawBatchGuide,
  raw108 as unknown as RawBatchGuide,
  raw109 as unknown as RawBatchGuide,
  raw110 as unknown as RawBatchGuide,
  raw111 as unknown as RawBatchGuide,
  raw112 as unknown as RawBatchGuide,
  raw113 as unknown as RawBatchGuide,
  raw114 as unknown as RawBatchGuide,
  raw115 as unknown as RawBatchGuide,
  raw116 as unknown as RawBatchGuide,
  raw117 as unknown as RawBatchGuide,
  raw118 as unknown as RawBatchGuide,
  raw119 as unknown as RawBatchGuide,
  raw120 as unknown as RawBatchGuide,
  raw121 as unknown as RawBatchGuide,
  raw122 as unknown as RawBatchGuide,
  raw123 as unknown as RawBatchGuide,
  raw124 as unknown as RawBatchGuide,
  raw125 as unknown as RawBatchGuide,
  raw126 as unknown as RawBatchGuide,
  raw127 as unknown as RawBatchGuide,
  raw128 as unknown as RawBatchGuide,
  raw129 as unknown as RawBatchGuide,
  raw130 as unknown as RawBatchGuide,
  raw131 as unknown as RawBatchGuide,
  raw132 as unknown as RawBatchGuide,
  raw133 as unknown as RawBatchGuide,
  raw134 as unknown as RawBatchGuide,
  raw135 as unknown as RawBatchGuide,
  raw136 as unknown as RawBatchGuide,
  raw137 as unknown as RawBatchGuide,
  raw138 as unknown as RawBatchGuide,
  raw139 as unknown as RawBatchGuide,
  raw140 as unknown as RawBatchGuide,
  raw141 as unknown as RawBatchGuide,
  raw142 as unknown as RawBatchGuide,
  raw143 as unknown as RawBatchGuide,
  raw144 as unknown as RawBatchGuide,
  raw145 as unknown as RawBatchGuide,
  raw146 as unknown as RawBatchGuide,
  raw147 as unknown as RawBatchGuide,
  raw148 as unknown as RawBatchGuide,
  raw149 as unknown as RawBatchGuide,
  raw150 as unknown as RawBatchGuide,
  raw151 as unknown as RawBatchGuide,
  raw152 as unknown as RawBatchGuide,
  raw153 as unknown as RawBatchGuide,
  raw154 as unknown as RawBatchGuide,
  raw155 as unknown as RawBatchGuide,
  raw156 as unknown as RawBatchGuide,
  raw157 as unknown as RawBatchGuide,
  raw158 as unknown as RawBatchGuide,
  raw159 as unknown as RawBatchGuide,
  raw160 as unknown as RawBatchGuide,
  raw161 as unknown as RawBatchGuide,
  raw162 as unknown as RawBatchGuide,
  raw163 as unknown as RawBatchGuide,
  raw164 as unknown as RawBatchGuide,
  raw165 as unknown as RawBatchGuide,
  raw166 as unknown as RawBatchGuide,
  raw167 as unknown as RawBatchGuide,
  raw168 as unknown as RawBatchGuide,
  raw169 as unknown as RawBatchGuide,
  raw170 as unknown as RawBatchGuide,
  raw171 as unknown as RawBatchGuide,
  raw172 as unknown as RawBatchGuide,
  raw173 as unknown as RawBatchGuide,
  raw174 as unknown as RawBatchGuide,
  raw175 as unknown as RawBatchGuide,
  raw176 as unknown as RawBatchGuide,
  raw177 as unknown as RawBatchGuide,
  raw178 as unknown as RawBatchGuide,
  raw179 as unknown as RawBatchGuide,
  raw180 as unknown as RawBatchGuide,
  raw181 as unknown as RawBatchGuide,
  raw182 as unknown as RawBatchGuide,
  raw183 as unknown as RawBatchGuide,
  raw184 as unknown as RawBatchGuide,
  raw185 as unknown as RawBatchGuide,
  raw186 as unknown as RawBatchGuide,
  raw187 as unknown as RawBatchGuide,
  raw188 as unknown as RawBatchGuide,
  raw189 as unknown as RawBatchGuide,
  raw190 as unknown as RawBatchGuide,
  raw191 as unknown as RawBatchGuide,
  raw192 as unknown as RawBatchGuide,
  raw193 as unknown as RawBatchGuide,
  raw194 as unknown as RawBatchGuide,
  raw195 as unknown as RawBatchGuide,
  raw196 as unknown as RawBatchGuide,
  raw197 as unknown as RawBatchGuide,
  raw198 as unknown as RawBatchGuide,
  raw199 as unknown as RawBatchGuide,
  raw200 as unknown as RawBatchGuide,
  raw201 as unknown as RawBatchGuide,
  raw202 as unknown as RawBatchGuide,
  raw203 as unknown as RawBatchGuide,
  raw204 as unknown as RawBatchGuide,
  raw205 as unknown as RawBatchGuide,
  raw206 as unknown as RawBatchGuide,
  raw207 as unknown as RawBatchGuide,
  raw208 as unknown as RawBatchGuide,
  raw209 as unknown as RawBatchGuide,
  raw210 as unknown as RawBatchGuide,
  raw211 as unknown as RawBatchGuide,
  raw212 as unknown as RawBatchGuide,
  raw213 as unknown as RawBatchGuide,
  raw214 as unknown as RawBatchGuide,
  raw215 as unknown as RawBatchGuide,
];

export const PUBLISHED_BATCH_SLUGS = new Set<string>([
  "what-color-is-the-sun",
  "umbra-vs-penumbra",
  "annular-vs-total-solar-eclipse",
  "why-can-you-see-the-moon-during-the-day",
  "why-does-the-moon-look-upside-down-in-the-southern-hemisphere",
  "solstice-vs-equinox",
  "what-causes-tides",
  "why-are-sunsets-blue-on-mars",
  "why-is-mars-red",
  "what-causes-the-northern-lights",
  "supermoon-vs-full-moon",
  "why-does-ice-float",
  "why-is-snow-white",
  "why-do-we-see-lightning-before-thunder",
  "what-causes-a-halo-around-the-sun",
  "why-is-the-ocean-salty",
  "what-causes-earthquakes",
  "why-do-we-have-leap-years",
  "why-do-we-have-time-zones",
  "what-is-the-tallest-mountain-on-earth",
  "why-do-we-only-see-one-side-of-the-moon",
  "how-long-does-sunlight-take-to-reach-earth",
  "why-is-venus-so-hot",
  "why-does-saturn-have-rings",
  "what-is-a-light-year",
  "meteor-vs-meteorite",
  "why-is-pluto-not-a-planet",
  "what-is-a-blue-moon",
  "what-causes-wind",
  "how-do-hurricanes-form",
  "what-is-the-jet-stream",
  "how-deep-is-the-ocean",
  "what-causes-a-tsunami",
  "how-does-dew-form",
  "why-do-leaves-change-color-in-fall",
  "magnetic-north-vs-true-north",
  "why-is-the-equator-hotter-than-the-poles",
  "what-is-the-international-date-line",
  "how-many-oceans-are-there",
  "what-is-a-black-hole",
  "how-does-gps-work",
  "how-do-solar-panels-work",
  "how-do-wind-turbines-work",
  "how-do-led-lights-work",
  "how-do-microwave-ovens-heat-food",
  "how-do-satellites-stay-in-orbit",
  "what-is-bioluminescence",
  "how-do-coral-reefs-form",
  "what-causes-coral-bleaching",
  "what-is-the-oldest-tree-in-the-world",
  "why-do-birds-migrate",
  "how-do-geysers-work",
  "how-are-caves-formed",
  "how-do-glaciers-form",
  "what-is-permafrost",
  "what-is-the-largest-desert-in-the-world",
  "how-do-tornadoes-form",
  "what-is-el-nino",
  "what-is-the-ozone-layer",
  "what-is-dna",
  "how-does-hail-form",
  "what-is-fog",
  "how-is-earthquake-magnitude-measured",
  "asteroid-vs-comet",
  "what-is-a-galaxy",
  "how-old-is-the-universe",
  "what-is-a-nebula",
  "what-is-a-supernova",
  "how-hot-is-the-sun",
  "what-is-jupiters-great-red-spot",
  "how-do-rockets-work",
  "how-do-airplanes-fly",
  "what-is-the-water-cycle",
  "what-is-groundwater",
  "what-causes-acid-rain",
  "first-moon-landing",
  "first-airplane-flight",
  "what-causes-meteor-showers",
  "what-is-the-kuiper-belt",
  "how-far-away-is-the-moon",
  "what-are-sunspots",
  "what-is-the-international-space-station",
  "what-causes-sinkholes",
  "how-was-the-grand-canyon-formed",
  "what-is-the-ring-of-fire",
  "how-old-is-the-earth",
  "what-is-a-flash-flood",
  "what-is-the-heat-index",
  "how-big-is-mars",
  "why-does-uranus-spin-on-its-side",
  "why-is-neptune-blue",
  "why-is-mercury-day-so-long",
  "what-is-a-rip-current",
  "how-much-of-the-ocean-has-been-explored",
  "what-is-titan",
  "what-is-io",
  "what-causes-red-tide",
  "does-europa-have-an-ocean",
  "what-causes-ocean-waves",
  "what-is-a-king-tide",
  "what-is-upwelling",
  "what-is-the-james-webb-space-telescope",
  "how-big-is-the-earth",
  "what-is-a-solar-flare",
  "what-is-an-exoplanet",
  "what-is-the-asteroid-belt",
  "what-is-the-largest-moon-in-the-solar-system",
  "what-is-enceladus",
  "where-is-voyager-1",
  "what-is-a-constellation",
  "when-will-halleys-comet-return",
  "what-is-the-oort-cloud",
  "how-much-oxygen-comes-from-the-ocean",
  "what-is-the-great-pacific-garbage-patch",
  "what-is-a-dead-zone",
  "what-is-a-kelp-forest",
  "what-is-ocean-acidification",
  "what-is-storm-surge",
  "what-is-an-estuary",
  "what-is-a-seiche",
  "what-is-an-ocean-gyre",
  "what-is-the-polar-vortex",
  "how-do-thunderstorms-form",
  "what-are-straight-line-winds",
  "how-much-water-is-on-earth",
  "what-is-a-watershed",
  "how-big-is-a-blue-whale",
  "why-do-humpback-whales-migrate",
  "how-big-do-great-white-sharks-get",
  "are-orcas-dolphins",
  "why-are-green-sea-turtles-called-green",
  "how-deep-do-leatherback-turtles-dive",
  "how-deep-do-sperm-whales-dive",
  "how-long-do-bottlenose-dolphins-live",
  "how-far-do-gray-whales-migrate",
  "why-are-beluga-whales-white",
  "how-many-north-atlantic-right-whales-are-left",
  "how-do-batteries-work",
  "what-is-nuclear-fusion",
  "what-is-dark-matter",
  "what-is-quantum-computing",
  "what-are-neutrinos",
  "what-is-superconductivity",
  "what-is-the-higgs-boson",
  "what-is-antimatter",
  "what-are-isotopes",
  "how-do-particle-accelerators-work",
  "how-does-a-nuclear-reactor-work",
  "are-mermaids-real",
  "what-causes-sea-foam",
  "what-are-mangroves",
  "is-sea-level-rising",
  "what-are-hydrothermal-vents",
  "what-is-plasma",
  "what-are-quarks",
  "what-is-the-standard-model",
  "what-are-muons",
  "what-is-the-smallest-sea-turtle",
  "how-big-is-a-manta-ray",
  "how-many-hawaiian-monk-seals-are-left",
  "how-did-the-hawksbill-turtle-get-its-name",
  "how-big-is-a-steller-sea-lion",
  "what-are-sawfish",
  "who-was-the-first-person-in-space",
  "who-was-the-first-american-in-space",
  "what-was-sputnik",
  "what-was-explorer-1",
  "what-is-the-hubble-space-telescope",
  "what-is-the-perseverance-rover",
  "how-are-hurricanes-named",
  "what-is-the-sargasso-sea",
  "what-is-marine-snow",
  "what-is-the-global-ocean-conveyor-belt",
  "what-are-microplastics",
  "what-are-the-doldrums",
  "what-are-the-horse-latitudes",
  "what-are-rogue-waves",
  "what-are-plankton",
  "how-fast-is-the-gulf-stream",
  "how-many-vaquitas-are-left",
  "how-big-do-atlantic-sturgeon-get",
  "what-is-a-narwhal-tusk",
  "why-are-loggerhead-turtles-called-loggerheads",
  "bosons-vs-fermions",
  "what-is-a-coronal-mass-ejection",
  "what-is-the-largest-pacific-salmon",
  "how-big-is-jupiter",
  "how-many-moons-does-saturn-have",
  "how-many-moons-does-mars-have",
  "how-was-neptune-discovered",
  "who-discovered-uranus",
  "how-do-clouds-form",
  "what-is-humidity",
  "sleet-vs-freezing-rain",
  "what-is-a-blizzard",
  "what-is-a-dust-storm",
  "what-is-a-monsoon",
  "what-is-the-north-star",
  "what-is-the-milky-way",
  "when-is-earth-closest-to-the-sun",
  "how-long-does-it-take-to-get-to-mars",
  "2027-horoscope-all-zodiac-signs",
  "2027-numerology-meaning",
  "chinese-zodiac-2027-year-of-the-fire-goat",
  "zodiac-signs-dates-and-meanings",
  "mercury-retrograde-2027-dates",
  "astronomical-events-2027",
  "chinese-new-year-2027",
  "solar-eclipse-2027",
  "lunar-eclipse-2027",
  "full-moon-calendar-2027",
  "what-is-mercury-retrograde",
  "zodiac-elements",
  "what-is-a-bomb-cyclone",
  "what-is-the-south-atlantic-anomaly",
  "what-is-aqi",
]);

// Slug-based related guides for legacy entries, so they can point at batch guides.
// Resolved to indices at build time; unknown or unpublished slugs are skipped.
const LEGACY_RELATED_SLUGS: Record<string, string[]> = {
  "what-causes-the-seasons": [
    "solstice-vs-equinox",
    "why-is-the-equator-hotter-than-the-poles",
    "why-does-uranus-spin-on-its-side",
  ],
  "spring-tides-vs-neap-tides": [
    "what-causes-tides",
    "what-is-a-king-tide",
    "supermoon-vs-full-moon",
    "why-does-the-moon-change-shape",
  ],
  "why-not-a-solar-eclipse-every-month": [
    "solar-vs-lunar-eclipses",
    "umbra-vs-penumbra",
    "annular-vs-total-solar-eclipse",
    "why-does-the-moon-change-shape",
  ],
  "solar-vs-lunar-eclipses": [
    "why-not-a-solar-eclipse-every-month",
    "umbra-vs-penumbra",
    "annular-vs-total-solar-eclipse",
    "why-does-the-moon-change-shape",
  ],
  "why-is-the-ocean-blue": [
    "why-is-the-sky-blue",
    "what-are-plankton",
    "how-deep-is-the-ocean",
    "what-causes-red-tide",
  ],
  "why-is-the-sky-blue": [
    "why-are-clouds-white",
    "why-are-sunsets-blue-on-mars",
    "what-color-is-the-sun",
    "why-is-the-ocean-blue",
  ],
  "why-does-the-moon-change-shape": [
    "solar-vs-lunar-eclipses",
    "why-can-you-see-the-moon-during-the-day",
    "why-do-we-only-see-one-side-of-the-moon",
    "spring-tides-vs-neap-tides",
  ],
  "how-do-double-rainbows-form": [
    "what-causes-a-halo-around-the-sun",
    "why-is-the-sky-blue",
    "why-are-clouds-white",
    "what-color-is-the-sun",
  ],
  "why-are-clouds-white": [
    "why-is-the-sky-blue",
    "how-do-thunderstorms-form",
    "what-is-fog",
    "what-is-the-water-cycle",
  ],
};

export function buildPublishedGuides(legacyGuides: GuideWithVisual[]): GuideWithVisual[] {
  const readyBatch = RAW_BATCH_GUIDES.filter(
    (raw) => PUBLISHED_BATCH_SLUGS.has(raw.slug) && raw.readiness?.status === "ready",
  );

  const allSlugs = [
    ...legacyGuides.map((g) => g.slug),
    ...readyBatch.map((r) => r.slug),
  ];
  const indexBySlug = new Map<string, number>(allSlugs.map((slug, idx) => [slug, idx]));
  const resolveSlugs = (slugs: string[], self: string) =>
    [
      ...new Set(
        slugs
          .map((slug) => indexBySlug.get(slug))
          .filter((idx): idx is number => idx !== undefined && allSlugs[idx] !== self),
      ),
    ].slice(0, 4);
  const linkedLegacy = legacyGuides.map((g) => {
    const related = resolveSlugs(LEGACY_RELATED_SLUGS[g.slug] ?? [], g.slug);
    return related.length > 0 ? { ...g, links: related } : g;
  });

  const mappedBatch: GuideWithVisual[] = readyBatch.map((raw) => {
    const candidateSlugs = [
      ...(raw.links?.live ?? []),
      ...(raw.links?.batch ?? []),
    ];
    const resolvedLinks = resolveSlugs(candidateSlugs, raw.slug);

    return {
      slug: raw.slug,
      topic: raw.topic,
      wikipediaTitle: raw.wikipediaTitle,
      category: raw.category,
      title: raw.title,
      seoTitle: raw.seoTitle,
      metaDescription: raw.metaDescription,
      answer: raw.answer,
      body: raw.body.join("\n\n"),
      paragraphs: raw.body,
      facts: raw.facts.map((f) => f.text),
      factItems: raw.facts,
      faq: raw.faq,
      commonMistake: raw.commonMistake,
      source: raw.sources[0]?.url ?? "",
      publisher: raw.sources[0]?.publisher ?? "",
      sources: raw.sources,
      controls: raw.visual.controls,
      notes: raw.visual.notes,
      altText: raw.visual.altText,
      defaultState: raw.visual.defaultState,
      visual: raw.visual.spec,
      links: resolvedLinks.length > 0 ? resolvedLinks : [0, 1],
    };
  });

  return [...linkedLegacy, ...mappedBatch];
}

export { RAW_BATCH_GUIDES };

export const guides: GuideWithVisual[] = buildPublishedGuides(legacyGuides);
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
