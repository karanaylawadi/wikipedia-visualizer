/**
 * Node-ESM and Cloudflare-Worker-safe catalog of all timely explainers
 * (both approved and held drafts) for Trends deduplication only.
 * Never exposes draft contents publicly.
 */
import ex0 from "../../../content/explained/2026-12/01-why-was-the-2026-atlantic-hurricane-season-so-quiet.json" with { type: "json" };
import ex1 from "../../../content/explained/2026-12/02-how-does-the-space-station-stay-cool.json" with { type: "json" };
import ex2 from "../../../content/explained/2026-12/03-how-does-the-x-59-quiet-the-sonic-boom.json" with { type: "json" };
import ex3 from "../../../content/explained/2026-12/04-why-is-artemis-iii-not-landing-on-the-moon.json" with { type: "json" };
import ex4 from "../../../content/explained/2026-12/05-why-does-kilauea-erupt-in-episodes.json" with { type: "json" };
import ex5 from "../../../content/explained/2026-12/06-how-does-bepicolombo-put-two-spacecraft-around-mercury.json" with { type: "json" };
import ex6 from "../../../content/explained/2026-12/07-how-does-hera-orbit-an-asteroid.json" with { type: "json" };
import ex7 from "../../../content/explained/2026-12/08-how-big-was-the-2026-ozone-hole.json" with { type: "json" };
import ex8 from "../../../content/explained/2026-12/09-what-does-a-month-above-2c-mean.json" with { type: "json" };
import ex9 from "../../../content/explained/2026-12/10-why-did-nicer-stop-observing.json" with { type: "json" };
import ex10 from "../../../content/explained/2026-12/11-how-does-icecube-catch-neutrinos.json" with { type: "json" };
import ex11 from "../../../content/explained/2026-12/12-how-will-skyfall-drop-helicopters-on-mars.json" with { type: "json" };
import ex12 from "../../../content/explained/2026-12/13-why-launch-science-balloons-from-antarctica.json" with { type: "json" };
import ex13 from "../../../content/explained/2026-12/14-what-are-the-artemis-accords.json" with { type: "json" };
import ex14 from "../../../content/explained/2026-12/15-which-mars-mission-has-lasted-longest.json" with { type: "json" };
import ex15 from "../../../content/explained/2026-12/16-how-does-perseverance-drive-itself.json" with { type: "json" };
import ex16 from "../../../content/explained/2026-12/17-why-is-starliner-flying-without-crew.json" with { type: "json" };
import ex17 from "../../../content/explained/2026-12/18-how-does-optogenetics-control-brain-cells-with-light.json" with { type: "json" };
import ex18 from "../../../content/explained/2026-12/19-what-do-romans-first-images-show.json" with { type: "json" };
import ex19 from "../../../content/explained/2026-12/20-what-are-jupiters-trojan-asteroids.json" with { type: "json" };
import ex20 from "../../../content/explained/2026-12/21-why-did-escapade-loop-past-earth.json" with { type: "json" };

const RAW_EXPLAINERS = [
  ex0, ex1, ex2, ex3, ex4, ex5, ex6, ex7, ex8, ex9, ex10,
  ex11, ex12, ex13, ex14, ex15, ex16, ex17, ex18, ex19, ex20,
];

export const ALL_EXPLAINER_CATALOG = RAW_EXPLAINERS.map((e) => ({
  kind: "explainer" as const,
  slug: e.slug,
  title: e.title,
  topic: e.topic,
  category: e.category,
}));
