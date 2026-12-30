# Workflow: educational explainers from current events

Recommended for January 2027 and after. It applies to `content/explained/`
drafts and depends on the lead approving a `/explained/` section. Until then,
drafts stay unpublished.

## What qualifies

A development qualifies only if all four are true:

1. **Dated primary source, 30 days old or less.** Examples: NASA, NOAA, USGS, ESA,
   CERN, NSF, or a peer-reviewed paper or its institution's release. News
   coverage can point to a story but is never cited for a fact.
2. **An explanatory question that lasts.** Readers should still ask it in six
   months ("why was the Atlantic so quiet?", "how does the ISS stay cool?").
   Skip pure announcements: contracts, awards, launches with no science to
   explain, personnel news.
3. **No duplicate.** It must not repeat a live guide or another explainer.
   Name at least two existing guides it links to.
4. **A visual the source does not already give.** For example, a comparison,
   cycle, process or shared-scale chart built from sourced numbers.

## Steps

| Step | What happens | Tooling |
|---|---|---|
| 1. Sweep | Once a week, manually read the newsroom pages of the primary sources above. No paid news APIs, feeds or automated aggregation. | Browser |
| 2. Shortlist | Score candidates against the four tests. Post the shortlist with intent and dedup notes on the coordination issue before drafting. | #36 |
| 3. Draft | Use the guide schema plus `development.timeline` (event dates) and `sources[].published` (publication dates). Cite at least two sources: the news primary plus one background source. Keep the 250-word cap, and attribute to Team Visualizer.wiki only. | `content/explained/<yyyy-mm>/` |
| 4. Check | Run `node scripts/check-explainers.mjs content/explained/<yyyy-mm>`. Render every diagram state and the cover. | Local |
| 5. Independent review | A second agent or person re-reads every sentence against its source and logs findings and fixes in `docs/seo/timely-explainers-review-<yyyy-mm>.md`. | PR review |
| 6. Release | Lead approval only. Use honest `datePublished` and `dateModified`, and show the event timeline on the page. No news sitemap unless separately approved. | Lead gate |
| 7. Maintain | Re-check figures at 30 and 90 days. When a story ends, keep it as a dated explainer with an "updated" note, or fold its lasting part into an evergreen guide with a reviewed redirect. | Monthly |

## Pace and measurement

- **Pace:** 40 explainers in January is a ceiling, not a quota. Start at two
  or three a week while the section is new. Raise the pace only once
  independent review keeps up without findings slipping through.
- **What to measure:** Search Console impressions and clicks per explainer at 28
  days, plus internal clicks into the linked guides. No search volumes or
  rankings are assumed. If explainers show no impressions after two months,
  move the effort back to evergreen guides.
- **Feed the evergreen library:** each explainer should name one evergreen
  guide it supports or reveals as missing (for example, the X-59 explainer
  suggests a "what is a sonic boom" guide).

## First set (December 2026)

Five drafts are in PR #49. The review record is
`docs/seo/timely-explainers-review-2026-12.md`.
