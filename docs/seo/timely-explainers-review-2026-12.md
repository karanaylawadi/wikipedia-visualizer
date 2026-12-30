# Timely explainers: editorial review, December 2026

Scope: the five drafts in `content/explained/2026-12/` (PR #49). Reviewed on 30
December 2026 by re-reading every primary source and checking each sentence of
the answer, body, facts, FAQ and diagram notes against it. The drafts remain
unpublished. There is no route, sitemap entry or index for them.

## Result

All five drafts are factually supported by dated primary sources. The review
found one factual gap and two weak citations, and fixed them:

| Finding | Fix |
|---|---|
| ISS: the draft described two repair spacewalks. NASA's 24 Dec post shows a first spacewalk on 24 Dec that stalled on a stuck alignment clamp. | Body and facts now describe three spacewalks (24, 27, 29 Dec), each cited to its own NASA post. |
| Hurricanes: the main source was the NESDIS satellite summary, which has no seasonal averages for hurricanes. | Now cited to NOAA's own season wrap-up release, which gives averages (14/7/3 Atlantic, 15/8/4 eastern Pacific), the Polo pressure record, the ACE record and Isaias's landfall date. The chart now compares hurricanes as well as named storms. |
| Kīlauea: the episode 59 source is USGS's rolling "volcano updates" page, which will roll on. The stable USGS HANS notice pages did not load from this environment. | Source carries a note naming the 28 Dec daily update and saying to archive it before publication. |

Event dates and publication dates are now separate fields. Each draft has a
`development.timeline` of dated events, each with its source. Each source has
its own `published` date, and `updated` where the page shows a later revision.
`check-explainers.mjs` enforces both and requires `eventDate` to match the
latest timeline event.

## Evidence by draft

| Draft | Event dates (what happened) | Primary sources (published) | Original value beyond the source |
|---|---|---|---|
| 2026 Atlantic hurricane season | Isaias forms 7 Oct, lands 9 Oct; season ends 30 Nov | NOAA release (24 Nov); NOAA AOML El Niño explainer (undated) | Puts both basins side by side on one shared-scale chart. Explains how one El Niño suppressed one ocean and fed the other. Links the timing of El Niño's Atlantic effect (Sep–Nov) to the late first hurricane. |
| ISS cooling | Loop B fails 21 Dec; spacewalks 24, 27, 29 Dec | NASA ISS blog (21, 24, 27, 29 Dec); NASA ATCS overview (undated) | Explains the water-to-ammonia heat path and why two separate loops exist, which the repair blog posts do not. The 4-step diagram is original. |
| X-59 | First NASA-led flight 10 Dec; 50th flight 15 Dec | NASA Quesst blog (3 Dec explainer; 16 Dec flight report) | Contrasts a typical boom with the X-59's shaped shocks in one comparison. Links to existing guides on sound and flight. |
| Artemis III | Plan announced 13 May; SLS rolls to Pad 39B 28 Dec | NASA plan (13 May, updated 19 May); NASA missions blog (28 Dec, updated 29 Dec) | Answers the question the news leaves open (why no landing). Corrects the common belief that Artemis III is the landing. Shows the mission profile as a diagram. |
| Kīlauea | Eruption begins 23 Dec 2024; episode 58 ends 14 Dec; two years 23 Dec; episode 59 on 28 Dec | USGS Volcano Watch (23 Dec); HVO daily update (28 Dec); USGS listing of the Science study (8 Oct) | Turns daily eruption notices into the inflate–fountain–deflate cycle. Says plainly that the trigger is still an open research question. |

Claims that are deliberately not made: the ISS ammonia loops' 35 kW
figure is attributed to NASA's overview, which predates 2026. Spacewalk serial
numbers are not quoted, because the NASA posts we read gave conflicting counts. The
X-59's expected loudness is not given, because NASA has not published it.

## Remaining before any publication

1. Independent editorial review and lead acceptance (readiness stays `checked`).
2. A decision on whether a `/explained/` section is justified. If it is, build
   it in a separate staging-only branch with `Article` metadata, the event
   timeline shown to readers and no news sitemap until approved.
3. Archive the rolling Kīlauea source, and re-check every figure on the day
   of publication. Explainers are dated and can go stale.
