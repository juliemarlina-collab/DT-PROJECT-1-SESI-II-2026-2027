# Sambungkan pre-test dan post-test ke Google Sheet (3 langkah)

1. Buka Google Sheet baharu. Klik **Extensions > Apps Script**, padam kod sedia ada, tampal seluruh isi `apps-script.gs`, kemudian Save.
2. Klik **Deploy > New deployment > Web app**. Set **Execute as: Me** dan **Who has access: Anyone**. Klik Deploy dan benarkan akses. Salin **Web app URL**.
3. Buka `config.js` dalam repo GitHub dan tampal URL itu: `window.DT_CONFIG={SCRIPT_URL:'URL_ANDA'};` Commit.

Lima tab dicipta automatik: **Kumpulan** (pendaftaran), **IceBreaking** (benda + idea), **Pre**, **Post** dan **Ringkasan** (purata skor Pre berbanding Post, keyakinan B1–B6, kelulusan laman web E1–E6 dan purata mengikut penyelia). Lajur `C_score` ialah skor Seksyen C (0–5), dikira oleh server.
Jika anda ubah kod Apps Script kemudian, buat **Deploy > Manage deployments > Edit > New version**.

Sebelum bengkel: buka `pretest.html` pada telefon, hantar satu pendaftaran dan satu jawapan ujian, kemudian padam baris ujian itu daripada Sheet.
Jika `config.js` kosong, jawapan hanya disimpan pada peranti pelajar dan boleh dimuat turun sebagai JSON.

Tab **Ringkasan** guna formula, jadi ia mengemas kini sendiri. Jika ia tiada atau rosak, klik menu **DT Studio > Bina / bina semula tab Ringkasan** dalam Sheet (muncul selepas Sheet dibuka semula).
