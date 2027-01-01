import fs from "node:fs";
import path from "node:path";
import { guides } from "../src/field/guides.ts";
import { PILOT_IMAGE_SLUGS, pilotDiagramAlt } from "../src/field/pilotImages.ts";

const builtGuideDir = path.join(process.cwd(), ".next", "server", "app", "guide");
const outDir = path.join(process.cwd(), "public", "images", "guides");
fs.mkdirSync(outDir, { recursive: true });

if (!fs.existsSync(builtGuideDir)) {
  throw new Error(
    "Missing .next/server/app/guide; run `npm run build` before exporting actual diagram SVGs.",
  );
}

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
  if (!guide) {
    throw new Error(`Missing guide for pilot slug: ${slug}`);
  }
  const htmlPath = path.join(builtGuideDir, `${slug}.html`);
  const html = fs.readFileSync(htmlPath, "utf8");
  const figMatch = html.match(/<figure class="diagram-card">([\s\S]*?)<\/figure>/);
  if (!figMatch) {
    throw new Error(`Missing <figure class="diagram-card"> in ${htmlPath}`);
  }
  const svgMatch = figMatch[1].match(/<svg\b([^>]*)>([\s\S]*?)<\/svg>/);
  if (!svgMatch) {
    throw new Error(`Missing <svg> inside diagram-card in ${htmlPath}`);
  }

  let attrs = svgMatch[1];
  const inner = svgMatch[2];
  if (inner.includes("var(") || inner.includes("class=")) {
    throw new Error(`Diagram SVG for ${slug} contains un-inlined CSS vars/classes`);
  }

  if (!/\bxmlns=/.test(attrs)) {
    attrs = ` xmlns="http://www.w3.org/2000/svg"${attrs}`;
  }
  if (!/\bwidth=/.test(attrs)) {
    attrs = `${attrs} width="860"`;
  }
  if (!/\bheight=/.test(attrs)) {
    attrs = `${attrs} height="408"`;
  }

  const alt = pilotDiagramAlt(guide);
  const standaloneSvg = [
    `<svg${attrs}>`,
    `<title>${escapeXml(guide.title)}</title>`,
    `<desc>${escapeXml(alt)}</desc>`,
    inner,
    `</svg>`,
    "",
  ].join("");

  const filePath = path.join(outDir, `${slug}-diagram.svg`);
  fs.writeFileSync(filePath, standaloneSvg, "utf8");
  count++;
}

console.log(
  `Exported ${count} actual explanatory diagram SVGs to public/images/guides/`,
);
