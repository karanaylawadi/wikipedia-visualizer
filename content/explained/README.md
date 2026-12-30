# Timely explainers (drafts)

Short, source-checked explainers tied to a recent, dated development in
science, space, technology or the environment. Each one explains the science
behind the development, using the guide format, and adds:

- `contentType: "timely-explainer"` and `byline: "Team Visualizer.wiki"`
- `development`: the event, the index of its primary source, why it is timely
  now, and a `timeline` of dated events, each with its source. `eventDate` is
  the latest timeline date
- `sources[].published`: the source's own publication date (`null` when the
  page has none), plus `updated` when the page shows a later revision. Event
  dates live in the timeline and are never inferred from publication dates
- `published: null` until a reviewed release, and an honest `updated` date
- `proposedCanonicalPath`: `/explained/<slug>`
- one original static-SVG cover per draft in `<month>/covers/covers.json`

Nothing here is imported by the app. There is no `/explained/` route,
sitemap entry or index until the section and each draft pass review.

Check a month's drafts with:

```bash
node scripts/check-explainers.mjs content/explained/2026-12
```

This runs the shared guide checks (`check-content-batch.mjs` against
`content/guides`), then the explainer rules: a primary source dated within
90 days of review, the 250-word body cap, the team byline, no personal
names, and covers that are unique and static.
