# Technical and content audit (production, 26 Dec 2026)

Method: fetched `https://www.visualizer.wiki/sitemap.xml` and every URL in it, plus control URLs, with plain HTTP requests. Visible word counts strip scripts, styles and tags, so they include navigation and footer text. Hosting checked through the Vercel project settings (read only).

## What already works

| Check | Result |
| --- | --- |
| Sitemap | 12 URLs: home, `/featured`, `/about`, `/privacy` and 8 guides. All return 200. |
| Canonicals | Every sitemap URL has a self-referencing canonical on `https://www.visualizer.wiki`. |
| Headings | Exactly one server-rendered `<h1>` on every page. |
| Robots | `robots.txt` allows all and points to the canonical sitemap. No page in the sitemap carries `noindex`. |
| Transient pages | `/results?topic=Photosynthesis` returns `noindex, follow`, has no canonical and is not in the sitemap. |
| Host redirects | `https://visualizer.wiki/*` → `https://www.visualizer.wiki/*` with 308. |
| Structured data | Each guide has `Article` JSON-LD with headline, description, author organization and citation. |
| Previews | Vercel production branch is `main`. Preview deployments have SSO protection (`all_except_custom_domains`), so branch previews are not publicly crawlable. |
| Ads | `ads.txt` returns 200. The AdSense ownership meta tag is present. No ad script is loaded. |

## Content depth per indexable page

| Page | Visible words | Meta description length | Guide links | External sources |
| --- | --- | --- | --- | --- |
| `/` | 120 | 86 | 1 | 1 |
| `/featured` | 358 | 84 | 8 | 0 |
| `/about` | 153 | 86 | 0 | 2 |
| `/privacy` | 124 | 86 | 0 | 2 |
| why-is-the-sky-blue | 276 | 163 | 3 | 2 |
| why-does-the-moon-change-shape | 283 | 144 | 3 | 2 |
| spring-tides-vs-neap-tides | 235 | 156 | 2 | 2 |
| what-causes-the-seasons | 232 | 170 | 2 | 2 |
| why-not-a-solar-eclipse-every-month | 269 | 155 | 3 | 2 |
| how-do-double-rainbows-form | 236 | 161 | 2 | 2 |
| why-are-clouds-white | 259 | 188 | 2 | 2 |
| solar-vs-lunar-eclipses | 311 | 195 | 3 | 2 |

After removing navigation and footer, each guide carries roughly 120–200 words of explanation. The visuals are original and useful, but the text alone is thin. "External sources" means one publisher link plus a generic Wikipedia link.

## Findings, ranked

| # | Finding | Impact | Effort | Recommendation |
| --- | --- | --- | --- | --- |
| 1 | ~~Search Console data not reachable~~ Resolved 26 Dec; see 07. New finding: **4 of 8 guides are not indexed** (3 unknown to Google, 1 discovered but not indexed) and Google last read the sitemap on 20 Dec | Unindexed guides cannot rank | Owner, minutes | Resubmit `sitemap.xml` and request indexing for the four guides and `/privacy` in Search Console. |
| 2 | Guides answer one question in ~150 words with one source | Limits ranking for variants and is the main AdSense "low value content" risk | Medium per guide | Add a "Common mistakes" section, a "Try it" step, a second independent source and an FAQ answering 2–3 real autocomplete variants. Keep paragraphs 2–4 sentences. Target 500–800 useful words, not padding. |
| 3 | No `og:image`, `twitter:image` or `image` in Article JSON-LD | Poor link previews; images are needed for Discover eligibility | Low | Generate a static 1200×630 cover per guide from `Art.tsx` (Next.js `opengraph-image`). Add `max-image-preview:large` robots meta. |
| 4 | Article JSON-LD has no `datePublished`, `dateModified` or `image` | Weaker freshness and rich-result signals | Low | Add `published` and `reviewed` dates to each guide entry and emit them in JSON-LD and on the page ("Reviewed 26 Dec 2026"). |
| 5 | Sitemap entries have no `lastmod` | Slower recrawl after edits | Low | Emit `lastModified` from the guide's `reviewed` date. |
| 6 | Home page has 120 words and one guide link | Home gets most organic sessions but sends little equity to guides | Low | Show the guide directory (or the 6 newest guides) on the home page in server HTML. |
| 7 | Related links are 2–3 per guide and set by array index | Orphan risk grows as the catalogue grows; index links break on reorder | Low | Switch `links` from indices to slugs before adding the next batch. |
| 8 | `http://visualizer.wiki/` takes two hops (`http` → `https` apex → `www`) | Minor crawl waste | Low | Add a Vercel redirect so `http://visualizer.wiki` goes straight to `https://www.visualizer.wiki`. Domain setting, owner action. |
| 9 | GA4 traffic is dominated by owner-like desktop sessions | Misleading trends | Owner, minutes | Define internal traffic in GA4 (see 01). |
| 10 | Mobile field CWV unknown (#7 says no field data yet) | Unknown | — | Recheck in Search Console once traffic exists; run lab Lighthouse on a phone profile per release. |

Items 3–7 are code changes for a separate, small PR after review. None of them is made in this branch.

## Lint baseline

`npx eslint .` on `origin/main` (6a94d3f): **41 errors, 20 warnings**. This branch adds only Markdown and SVG files under `docs/`, so the count is unchanged (see PR description).
