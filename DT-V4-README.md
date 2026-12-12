# DT Studio V4 — Empathise master pilot

## Installation
Extract the full ZIP into a new preview repository root (index.html at root), then enable GitHub Pages. Open fasa-1-empati.html. Alternatively, extract the update-only ZIP over the existing repository root, retaining folder structure. This update includes V3 base CSS and field mapping so it can be applied to the original supplied repository as well. Do not delete the original files. Back up before overwriting.

## Scope
Only Fasa 1 UI is revised; other phase pages, original materials, data keys and backend remain unchanged. Shared figs.js is inherited from V3 (four-field image mapping fix). DEP is hidden within the active Empathise field selector, original content retained. Other phase navigation remains legacy until approval.

## Changes
Neutral cards with existing thumbnails, one recommended next activity, flat Learn/Example/Your task/Review controls (only available panels shown), persistent progress strip, compact mobile menu, responsive grids (1 column below 360px, 2 on phone, 3 at 768px+), accessible focus indicators, explicit Complete & continue on final activity panel. Completion is student-declared, not assessment or submission. Existing V3 progress key is retained; actual form storage and submission handlers are unchanged. Original artwork, notes and 41 data-k fields remain intact. The existing Manrope typeface and phase palette are retained. No separate new account or database required.

## Verification
Node syntax check passed. Static source comparison: all 9 activity HTML blocks identical to V3, all 41 data-k elements and 46 original IDs retained. Embedded Chromium test at widths 320, 390, 768 and 1440: 9 visible hub cards, 34 available panels tested at each width, one visible panel at a time, no document horizontal overflow, no page errors during tests. DTK selection displayed one matching card; BM to EN switched recommended title. Completion increased 0% to 11% and wrote progress to a simulated storage adapter at 390/1440. Local page navigation was blocked by browser environment, so the embedded test inlined CSS/scripts/static artwork and blocked external requests; real localStorage across reload, live GitHub Pages, media playback, real Google Sheet submission and real student usability remain unverified. The embedded browser test used programmatic clicks; real touch and keyboard tests remain necessary.

## Pilot checklist
On GitHub Pages: test mobile menu, 9 cards, each panel, field switch, BM/EN, input persistence across reload and resume, trainer mode, video and images, final review, backup, and test submission using a designated test group only. Observe 5–8 beginners. Do not roll out to phases 2–5 until approved.
