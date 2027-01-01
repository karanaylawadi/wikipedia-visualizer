import { origin, guides } from "@/field/guides";
import { approvedExplainers } from "@/field/explainers";
import { guideUpdated } from "@/field/guideDates";

// Only publicly approved explainers are listed; preview drafts never are.
export default function sitemap() {
  return [
    "",
    "/featured",
    "/about",
    "/privacy",
    ...(approvedExplainers.length > 0 ? ["/explained"] : []),
    ...approvedExplainers.map((e) => "/explained/" + e.slug),
  ]
    .map((path): { url: string; lastModified?: string } => ({ url: origin + path }))
    .concat(
      // Guides carry the day their content last changed, from git history.
      guides.map((g) => {
        const updated = guideUpdated(g.slug);
        return {
          url: origin + "/guide/" + g.slug,
          ...(updated ? { lastModified: updated } : {}),
        };
      }),
    );
}
