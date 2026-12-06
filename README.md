# SteadyRoots V4 — premium local-first prototype

**Invest Smart. Grow Wise.**

This V4 update retains the V2 single-file application and data model while applying a richer premium visual layer based on the approved dashboard reference: warm ivory ambience, forest-emerald emphasis, restrained gold, rounded elevated surfaces, refined serif headings, responsive bottom navigation, reduced-motion support and a gently animated tree-inspired Coach launcher.

## Run locally

Use a local web server (recommended for PWA/service-worker behaviour):

```bash
python -m http.server 8000
```

Open `http://localhost:8000` from this folder. The app is also usable as a local HTML page, but service-worker installation requires localhost or HTTPS.

## V4 additions

- Dependency-free calculation core in `finance-engine.js` for INR conversion, goal future value/funding, accumulation projection, age and future-date validation.
- Goal save validation prevents a new goal from being saved with a past or invalid achievement date.
- Goal date picker defaults to a future-date minimum; profile age uses completed calendar years.
- Versioned V4 service-worker cache with stale-cache cleanup and offline document fallback.
- Deterministic calculation tests in `tests/finance-engine.test.js`.

## Existing implemented prototype features

- Home, Wealth, Goals, Growth and More navigation.
- Household profile with DOB and expected-retirement date pickers; age is calculated from DOB.
- Asset catalogue, reusable custom instrument names, original currencies, country, owner, valuation date and valuation source.
- INR-equivalent consolidation using editable FX assumptions; missing foreign exchange assumptions are explicitly excluded and flagged.
- Goal planning with **Today's Goal Value**, achievement date, goal-specific inflation, already-saved amount, expected return and monthly contributions; future cost and indicative funding gap are calculated.
- Income/expense entries and loan records with recorded EMI overview.
- F&O positions are separately classified from long-term assets, with user-entered values (not broker risk analytics).
- Financial Freedom Twin with base/stressed/optimistic accumulation projections and a clearly labelled illustrative 4% withdrawal reference.
- Deterministic, rules-based local Coach that explains recorded data.
- Living Wealth Tree habit visual, local JSON backup/restore, CSV holdings export and local-data deletion.
- Responsive layout, refined visual styling, hover/press feedback, tree motion and reduced-motion preference handling.
- PWA manifest and service worker.

## Not implemented / external dependencies

- **No custom rendered 3D avatar asset was generated.** The launcher uses the existing inline SVG tree mark with CSS depth, lighting and restrained motion. This is a visual fallback, not a true 3D character or Three.js scene.
- No live AI API; Coach responses are deterministic rules, not generative AI.
- No authentication, cloud sync, household sharing, encrypted server storage or recovery across devices. Records are held in browser `localStorage` on this device.
- No live market prices, NAVs, official interest rates or exchange rates. FX inputs are user-maintained planning assumptions.
- No bank, broker, Account Aggregator, insurance, tax, payments or remittance integration.
- No production-grade portfolio health score, comprehensive insurance needs analysis, tax engine, full F&O margin/MTM/max-loss engine, advanced loan amortisation/prepayment model or PDF/Excel report engine.
- No corporate wellness portal, employer dashboard or white-label administration.
- Legal disclosures are prototype notices, not lawyer-approved Terms, Privacy Policy or evidence of regulatory compliance.

## Validation performed for V4

- `node --check finance-engine.js`: **passed**.
- Extracted inline application JavaScript and ran `node --check`: **passed**.
- `node --check sw.js`: **passed**.
- `node tests/finance-engine.test.js`: **passed**, 14 assertions.
- `manifest.webmanifest` JSON validation: **passed**.
- Static HTML audit: 83 IDs, no duplicate IDs.
- Chromium headless screenshot attempt did not complete before timeout; visual rendering and browser interaction remain unverified.
- The premium visual styling from V3 remains in place; V4 focuses on calculation separation, validation and PWA cache correctness.
- No live integration, credentialed service, or production deployment was performed.

## Before any public launch

1. Run browser-based end-to-end tests for every form, navigation path, backup/restore and calculation.
2. Add unit tests for goal future-value timing, FX conversion, accumulation and withdrawal scenarios; independently validate financial assumptions.
3. Move to a modular typed application with server-side secrets, authentication, consent management, encrypted storage, audit trail, backups and strict per-user access controls.
4. Complete security, accessibility, privacy and Indian regulatory/legal reviews (including DPDP requirements and any applicable SEBI/RBI perimeter analysis).
5. Verify employment-contract, IP ownership and outside-business/conflict requirements before commercialising.

**This is an improved prototype, not a production-ready financial application or investment-advice service.**


## V4.1 Coach avatar update

- Added an original, generated botanical human portrait at `assets/steadyroots-ai-coach.webp` (transparent WebP, approximately 150 KB).
- Replaced the generic inline tree launcher glyph with a circular portrait launcher, subtle gold aura, restrained floating motion and keyboard focus treatment.
- Added the portrait to the versioned service-worker precache for offline use after installation.
- The Coach conversation remains the existing local rules-based prototype; no remote AI model or API credentials are configured.

## Android APK status

This source package is a browser/PWA application. An installable Android APK was **not built**: this execution environment has no Android SDK, Android build-tools, Gradle installation or configured Android signing key. A valid APK requires an Android wrapper/build project, SDK/build-tools and a signing configuration. The updated PWA source is provided without mislabelling it as an APK.
