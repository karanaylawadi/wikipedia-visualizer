# AdSense content readiness (ads kept off)

Reviewed 26 Dec 2026. No ad code was added, no ad setting changed and no review requested.

## Current state

| Requirement | State | Evidence |
| --- | --- | --- |
| Site ownership signal | Present | `google-adsense-account` meta in `src/app/layout.tsx`; `/ads.txt` returns 200 (added in V24). |
| Ad code on pages | None | No `adsbygoogle` or `pagead2` script anywhere in `src/`. |
| Commercial-eligible hosting | **Not met** | Vercel team is on Hobby (confirmed on #16, 26 Dec). Vercel terms limit Hobby to personal, non-commercial use. |
| Consent for EEA, UK and Switzerland | **Not met** | No Google-certified CMP is configured. Google requires one for serving ads to those users. |
| Privacy disclosure for ads | **Not met** | `/privacy` covers Wikipedia lookups, Gemini, Vercel and Google Analytics, but says nothing about advertising cookies or Google's ad partners. |
| About / contact / editorial standards | Met | `/about` names the owner, explains AI assistance, sources and corrections. |
| Original, useful content | **At risk** | 8 guides with original interactive visuals, but ~120–200 words of explanation each and one source per guide. |
| Navigation | Met | Header, `/featured` directory, related links on every guide. |
| Traffic | Very low | 5 organic sessions in the last 28 days (GA4). |

## Main risk: "low value content"

Google does not publish a minimum page count. The rejection reason most often reported for small sites is low-value or thin content. Eight short pages, a home page of 120 words and a lookup tool marked `noindex` give a reviewer little to judge. Applying now would likely waste a review cycle.

## What to do before asking for review

1. Reach roughly 20+ substantive guides, each with an original visual, a 500–800 word explanation, a second independent source, and a reviewed date. (A working target, not a Google rule.)
2. Move to a hosting arrangement that permits commercial use. Compare Vercel Pro against an alternative with measured costs, as #16 already plans. Owner decision.
3. Add a certified CMP and update `/privacy` to describe ad cookies and partners, before any ad code ships.
4. Keep `/results` and any AI-generated text `noindex` and ad-free.
5. After approval, start with one responsive unit after the facts on editorial guides only, as written in `docs/V21_GROWTH.md`.

## References

- https://support.google.com/adsense/answer/9724 (AdSense eligibility)
- https://support.google.com/adsense/answer/13554116 (certified CMP requirement)
- https://support.google.com/publisherpolicies/answer/11190248 (publisher policies)
- https://vercel.com/legal/terms (Hobby limits)
