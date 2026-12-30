import { origin, guides } from "@/field/guides";
import { approvedExplainers } from "@/field/explainers";

// Only publicly approved explainers are listed; preview drafts never are.
export default function sitemap() {
  return [
    "",
    "/featured",
    "/about",
    "/privacy",
    ...guides.map((g) => "/guide/" + g.slug),
    ...(approvedExplainers.length > 0 ? ["/explained"] : []),
    ...approvedExplainers.map((e) => "/explained/" + e.slug),
  ].map((path) => ({ url: origin + path }));
}
