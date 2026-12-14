# SMART DT STUDIO V4.9.0 — STAGE 2 FIXED (revision s2.1)

Cumulative Stage 1A + 1B + 1C + Stage 2 update for the existing repository `juliemarlina-collab/DT-PROJECT-1-SESI-II-2026-2027`. Supersedes the earlier Stage 2 ZIP. This is an update package, not a standalone site. No remote repository writes were made.

## Deploy
1. Back up the existing repository. Prefer a testing branch based on current `main` for the first deployment.
2. Extract this single ZIP into the existing repository root and replace matching files, retaining all folder paths. Keep the existing assets, unchanged CSS, JavaScript, configuration, backend and other pages. No earlier Stage 1 or Stage 2 ZIP needs to be applied first.
3. Commit: `V4.9.0 - Stage 2 fixed learning studios`.
4. On the deployed test site, open the five phase pages, use a sample answer, try the nine Hab slots, Next/Previous, Review and a Panduan deep link. On Idea/Prototaip/Uji, open an activity report and save/reopen a sample sketch or image. If these checks are satisfactory, merge into main. Stage 3 is not a prerequisite for Stage 2 deployment.

## Repair
- Includes `js/fasa/preview.js`, byte-for-byte identical to GitHub main blob `0bea37b69dbe4b1936a55b81f47d1e28f4b6fe97`.
- Loads preview before Hab 3×3 and activity controllers on all five pages. Changes cache revisions on included script/style references to `4.9.0-s2.1`.
- Previous missing-dependency test regression was in an assembled local fixture. The current main already contains preview.js; no live production failure is asserted.
- All 31 original activities, existing fields, images and DT48 visual workspace modules remain. Evidence-based completion and Stage 1A–1C are preserved. No changes to original artwork, landing page, external submission handler or Google Apps Script.

## Existing repository dependencies (keep)
The following existing dependencies were verified present in GitHub main during inspection: `css/style.css`, `css/hub.css`, `css/studio-nav.css`, `css/guidance-v3.css`, `css/guidance-v4.css`, `css/workspace-v44.css`, `css/ideate-v46.css`, `css/ideate-v461.css`, `css/lab-v48.css`, `js/core/hasil.js`, `js/fasa/figs.js`, `js/fasa/workspace-ideate-v46.js`, `js/fasa/workspace-lab-v48.js`, `js/fasa/creative-v46.js`. Keep them unchanged. Keep `panduan.html`, `index.html`, `ringkasan.html`, existing configuration, other original pages, and artwork/assets.

## Checks
After extracting into the full repository, `python tests/stage2-preflight.py .` checks local script and CSS dependency paths and directory activity targets. The browser harness requires Python beautifulsoup4 and Playwright/Chromium. Run `python tests/stage2-dom.py .` and `node tests/stage1a.cjs .`, `node tests/stage1b.cjs .`, `node tests/stage1c.cjs .`, `node tests/v490-logic.cjs .` from the full repository root. See TEST-REPORT-STAGE-2.md for actual scope and limitations.
