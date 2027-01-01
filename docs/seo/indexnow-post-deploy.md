# IndexNow Post-Deploy Runbook

Free IndexNow notifications (`https://api.indexnow.org/indexnow`) run **only after** a verified `visualizer-prod` deployment and **only for** genuinely changed, canonical public URLs.

## Rules

1. Never run IndexNow from a PR branch or before production deployment succeeds.
2. Live verification of `https://www.visualizer.wiki/c8d4a91f3b7e2058a41c6e9f0b2d8347.txt` (`HTTP 200`, exact key body) and every submitted URL (`HTTP 200`, no redirects) is mandatory and cannot be bypassed.
3. Only canonical URLs in the published catalog allowlist (published `/guide/*`, approved `/explained/*`, `/topics/*`, `/`, `/featured`, `/about`, `/privacy`) are accepted. Held drafts, `/results`, query strings, and hashes are rejected.
4. No daily full-site pings or polling.

## Single Post-Deploy Invocation

After `visualizer-prod` is deployed from `main` and verified:

```bash
npm run seo:indexnow -- --since <last_verified_prod_sha> --head <new_verified_prod_sha>
```

Use `--dry-run` first to inspect the exact `urlList` and count:

```bash
npm run seo:indexnow -- --since <last_verified_prod_sha> --head <new_verified_prod_sha> --dry-run
```

## Initial Release After PR #73

Once PR #73 is merged to `main` and deployed to `visualizer-prod`, run once against the pre-#72 baseline `bb4c1c6d640c852cf0bcfc92fdefdb39bea68245` and the verified deployed `main` SHA:

```bash
npm run seo:indexnow -- --since bb4c1c6d640c852cf0bcfc92fdefdb39bea68245 --head <verified_main_sha>
```

Record the HTTP status (`200` or `202`) and `urlCount` in Issue #36 (note: IndexNow confirms receipt of change notifications, not indexing).
