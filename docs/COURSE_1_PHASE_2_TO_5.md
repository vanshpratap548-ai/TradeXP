# TradeXP Academy — Course 1, Phase 2–5 implementation

All changes belong to the draft PR `#1` on branch `fix/phase1-course1-data-integrity`. **Nothing is merged into main.**

## What was implemented

1. **Phase 2 / Content:** Lesson 1.1 "What is a Stock?" now has a concise ownership explanation, two creator-attributed, web-verified Samco YouTube resources with click-to-load privacy-conscious embeds and direct YouTube fallbacks, and a virtual-share slider + answer check. The separate Learning Hub now lists only four independently verified video URLs (Samco x2, Zerodha x1, Zerodha Varsity x1). Original in-lesson interactive slides are retained across the 15 existing course lessons; the video/ownership enrichment is a **pilot for Lesson 1 only**. The rest of the course's lesson-specific video curation is future editorial work; avoid labeling every link in the old scraped list as verified.
2. **Phase 3 / Journey:** `course-journey.html` is an interactive, keyboard-accessible, five-island module selection page with CSS perspective hover/tilt, status-based unlocking, progress indicators, per-module lessons, next-lesson links, end-of-module exam links, mobile grid fallback and `prefers-reduced-motion`. It is a **lightweight 3D-style implementation**, not a fully modeled WebGL game. `dashboard.html` links directly to the journey.
3. **Phase 4 / Sync:** `progress-sync.js` scopes local snapshot storage to account ID (guest/demo are separated), syncs completion, exam passes, XP, badges and streak to `public.tradexp_learning_state` over the **current authenticated user's Supabase session**, and falls back to local browser storage if the backend is unavailable. It reloads after newly fetched cloud progress to update legacy dashboard state.
4. **Phase 5 / QA:** A Node integrity suite and Playwright Chromium end-to-end smoke suite are in `.github/workflows/course-qa.yml` (PR and branch pushes). Automated tests check data and XP consistency, source URLs, first-lesson video and slider, unlocked/locked module selection, assessment pass + repeat XP, bad URL handling, and mobile layout.

## Required before cloud sync can be called complete

**Supabase SQL Editor (manual action):**
1. Open the Supabase project for TradeXP.
2. Execute the entire `supabase-phase4-learning.sql` migration. It only creates/updates a new table and policies; no secret keys belong in frontend code.
3. Confirm RLS is enabled, and test with **two different signed-in accounts** to verify isolated progress and account switching.
4. Complete one real lesson and quiz, sign out/in, and confirm the same state restores on a second device. Verify a normal guest never uploads state.
5. The sync is for user convenience; **client-writable XP is not anti-cheat or suitable for prizes/certificates**. If rankings or monetary rewards depend on XP, use a verified server-side award ledger.

## Review and testing

- Open PR #1 and inspect files before release. No direct production deployment has been performed.
- For deterministic tests: `node --test tests/course-phase2-5.test.cjs`.
- For browser tests: `npm install --no-save @playwright/test && npx playwright install chromium && npx playwright test --config=playwright.config.mjs tests/course-smoke.spec.mjs`.
- Click every lesson in the first course, especially the course boundary after lesson 1.3 and the module 1 quiz.
- Check `course-journey.html` at 375px, 768px, and desktop widths.
- Check embeds on devices and networks where YouTube may disallow playback; direct links are always provided.
- Other courses remain locked until their duplicated lesson IDs, titles, and assessment content have been remediated in a separate phase.

## Why this is still a draft PR

- Cloud-sync migration has not been applied to the user's live Supabase database by the GitHub code change.
- Live OAuth and cross-device progress cannot be fully verified by anonymous CI.
- The first lesson is content-curated; a full editorial video pass for all 15 lessons is not complete.
- A manual review of existing member progress and account migration is recommended before switching production traffic.
