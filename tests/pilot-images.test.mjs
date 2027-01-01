import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { guides } from "../src/field/guides.ts";
import { guideCovers } from "../src/field/guideCovers.ts";
import {
  PILOT_IMAGE_SLUGS,
  pilotDiagramAlt,
  pilotImageForGuide,
} from "../src/field/pilotImages.ts";

test("all 20 pilot static diagram SVGs export actual explanatory diagrams with accurate alt text", () => {
  assert.equal(PILOT_IMAGE_SLUGS.length, 20);
  const guideBySlug = new Map(guides.map((g) => [g.slug, g]));

  for (const slug of PILOT_IMAGE_SLUGS) {
    const guide = guideBySlug.get(slug);
    assert.ok(guide, `Pilot slug missing from guides: ${slug}`);

    const meta = pilotImageForGuide(guide);
    assert.ok(meta, `pilotImageForGuide missing for ${slug}`);
    assert.equal(meta.path, `/images/guides/${slug}-diagram.svg`);
    assert.equal(meta.alt, pilotDiagramAlt(guide));
    assert.ok(meta.alt.length >= 20, `Alt text too short for ${slug}`);

    const filePath = path.join(
      process.cwd(),
      "public",
      "images",
      "guides",
      `${slug}-diagram.svg`,
    );
    assert.ok(fs.existsSync(filePath), `Missing static SVG file: ${filePath}`);
    const svg = fs.readFileSync(filePath, "utf8");

    assert.match(svg, /^<svg\b[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
    assert.match(svg, /viewBox="0 0 430 204"/);
    assert.match(svg, /<title>[\s\S]+<\/title>/);
    assert.match(svg, /<desc>[\s\S]+<\/desc>/);
    assert.ok(!svg.includes("var("), `Un-inlined CSS var in ${slug}`);
    assert.ok(!svg.includes("class="), `Un-inlined CSS class in ${slug}`);

    const cover = guideCovers[slug];
    if (cover) {
      assert.ok(
        !svg.includes(cover.body),
        `Pilot SVG for ${slug} must export the explanatory diagram, not the cover illustration`,
      );
    }
  }
});
