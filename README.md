# DT Studio · DEE40202 JKE Project 1 · Sesi II 2026/2027

Laman Design Thinking untuk pelajar diploma kejuruteraan elektrik (DEQ, DEG, DET, DTK). Hos: GitHub Pages dari akar repo.

## Susunan folder
```
/
├─ index.html                 Laman utama
├─ panduan.html               Panduan langkah demi langkah (Pre-test → Post-test)
├─ fasa-1-empati.html ... fasa-5-uji.html   Lima fasa
├─ daftar.html  pretest.html  posttest.html Pendaftaran dan ujian
├─ ringkasan.html  portfolio.html  worksheets.html
├─ live.html                  Papan guru (keputusan semasa)
├─ css/                       style.css (asas), studio-nav.css, hub.css, panduan.css
├─ js/
│  ├─ core/                   script.js (bahasa, simpan jawapan), config.js (URL Google), survey.js, daftar.js, hasil.js (hantar hasil fasa)
│  ├─ fasa/                   studio-nav.js, hub.js (hab 3x3), bridge.js (jambatan fasa), preview.js (pratonton hasil), figs.js (infografik automatik)
│  └─ panduan/                panduan.js
├─ backend/apps-script.gs     Kod Google Apps Script (Sheet)
├─ docs/                      PANDUAN-SETUP.md, ASET-GAMBAR-SENARAI.md, soalan pra/pasca ujian
└─ assets/                    img/ (setiap fasa, bidang, aminah, hero, cover, umum), video/, doodles/, _arsip/
```
Halaman HTML kekal di akar supaya pautan dan kod QR yang sudah dikongsi tidak berubah.

## Mula
Baca `docs/PANDUAN-SETUP.md` untuk menyambung Google Sheet. URL web app diletak dalam `js/core/config.js`.

## Infografik
Letak WebP dalam `assets/img/<nama-halaman>/` (atau `assets/img/bidang/<bidang>/`, `assets/img/produk/`, `assets/img/ringkasan/`) dengan nama dalam `docs/ASET-GAMBAR-SENARAI.md`. Ia muncul sendiri.


## Kemas kini 14 Dis 2026
- `js/core/wajib.js`: 18 medan WAJIB untuk pitching (Fasa 1: 4, Fasa 2: 4, Fasa 3: 2, Fasa 4: 3, Fasa 5: 5). Medan lain ialah pilihan. Ubah senarai di pemboleh ubah `REQ`.
- Cetakan hanya di `ringkasan.html` (wajib sahaja; lampiran pilihan melalui kotak semak).
- Progres header, kad fasa di index dan Panduan dikira automatik daripada medan wajib.
- Panduan: Pra-ujian dan Ice breaking dibuang (sudah di halaman utama). Kini 7 langkah (Pengenalan DT juga dibuang).
