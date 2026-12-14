# SMART DT STUDIO V4.9.0 — Global Shell & Branding

## Pemasangan (update-only selepas Stage 2 Fixed)
1. Simpan backup repository terkini.
2. Extract ZIP ini ke root repository `juliemarlina-collab/DT-PROJECT-1-SESI-II-2026-2027`, kekalkan struktur folder. Replace fail yang sepadan, tambah fail baharu. Jangan delete assets atau folder sedia ada.
3. Commit: `V4.9.0 - Standardise Global Header Footer and DT Branding`.
4. Buka GitHub Pages selepas deployment; refresh halaman (Chrome: matikan Desktop site untuk melihat responsive layout sebenar). Semak menu pada Home, Panduan dan lima fasa. Jangan reset browser storage pelajar.

## Skop
- 12 halaman aktif: Home, Panduan, lima fasa, Ringkasan, Pendaftaran, Pre-test, Post-test dan Portfolio.
- Semua header menggunakan DT. (huruf besar, titik lime), Home, Guide, Empathise, Define, Ideate, Prototype, Test, Summary, Register group dan BM/EN. Menu compact pada lebar viewport <1280px. Done 0/5 kekal pada desktop dan tidak mengubah pengiraan progress.
- Semua footer menggunakan identiti DT., pautan pantas, senarai trainer dan kredit pencipta yang sama, dalam normal document flow. Footer tidak dipaparkan sewaktu print.
- Landing: kad peraturan tidak bertindih, output chips tidak ada border berganda, mobile Welcome stack, butang Agenda boleh wrap, soalan mood neutral mengikut masa.
- OG metadata statik pada semua 12 halaman, URL imej penuh HTTPS, 1200 x 630 JPG. Logo SVG, logo PNG 512px, favicon PNG 192px dan Apple touch icon. Gambar asal tidak ditukar.
- Tiga guidance scripts hanya diberi guard untuk mengelakkan menu global lama daripada dicipta apabila header baharu wujud. Kod aktiviti dan progress tidak disentuh.

## Permanent standard / rujukan pembangun
- `css/site-shell-v490.css` — satu sumber styling header/footer dan mobile landing fix; dimuat terakhir.
- `js/core/site-shell-v490.js` — satu menu controller; tidak menulis data pelajar.
- `tools/sync-site-shell.py` — satu template header/footer, senarai pautan dan OG metadata statik. Jika ada perubahan standard global di masa depan, edit template/stylesheet ini sahaja, kemudian jalankan `python tools/sync-site-shell.py .` dari root repository. Template menghasilkan markup HTML statik pada 12 halaman untuk akses dan metadata crawler tanpa bergantung kepada JS. Ia idempotent; run kedua tidak mengubah fail. Jangan cipta header/footer baharu dalam CSS atau JS setiap fasa.
- `assets/img/branding/` — logo, favicon dan OG preview. Jangan letak URL relatif pada `og:image`.

## WhatsApp / Telegram
Selepas GitHub Pages siap deploy, kongsi URL website seperti biasa. Jika preview lama masih muncul, cuba URL dengan query `?v=490-shell` untuk pautan baharu. Preview lama boleh di-cache oleh aplikasi; perubahan cache adalah di luar kawalan website. Jangan tukar semula nama fail OG setiap kali tanpa keperluan.

## Perlindungan
`style.css` asal, core student storage, progress, Hab 3x3, interactive workspaces, artwork dan hero, ringkasan fields, Apps Script, Google Sheets dan lecturer submission tidak digantikan. Papan guru `live.html`, lembaran kerja cetak `worksheets.html` dan lima halaman legacy alternatif (`empathy.html`, `define.html`, `ideate.html`, `prototype.html`, `test.html`) tidak diubah: ia bukan shell utama 12 halaman pelajar dan tidak patut menukar architecture Stage 2 Fixed.

Pakej ini bukan Stage 3 atau Stage 4. Tiada commit/deployment dilakukan oleh pembantu. Lihat TEST-REPORT-GLOBAL-SHELL.md untuk skop dan batasan ujian.
