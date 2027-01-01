# Batch 14: January traffic drafts (5)

These are the first five of the 15 topics in `docs/seo/january-2027-opportunity-list.md`. That file explains the demand evidence for each topic, and whether it is measured or missing. It also covers the overlap check and the cryptography evaluation.

These drafts are not imported by the app. A guide goes live only after the lead approves it, and then needs an entry in `src/field/guides.ts` and a cover in `covers/covers.json`.

| # | Slug | Sources | Readiness | Notes |
|---|---|---|---|---|
| 1 | how-does-encryption-work (targets "what is encryption") | NIST CSRC glossary (symmetric key algorithm; public key cryptography), FIPS 197, NIST IR 8547 final | ready | Diagram shows one shared key against a public and private pair |
| 2 | what-is-post-quantum-cryptography | NIST (13 Aug 2024), NIST (11 Mar 2025), NIST IR 8547 final | ready | Leaves out the CNSA 2.0 1 January 2027 date, which could not be checked on nsa.gov |
| 3 | what-is-wind-chill | NWS Understanding Wind Chill, NWS Amarillo, Environment and Climate Change Canada | ready | Chart values come from the NWS formula (see provenance) |
| 4 | what-is-a-drought | Drought.gov basics, US Drought Monitor, Drought.gov flash drought | ready | No inbound link from this batch; link from what-is-el-nino and what-is-groundwater when published |
| 5 | does-groundhog-day-predict-the-weather | NOAA Grading the groundhogs (2026 update), NCEI, Stormfax Groundhog Day History | ready | The coin toss is an arithmetic reference. Stormfax's unexplained 39% figure is not used. Publish by 26 January |

Check: `node scripts/check-content-batch.mjs content/guides/batch-14`
