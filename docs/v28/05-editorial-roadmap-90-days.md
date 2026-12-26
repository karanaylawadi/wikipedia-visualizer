# 90-day editorial roadmap

Window: Monday 29 Dec 2026 to Sunday 28 Mar 2027. Release in batches of 3–5 guides, as #16 asks. Each batch goes through the same gate: source check, phone check of controls, `npm run build`, `node scripts/check-guides.mjs`, owner sign-off.

Targets from #16 (20–30 guides by day 30, 50–80 by day 90) are kept as ceilings, not quotas. With one owner reviewing every guide, the plan below aims for **~25 live guides by day 90** and raises the pace only if indexing and impressions support it.

## Weeks 1–2 (29 Dec – 11 Jan): measure and fix the base

- Done 26 Dec: service account added to Search Console; first baseline pulled ([07](07-search-console-baseline.md)) and the keyword list re-ranked.
- Owner: resubmit `sitemap.xml` and request indexing for the four unindexed guides (seasons, spring vs neap tides, solar eclipse every month, solar vs lunar eclipses) and `/privacy`. A Restricted user cannot do this.
- Owner: define GA4 internal traffic.
- Refresh clouds-white first (grey-cloud FAQ), since it is the only guide already on page 4–5.
- Small code PR (separate from this one): `og:image` per guide, `datePublished`/`dateModified`, sitemap `lastmod`, home page guide links, slug-based related links. See audit items 3–7.
- Review the five drafts in this PR. Fix any **[check]** item.

## Weeks 3–4 (12 – 25 Jan): batch 1, four drafts

- Build visuals and publish drafts 1–4 (ocean blue, blood moon, moon illusion, stars twinkle) after review.
- Refresh two existing guides with FAQ answers for real variants: double rainbows [7, 8] and sky-blue [3, 5].
- Recheck index status of all guides; any still not indexed after the resubmission get looked at for thin content first.
- Request indexing for the new URLs in Search Console.
- Live total: 12 guides.

## Weeks 5–6 (26 Jan – 8 Feb): batch 2, daylight and Moon geometry

- Publish draft 5 (day length) plus solstice vs equinox [42] and daytime Moon [27].
- Refresh seasons [40] and moon-phases [30].
- Live total: 15 guides.

## Weeks 7–8 (9 – 22 Feb): first data review

- Check impressions and position per new URL. Note which clusters show impressions at all.
- For any page at position 5–20 with impressions: test a clearer title or a better first answer, one change at a time.
- Publish umbra vs penumbra [21–23] and annular vs total [24]. Re-measure clouds-white after its refresh.
- Live total: 17 guides.

## Weeks 9–10 (23 Feb – 8 Mar): expand the winners

- Pick the strongest cluster by impressions. Publish three P2 guides in it (for example halos and sun dogs, snow vs ice, sun colour if cluster A leads; supermoon, upside-down Moon if B leads).
- Add cluster headings on `/featured` for clusters with five or more guides.
- Live total: 20 guides.

## Weeks 11–12 (9 – 22 Mar): tides and water, plus refreshes

- Publish what causes tides [48] and how many high tides a day [47], and why ice floats [49] if cluster E shows demand.
- Merge or redirect any two pages that Search Console shows competing for the same queries.
- Live total: 22–23 guides.

## Week 13 (23 – 28 Mar): quarter review

- Report organic clicks, impressions, CTR, sessions, engaged sessions, guide-to-guide click rate and indexed guides against the 28 Dec baseline.
- Decide the next quarter's pace from evidence. Revisit AdSense readiness (see 06) with the real content count and traffic.

## Weekly routine (about 1 hour)

1. Pull Search Console pages and queries for the last 7 and 28 days.
2. List pages at position 5–20 with impressions, and pages with impressions but no clicks.
3. Pick at most two edits for the week. Log each change with its date so its effect can be read later.
4. Note new query phrasings that point to a missing guide.
