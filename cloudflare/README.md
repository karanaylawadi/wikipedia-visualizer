# V27 — Cloudflare staging and cutover

- Production remains on Vercel. This configuration deploys **only** `visualizer-v27-staging` to workers.dev; no custom domain or DNS settings are included.
- The Next.js version is updated only to meet the current OpenNext peer requirement. Next's existing CLI stays available for Vercel rollback. No additional interface or guide content changes; staging follows the current production catalogue.
- Use the Workers Free plan, with no R2, paid integrations, AI secrets, or paid upgrades. AI enrichment remains disabled; ordinary Wikipedia lookup must function independently. Worker filesystem is not persistent; the optional AI artifact writer must remain disabled until a durable-storage decision is made.
- Install with `npm ci`; build with `npm run cf:build`; preview with `npm run cf:preview`; only after confirming the account plan and staging worker name, `npm run cf:deploy:staging`.
- Set the existing public GA4 measurement ID in the Cloudflare build environment (not a runtime-only variable); never copy Gemini/Redis secrets to staging. Existing hostname guard prevents analytics events from staging. Google verification metadata, canonical origin, sitemap, ads.txt, and publisher verification remain intact. Ad serving remains unchanged.

## Release gates

1. Compare production and staging: homepage, all published guide URLs and their unique cover illustrations, featured/about/privacy, metadata, canonical links, sitemap, robots, ads.txt, static asset loading; verify staging `X-Robots-Tag: noindex, nofollow` and no GA ingestion. Check search, autocomplete, guide aliases, no-result/error states, and AI endpoint refusal; test desktop and mobile. Confirm staging does not trigger ads or send query terms to GA4.
2. Measure real Workers CPU, memory, errors, and cold/warm search performance on the Free plan. The 10ms CPU limit and read-only static cache are material blockers if search fails or regresses. Do not enable paid services or relax validation to pass.
3. Inventory and preserve existing registrar nameservers, DNS records (including TXT/MX/DNSSEC), redirects, TLS, and verification before any cutover. Keep Vercel project, custom-domain configuration, and known-good deployment intact. Do not remove Vercel or transfer registration.
4. Run `node scripts/check-cloudflare-staging.mjs https://<staging-worker>.workers.dev` for HTTP parity checks. After staging passes, prepare a distinct production Worker with production canonical host only, no staging noindex wrapper, GA4 build value, and Free plan verification. Test before routing the existing www hostname. Preserve apex-to-www HTTPS redirect and existing path/query handling. Revalidate DNS and TLS externally; submit existing sitemap only if needed. Check Search Console and AdSense owner verification in their consoles.
5. Rollback: restore the previous DNS records/proxy state from the inventory and validate the existing Vercel production deployment. Do not delete the staging Worker or Vercel project while diagnosing.

No production DNS changes are authorized by this configuration.

## Cloudflare Builds setup (2026-12-26)

- Worker: `visualizer-v27-staging`; repository: `karanaylawadi/wikipedia-visualizer`; production branch of this isolated Worker: `feat/v27-cloudflare-workers`.
- Build: `npm run cf:build`; deploy: `npm run cf:deploy:staging`; root: `/`; preview builds disabled. The initial dashboard default-branch build was canceled before deployment. No custom domains or production DNS changes.
- Dashboard branch settings were explicitly saved after the initial setup. The staging URL is `https://visualizer-v27-staging.karan-aylawadi.workers.dev`; treat it as unverified until the V27 branch build succeeds and all release gates above pass. The previous default-branch build was canceled; verify the next build commit before testing.

## Production Worker & DNS Cutover / Rollback Plan (2026-12-28)

