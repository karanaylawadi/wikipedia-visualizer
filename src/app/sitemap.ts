import type { MetadataRoute } from "next";
import { origin, guides } from "@/field/guides";
import { approvedExplainers } from "@/field/explainers";
import { guideUpdated } from "@/field/guideDates";
import { hubs } from "@/field/hubs";
import { pilotImageForGuide } from "@/field/pilotImages";

// Only publicly approved explainers are listed; preview drafts never are.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticAndHubs: MetadataRoute.Sitemap = [
    "",
    "/featured",
    "/about",
    "/privacy",
    ...(approvedExplainers.length > 0 ? ["/explained"] : []),
    ...approvedExplainers.map((e) => "/explained/" + e.slug),
    ...hubs.map((h) => h.path),
  ].map((path) => ({ url: origin + path }));

  // Guides carry the day their content last changed, from git history,
  // and pilot guides include their crawlable static diagram SVG.
  const guideEntries: MetadataRoute.Sitemap = guides.map((g) => {
    const updated = guideUpdated(g.slug);
    const pilotImg = pilotImageForGuide(g);
    return {
      url: origin + "/guide/" + g.slug,
      ...(updated ? { lastModified: updated } : {}),
      ...(pilotImg ? { images: [origin + pilotImg.path] } : {}),
    };
  });

  return [...staticAndHubs, ...guideEntries];
}
