import { guides } from "../src/field/guides.ts";

const seenSlugs = new Set();
const issues = [];

for (const guide of guides) {
  if (!/^[-a-z0-9]+$/.test(guide.slug)) {
    issues.push({ slug: guide.slug, code: "invalid-slug", level: "error" });
  }
  if (seenSlugs.has(guide.slug)) {
    issues.push({ slug: guide.slug, code: "duplicate-slug", level: "error" });
  }
  seenSlugs.add(guide.slug);
  if (!guide.seoTitle && !guide.title) {
    issues.push({ slug: guide.slug, code: "missing-title", level: "error" });
  }
  if (!(guide.metaDescription ?? guide.answer)?.trim()) {
    issues.push({ slug: guide.slug, code: "missing-description", level: "error" });
  }
  if (!guide.answer?.trim() || !guide.body?.trim()) {
    issues.push({ slug: guide.slug, code: "missing-editorial-copy", level: "error" });
  }
  if (!guide.source?.startsWith("http")) {
    issues.push({ slug: guide.slug, code: "missing-primary-source", level: "error" });
  }
  if (!guide.altText) {
    issues.push({ slug: guide.slug, code: "missing-alt-text", level: "warning" });
  }
  for (const linkIndex of guide.links) {
    if (!guides[linkIndex]) {
      issues.push({ slug: guide.slug, code: "invalid-related-link", level: "error", linkIndex });
    }
  }
  const sources = guide.sources?.length
    ? guide.sources
    : [{ url: guide.source, publisher: guide.publisher }];
  for (const source of sources) {
    if (!source.url?.startsWith("http")) {
      issues.push({ slug: guide.slug, code: "invalid-source-url", level: "error" });
    }
  }
}

const counts = {
  guides: guides.length,
  errors: issues.filter((issue) => issue.level === "error").length,
  warnings: issues.filter((issue) => issue.level === "warning").length,
};
console.log(JSON.stringify({ counts, issues }, null, 2));