- **Production Worker config:** `wrangler.production.jsonc` (`name: "visualizer-prod"`, `main: ".open-next/worker.js"`, `workers_dev: false`, `preview_urls: false`, `observability.enabled: true`, no `staging-worker.mjs` `noindex` wrapper).
- **GA4 build-time config:** `NEXT_PUBLIC_GA4_ENABLED` defaults to `false`; without an explicit production opt-in, no tag or analytics events load. When enabled, the public-host allowlist and explicit browser consent are both required. Search terms are never event values; every event uses a route category for page location/title and the site origin for referrer. Query strings and referrer paths are omitted. Revoking consent immediately sends denied consent state before tag cleanup. Staging hosts remain excluded.
- **Browser privacy regression:** `npm run test:analytics:browser` uses a local production build, an installed Chrome browser, and a mocked Google tag/collector. It intercepts and aborts collector requests; it does not contact live Google Analytics.
- **Before enabling GA4:** an owner must check the production GA4 stream and data-retention settings, disable Enhanced Measurement page-view/history and other automatic collection, confirm Google Signals and ad-personalization signals are off, then use DebugView to verify exactly one sanitized page view per navigation, no search terms/query strings or referrer paths, and no events before consent or after rejection. The code cannot verify account-side settings; leave the build flag off until those checks and consent/legal review are complete.
- **Current DNS inventory (2026-12-29):**
  - Cloudflare zone `0398ffde9935aea91f45bdbcd52cde6b` (`visualizer.wiki`, `Free Website` plan) is `active` on authoritative nameservers `harlan.ns.cloudflare.com.` and `laylah.ns.cloudflare.com.` (`worker_routes: []`).
  - Apex `visualizer.wiki`: `A` -> `216.198.79.1` (DNS-only / Vercel, returns `HTTP 308` -> `https://www.visualizer.wiki/`).
  - `www.visualizer.wiki`: `CNAME` -> `867287730fca0b05.vercel-dns-017.com.` (DNS-only / Vercel).
  - Apex `TXT` / `MX`: none.
- **Workers Paid Readiness, Spending Controls & Bot Protection (do not activate until approved):**
  - **Pricing (`Workers Paid` only; zone remains `Free Website`):** `$5.00 USD/month` base includes `10M` requests (`+$0.30/M` overage) and `30M` CPU-ms (`+$0.02/M` CPU-ms overage); duration and egress are free.
  - **Observed 7-day staging usage (`visualizer-v27-staging`):** `4,336` requests, `0` errors, `cpuTimeP50 = 2.22 ms`, `P75 = 3.70 ms`, `P90 = 7.27 ms` (`~21,680` CPU-ms total).
  - **Monthly cost scenarios (at ~4 ms blended CPU):** `100k` req/mo = `$5.00`; `1M` req/mo = `$5.00`; `5M` req/mo = `$5.00`; `10M` req/mo (`40M` CPU-ms) = `$5.20`; `15M` req/mo bot spike (`5 ms` avg = `75M` CPU-ms) = `$7.40` (under AED 50/month).
  - **Hard Spending Controls:** Configure Cloudflare **Workers Spending Limit** (`Settings > Limits`) to `$8.00 USD` overage (`$13.00/mo` ~ AED 47.70/mo hard cap; blocks new invocations with HTTP `1103` if reached) plus email alerts at `$2` and `$5` overage.
  - **Per-Request CPU & Bot Protection:** `wrangler.production.jsonc` sets `limits.cpu_ms: 500` (vs 30s default). Keep `/guide/*`, `/featured`, `/sitemap.xml`, `/robots.txt`, and `/ads.txt` unchallenged for Googlebot/AdSense; apply 1 Free WAF Rate Limiting rule on `/results*` and `/api/*` (`> 30 req / 10s` per IP -> Managed Challenge/429). Keep `ENABLE_AI_ENRICHMENT=0`.
- **Cutover steps (only after all gates pass):**
  1. Onboard `visualizer.wiki` as a Cloudflare zone (or configure DNS records) and lower DNS TTL to 60–300s at GoDaddy/DomainControl. Keep Vercel project, custom domain, and known-good deployment intact.
  2. Deploy production Worker: `npm run cf:build && npx wrangler deploy --config wrangler.production.jsonc`.
  3. Attach `www.visualizer.wiki` custom domain to `visualizer-prod`, verify TLS issuance, and add a Cloudflare Redirect Rule for `https://visualizer.wiki/*` -> `https://www.visualizer.wiki/$1` (`308`).
  4. Verify `https://www.visualizer.wiki/` (`200`, no `X-Robots-Tag: noindex`, `G-GKMLXZ8TZB` active), `https://visualizer.wiki/` (`308` -> `www`), `sitemap.xml`, `robots.txt`, `ads.txt`, `/results?topic=Marie%20Curie`, Search Console, and AdSense.
- **Rollback steps:**
  1. Restore `www.visualizer.wiki` `CNAME` -> `867287730fca0b05.vercel-dns-017.com.` and apex `visualizer.wiki` `A` -> `216.198.79.1` (DNS-only / unproxied, or revert nameservers to `ns61/ns62.domaincontrol.com`).
  2. Confirm `curl -sI https://www.visualizer.wiki/` returns `server: Vercel` (`HTTP 200`) and `https://visualizer.wiki/` returns `308` -> `https://www.visualizer.wiki/`.
