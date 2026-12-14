# Sambungkan laman ke Google Sheet (3 langkah)

1. Buka Google Sheet **baharu**. Klik **Extensions > Apps Script**, padam kod sedia ada, tampal seluruh isi `backend/apps-script.gs`, kemudian Save.
2. Klik **Deploy > New deployment > Web app**. Set **Execute as: Me** dan **Who has access: Anyone**. Klik Deploy dan benarkan akses. Salin **Web app URL** (berakhir dengan `/exec`).
3. Buka `js/core/config.js` dalam repo GitHub dan tampal URL itu: `window.DT_CONFIG={SCRIPT_URL:'URL_ANDA'};` Commit.

Jika anda ubah kod Apps Script kemudian, buat **Deploy > Manage deployments > Edit > New version**. URL kekal sama.

## Tab yang dicipta automatik
- **Kumpulan** (pendaftaran), **IceBreaking**, **Pre**, **Post**, **Ringkasan** (purata skor Pre berbanding Post, keyakinan dan kelulusan laman web).
- **Fasa-1-Empati, Fasa-2-Definisi, Fasa-3-Idea, Fasa-4-Prototaip, Fasa-5-Uji, Fasa-6-Bentang**: hasil kerja kumpulan, satu baris bagi setiap kumpulan. Hantar semula akan kemas kini baris yang sama, bukan menambah baris baharu.

## Halaman penting
- `index.html` laman utama. `panduan.html` panduan langkah demi langkah (Pre-test, Ice breaking, Pengenalan DT, 5 fasa, Bentang, Post-test).
- `fasa-1-empati.html` hingga `fasa-5-uji.html`: pelajar tekan **Hantar hasil fasa ke guru** (butang terapung) selepas setiap fasa.
- `portfolio.html` portfolio kumpulan boleh cetak. `worksheets.html` lembaran kerja cetak. `live.html` papan guru (keputusan semasa).

## Infografik
Letak fail WebP dalam `assets/img/<nama-halaman>/` dengan nama yang betul (lihat `docs/ASET-GAMBAR-SENARAI.md`). Gambar muncul sendiri dalam **1 BELAJAR > Konsep** (aktiviti) dan dalam kad **Laluan bidang** (DEQ, DEG, DET, DTK). Jika fail belum ada, tiada apa-apa dipaparkan.

## Sebelum bengkel
Buka `pretest.html` pada telefon, hantar satu pendaftaran dan satu jawapan ujian, hantar satu hasil fasa daripada `fasa-1-empati.html`, kemudian padam baris ujian itu daripada Sheet. Jika `js/core/config.js` kosong, jawapan hanya disimpan pada peranti pelajar.

## Fail lama yang boleh dipadam daripada repo
`empathy.html define.html ideate.html prototype.html test.html studio3.js studio6.js dt.css empathy-nav.js empathy-nav.css` (laman DT Studio lama; tiada halaman semasa yang memautkannya). Susunan baharu: HTML di akar, `css/`, `js/`, `backend/`, `docs/`, `assets/`.
