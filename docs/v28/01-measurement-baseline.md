# Measurement baseline (26 Dec 2026)

## Access check

> **Update, 26 Dec 2026 (later the same day):** Karan added the service account as a Restricted user on `https://www.visualizer.wiki/`. Search Console now works for that property. See [07-search-console-baseline.md](07-search-console-baseline.md) for queries, pages, CTR, positions and index status. The table below records the first attempt.

The local read-only service-account key (kept outside the repo, never committed) was used for both APIs.

| Source | Result |
| --- | --- |
| GA4 Admin API, account summaries | **Works.** One account, one property: `properties/544258394` (Visualizer.wiki). |
| GA4 Data API, `runReport` | **Works.** Figures below. |
| Search Console `sites.list` | Returns HTTP 200 with **no properties**. The service account has not been added to any Search Console property. |
| Search Console `searchAnalytics.query` | **HTTP 403** for `sc-domain:visualizer.wiki`, `https://www.visualizer.wiki/` and `https://visualizer.wiki/`: "User does not have sufficient permission for site '…'. See also: https://support.google.com/webmasters/answer/2451999." |

**Fix (owner action, about 2 minutes):** in Search Console, open the `https://www.visualizer.wiki/` property → Settings → Users and permissions → Add user → paste the service account's `client_email` → permission **Restricted** (read-only). No code change is needed; the same query script will then return clicks, impressions, CTR and position by query and page.

Until then, query-level keyword, impression, CTR and ranking analysis was **unknown** (now resolved, see 07). The owner's 20 Dec comment on #7 says a private 28-day Search Console baseline exists outside the repo; it was not available to this review.

## GA4: all channels

Sessions / engaged sessions / users / views. 28-day window is 28 Nov – 25 Dec 2026; prior period 31 Oct – 27 Nov; 90-day window 27 Sep – 25 Dec.

| Channel | Last 28 days | Prior 28 days | Last 90 days |
| --- | --- | --- | --- |
| Direct | 63 / 22 / 27 / 127 | 6 / 1 / 6 / 7 | 89 / 27 / 48 / 163 |
| Referral | 17 / 4 / 3 / 31 | 0 | 18 / 5 / 4 / 34 |
| **Organic Search** | **5 / 2 / 5 / 7** | **2 / 2 / 2 / 4** | **12 / 6 / 11 / 18** |
| AI Assistant | 4 / 3 / 2 / 10 | 1 / 1 / 1 / 5 | 7 / 6 / 5 / 19 |
| Total sessions | 89 | 9 | 127 |

## GA4: organic landing pages

| Landing page | 28 days (sessions / engaged) | 90 days |
| --- | --- | --- |
| `/` | 4 / 2 | 10 / 6 |
| `/guide/why-are-clouds-white` | 1 / 0 | 1 / 0 |
| `(not set)` | 0 | 1 / 0 |

No other guide has received an organic session in 90 days.

## GA4: page views (all channels, 28 days)

`/` 84 · `/results` 52 · `/guide/why-are-clouds-white` 21 · `/guide/solar-vs-lunar-eclipses` 6 · `/guide/why-is-the-sky-blue` 6 · `/featured` 5 · `/guide/spring-tides-vs-neap-tides` 1.

## Reading the numbers

- Organic search is about 5 sessions a month. The 100,000 target is roughly 20,000 times the current level, so the first milestones in #16 (1K, then 10K) are the realistic planning horizon.
- In the last 28 days 86 of 89 sessions were desktop and 51 came from India. Combined with 63 Direct sessions, this pattern fits owner and test traffic more than public readers. V25 excluded preview and local hosts, but production visits by the owner still count. **Recommend** adding a GA4 internal-traffic rule (owner IP or a `traffic_type` cookie) before using GA4 for trend decisions. This is a settings change for Karan, not made here.
- `/results` gets 52 views and is correctly `noindex`. It is a product surface, not an SEO surface.
- Prior duplicate page-view risk noted on #7 is still unmeasured here; DebugView is needed for that.

## Reproduce

The query script lives outside the repo (it reads the key from `~/.config/visualizer/`). It requests scopes `analytics.readonly` and `webmasters.readonly` only and never prints key material. Ask in the PR thread if you want it committed under `scripts/` with the key path read from an environment variable.
