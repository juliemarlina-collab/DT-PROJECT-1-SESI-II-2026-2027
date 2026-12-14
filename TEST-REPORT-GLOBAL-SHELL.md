# Test report — V4.9.0 Global Shell & Branding

## Passed
- Source baseline: all 12 student-facing HTML files and 3 modified guidance files matched current GitHub `main` blob SHA before edits. Baseline recorded in SOURCE-BASELINE-SHELL.json.
- HTML comparison: all `<main>` contents, `data-k` fields, IDs, existing artwork and activity references unchanged; exception only the two BM/EN mood-question strings in Home.
- Guidance comparison: only the shell-activation guard added to the three phase navigation scripts. Existing learning logic unchanged.
- Node syntax checks for all four included JavaScript files.
- Chromium DOM/layout tests: all 12 pages × 6 viewport widths (320, 360, 390, 768, 1024, 1440px), one header/footer, menu closed at narrow widths/open by tap, Escape close, BM/EN switch, no overlapping header controls, footer after main and no header/footer container overflow.
- All four Home rule cards and their nested language spans checked at 6 widths in BM and EN, no double borders/shadows or card/text overlap.
- One absolute `og:image` per active page, correct 1200×630 JPEG, 512×512 logo and 192×192 favicon.
- Shared generator run twice: all pages already synchronized, no duplicate metadata or repeated changes.

## Test environment and limits
Tests used Chromium with actual HTML, reconstructed exact current shared `style.css` (Git blob SHA 648979a7eb5834372c901a2b4ce0c1ce147f5775), available Stage 2 JS/CSS and relevant header/footer rules inspected from guidance-v3/v4 and workspace-v44. The three full workspace stylesheets and photographic assets were not all locally available; this is a focused shell test, not a full live artwork/learning-workspace visual audit. Browser network navigation was blocked, so HTML/CSS/JS were inlined and URL/localStorage simulated. No live GitHub deployment, external survey submission, IndexedDB testing, or WhatsApp/Telegram crawler/cache verification. No claim of full Stage 3/4 or production end-to-end verification.

## Chromium output
PASS index.html : 6 viewport widths, single menu, BM/EN, footer flow, OG metadata
PASS panduan.html : 6 viewport widths, single menu, BM/EN, footer flow, OG metadata
PASS fasa-1-empati.html : 6 viewport widths, single menu, BM/EN, footer flow, OG metadata
PASS fasa-2-definisi.html : 6 viewport widths, single menu, BM/EN, footer flow, OG metadata
PASS fasa-3-idea.html : 6 viewport widths, single menu, BM/EN, footer flow, OG metadata
PASS fasa-4-prototaip.html : 6 viewport widths, single menu, BM/EN, footer flow, OG metadata
PASS fasa-5-uji.html : 6 viewport widths, single menu, BM/EN, footer flow, OG metadata
PASS ringkasan.html : 6 viewport widths, single menu, BM/EN, footer flow, OG metadata
PASS daftar.html : 6 viewport widths, single menu, BM/EN, footer flow, OG metadata
PASS pretest.html : 6 viewport widths, single menu, BM/EN, footer flow, OG metadata
PASS posttest.html : 6 viewport widths, single menu, BM/EN, footer flow, OG metadata
PASS portfolio.html : 6 viewport widths, single menu, BM/EN, footer flow, OG metadata
