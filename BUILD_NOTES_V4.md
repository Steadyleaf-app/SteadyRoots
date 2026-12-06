# SteadyRoots V4 build notes

## Source audit
- Extracted and inspected the supplied `SteadyRoots_Premium_Prototype_V3.zip` archive.
- Confirmed the baseline is a single-page HTML/CSS/JavaScript application with browser `localStorage`, a PWA manifest/service worker and existing SteadyRoots brand assets.
- Preserved the existing storage key `steadyroots_india_free_v2` to keep V2/V3 local records readable.

## V4 implementation
- Added `finance-engine.js`, a dependency-free calculation core for INR conversion, goal future value/funding, accumulation projection, age and date validation.
- Added future achievement-date validation to new goal submissions and a future-date minimum to the goal date picker.
- Changed profile age display to completed calendar years.
- Versioned the service-worker cache to V4, added stale-cache cleanup and an offline document fallback.
- Added deterministic tests in `tests/finance-engine.test.js`.
- Updated the prototype consent version to 4.0 and refreshed the README.

## Product requirements still outstanding
- Rebuild as a modular typed application with automated browser-level interaction tests.
- Produce the requested original, non-cartoonish tree-inspired 3D AI avatar and cinematic startup/growth experience; the current illustration remains SVG/CSS only.
- Implement the richer Living Wealth Tree growth logic across goals, savings discipline, expense reviews, debt reduction, emergency reserves and protection milestones.
- Implement animated 3D switches and polished transitions consistently across modules.
- Complete the broader household financial planning scope: emergency reserve, insurance/protection, stress testing, family/household collaboration, detailed loan amortisation/prepayment, comprehensive F&O risk, portfolio health and tax-aware reporting.
- Build optional consent-based AI with deterministic fallback; no AI provider credentials are configured.
- Implement the approved India-focused free consumer model and future corporate/white-label offerings; no corporate portal or white-label administration exists in this prototype.

## External dependencies / limitations
- No backend, authentication, cloud sync, household sharing or encrypted server storage.
- No live market prices, NAVs, FX feed, bank/broker/Account Aggregator, insurance, tax, payments or remittance integrations.
- No public deployment, credentialed integration or production security/legal review.
- The Coach remains deterministic and local, not a live AI service.

## Validation completed
- `node --check finance-engine.js`: passed.
- Extracted inline application JavaScript and ran `node --check`: passed.
- `node --check sw.js`: passed.
- `node tests/finance-engine.test.js`: passed, 14 assertions.
- `manifest.webmanifest` JSON validation: passed.
- Static HTML audit: 83 IDs, no duplicates.
- ZIP integrity check: passed (`unzip -t`).
- Chromium headless rendering did not complete before timeout. A rendered-screen review, end-to-end button/form test and cross-browser test are therefore not claimed.
