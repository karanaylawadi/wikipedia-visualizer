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
