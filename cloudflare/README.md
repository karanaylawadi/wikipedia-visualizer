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
