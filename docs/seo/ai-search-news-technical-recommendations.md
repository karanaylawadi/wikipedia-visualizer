# AI search and News Explained technical recommendations

## Scope

This is a technical implementation recommendation. It does not promise AI-search
visibility or indexing.

## AI crawler policy

Keep the current `User-Agent: *` allowance and sitemap. The public content is
already reachable by Googlebot, Bingbot, OAI-SearchBot and PerplexityBot using
normal Cloudflare routing. Preserve no unnecessary policy changes for
GPTBot because training use differs from search indexing.

## News Explained

Do not create `/explained/` routes or Article publication until an editorial
review confirms a recent, verified news event.

For each future article, add only truthful metadata:

- stable canonical URL under `/explained/<verified-slug>`
- `Article` or `NewsArticle` JSON-LD
- `headline`, `description`, `datePublished`, `dateModified`, `author`,
  `publisher`, `isAccessibleForFree`, `mainEntityOfPage`, `image` and citations
- no fabricated editorial or human-review claims
- publication and modification dates derived from the CMS or source record
- inclusion in a dedicated news sitemap only after publication
- `NewsArticle` only for genuinely newsworthy, time-sensitive reporting
- `Article` for durable explainers that are not news

Keep the existing guide sitemap separate unless news pages pass a route and
canonical review. A news sitemap should contain at least one qualifying URL and
the full XML sitemap must remain discoverable from `robots.txt`.

## Fixed AI-search baseline

Use the following small, repeatable query set once each product has an
authenticated or otherwise permitted read-only interface:

- "What color is the Sun?"
- "Why is the sky blue?"
- "Why does the Moon change shape?"
- "What causes spring tides?"
- "How do solar and lunar eclipses differ?"
- "How do clouds scatter light?"

Record only: cited Visualizer URL, cited page title, answer presence and a
timestamp. Do not report a rank or traffic number until repeat observations
exist. No paid API is required or authorized for this baseline.

The live baseline remains BLOCKED from this automation session because it
requires an authenticated AI interface or an authorized search endpoint.
Crawler reachability is not citation evidence.

## Legacy Worker build triggers

The legacy Worker build failure is isolated from public production if the active
`visualizer-prod` route remains separate. Do not disable the production
deployment worker or rollback versions. The safe dashboard recommendation is:

- remove redundant legacy PR/preview build triggers once no branch depends on them
- retain build access for `main` or a separate staging worker
- keep `visualizer-prod` and all recorded versions intact
- remove a trigger only after the owner confirms the dashboard and OAuth scope
