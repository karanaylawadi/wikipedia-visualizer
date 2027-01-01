import fs from "node:fs";
import path from "node:path";
import { guides } from "../src/field/guides.ts";
import { guideCovers } from "../src/field/guideCovers.ts";
import { PILOT_IMAGE_SLUGS } from "../src/field/pilotImages.ts";

const outDir = path.join(process.cwd(), "public", "images", "guides");
fs.mkdirSync(outDir, { recursive: true });

const guideBySlug = new Map(guides.map((g) => [g.slug, g]));

function escapeXml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

let count = 0;
for (const slug of PILOT_IMAGE_SLUGS) {
  const guide = guideBySlug.get(slug);
  const cover = guideCovers[slug];
  if (!guide || !cover) {
    throw new Error(`Missing guide or cover for pilot slug: ${slug}`);
  }
  const alt = guide.altText ?? `Visual diagram illustrating ${guide.title}`;
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 164" width="640" height="328" role="img" aria-label="${escapeXml(alt)}">`,
    `  <title>${escapeXml(guide.title)}</title>`,
    `  <desc>${escapeXml(alt)}</desc>`,
    `  ${cover.body}`,
    `</svg>`,
    "",
  ].join("\n");

  const filePath = path.join(outDir, `${slug}-diagram.svg`);
  fs.writeFileSync(filePath, svg, "utf8");
  count++;
}

console.log(`Generated ${count} static pilot SVG diagrams in public/images/guides/`);
