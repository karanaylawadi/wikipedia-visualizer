import { origin, guides } from "@/field/guides";
export default function sitemap() {
  return [
    "",
    "/featured",
    "/about",
    "/privacy",
    ...guides.map((g) => "/guide/" + g.slug),
  ].map((path) => ({ url: origin + path }));
}
