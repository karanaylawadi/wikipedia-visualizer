# Visualizer.wiki growth plan

## What counts as success

Use Google Search Console Web clicks for the verified domain over a rolling 28 days. Treat 100,000 clicks as a target. Record the current 28 days, prior 28 days and branded share before forecasting. The Vercel project has no Web Analytics enabled and a Google HTML verification tag does not prove access to the property.

Separate /guide/ discovery from /results lookup. Search results are noindex and excluded from the sitemap and ads. Guides have HTML answers, a manipulable figure, cited reading and links to other guides. Google can choose whether to index them. Never publish automatic Wikipedia mirrors. Measure clicks per guide, index coverage, impressions, CTR, country and device weekly. Compare like queries at similar positions. Keep query text out of custom events.

## First twelve weeks

1. After production approval submit https://www.visualizer.wiki/sitemap.xml in Search Console, inspect all six guide URLs, test mobile field performance and confirm canonical URLs. Check Google Analytics for duplicate page views before relying on its totals.
2. Weeks 2–4. Use query impressions to select the next guides. Candidates include why the Moon is visible in daylight, how a lunar eclipse differs from a solar eclipse, why clouds look white, and how latitude changes day length. Build a new comparison for each. Check the claims against primary sources, verify controls and short answers on a phone, and sign off before publishing.
3. Weeks 5–8. Update pages with impressions but weak click-through. Compare titles, introductory answers and diagrams one change at a time. Offer useful teaching graphics to science educators. Never buy links. Track external citations and repeat visits.
4. Weeks 9–12. Expand only the subjects that show demand. Merge pages that answer the same intent. At 250 monthly clicks per guide the goal takes 400 productive guides. At 1,000 it takes 100. Replace those scenarios with observed distribution and track the median as well as the top ten. Do not use either as a publishing quota.

## Publishing a guide

Add a unique entry in src/field/guides.ts and a meaningful interactive comparison in Diagram.tsx plus a cover in Art.tsx. Preserve existing indices when adding related links. Check independent references, attribution, clarity and small-screen usability. Run npm run build then node scripts/check-guides.mjs. Recheck the /featured catalogue and sitemap. A Wikipedia search never automatically creates a guide.

## Revenue experiment

Keep ads off until the domain has publisher approval, a commercial hosting plan, accurate disclosures and a working consent setup. Confirm Google’s certified CMP requirements for users in the EEA, UK and Switzerland. Verify the real publisher ID and ads.txt in AdSense. Do not invent a publisher ID or deploy empty slots.

Start with one responsive display unit after the facts and sources on original guides only, well separated from controls. Label it Advertisement and reserve dimensions only when eligible. Compare against an ad-free group. Monitor page RPM, impressions, engaged reading, outbound guide clicks, mobile layout shift and ad policy alerts. Pause if layout shift exceeds 0.1 or engagement materially falls. Avoid interstitials, auto-refresh, download-like buttons, or encouraging ad clicks.

Page RPM = estimated revenue × 1,000 / eligible page views. At 100,000 eligible views and a hypothetical $3 RPM, gross revenue is $300. Search clicks and monetized views differ. Deduct hosting, generation, editorial and consent costs. Track contribution by guide cluster.

## Infrastructure

Stay with Vercel for the preview and initial Next.js launch. Verify the actual team plan before advertising. Hobby is limited to personal or non-commercial use. Review Pro and usage costs against actual invoices. If cost or runtime limits warrant a move, benchmark Cloudflare Workers with OpenNext on a preview domain. Check caching, image handling, Node compatibility, writable storage assumptions and optional AI timeouts before any DNS change. Static delivery is cheap on either architecture. No automatic paid upgrades.

The main branch used for this rebuild was V19. Keep any local V20 experiments separate. Initial search uses one Wikipedia query, a six-hour result cache, and no Gemini calls. Optional enrichment retains the legacy pipeline and can be slow. Recheck AI outputs and protect the endpoint against abuse before advertising it widely. Use preview logs to confirm cache behavior on the actual host.

## References

- https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- https://support.google.com/publisherpolicies/answer/11190248
- https://support.google.com/adsense/answer/13554116
- https://vercel.com/legal/terms
- https://vercel.com/pricing
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
