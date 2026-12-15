## V4.9.5
- Ringkasan: panel "Slaid pembentangan (17 slaid)" — Pratonton/bentang skrin penuh, Cetak PDF slaid 16:9, Muat turun PPTX.
- Slaid dijana daripada jawapan pelajar (sama susunan 17 slaid dengan PDF laporan). Bingkai bergaris putus untuk foto sebenar.
- Panduan: penanda W dan Slaid berwarna pada senarai aktiviti.
- Baharu: js/core/slidedeck.js, js/vendor/pptxgen.bundle.js. Header/footer tidak diubah.

# V4.9.4 · Pemberitahuan pelajar dan padanan cetakan PDF

- Kotak "Apa yang perlu siap untuk pembentangan" pada `panduan.html` (3 langkah dan kiraan slaid siap).
- Cetakan PDF Ringkasan menyatakan bahawa nombor slaid sama dengan nombor dalam deck pembentangan.
- Fail diubah: `js/core/wajib.js`, `css/style.css`. HTML tidak diubah.

# V4.9.3 · Penanda slaid pada halaman fasa

- Setiap medan yang menjadi isi slaid diberi label "Slaid N" (di sebelah label W1 hingga W18 yang sedia ada). Tiada aktiviti dibuang.
- Jalur baharu di bawah hero setiap fasa: senarai slaid yang datang daripada fasa itu, dengan tanda siap, pautan ke slaid di Ringkasan dan kiraan slaid siap.
- Fail diubah: `js/core/wajib.js`, `css/style.css`. HTML tidak diubah, jadi header, nav, logo dan footer kekal.

# V4.9.2 · Ringkasan 17 slaid

- Ringkasan kini disusun sebagai 17 slaid pembentangan, fasa demi fasa. Setiap slaid ada butang salin teks, dan ada kiraan "Slaid siap X / 17".
- Lencana W1 hingga W18 (kod warna fasa) dikekalkan. Panel pilihan "Persiapan akhir" ditambah untuk slaid 13, 15 dan 16.
- Cetak PDF mengikut susunan slaid yang sama; halaman pertama kosong dibetulkan.
- Halaman baharu `contoh-makcik-aminah.html`: memuat projek contoh MakCik Aminah (dengan sandaran kerja sedia ada). Tiada pautan ditambah pada header atau footer.
- Fail diubah: `js/core/wajib.js`, `ringkasan.html` (kandungan sahaja), `css/style.css` (blok V4.9.0 dilampirkan di hujung). Header, nav, logo dan footer tidak disentuh.

# V4.8.6 changelog

- Combined both supplied source ZIPs; Panduan-7-Langkah takes precedence over the earlier overlapping files.
- Fixed navigation-driven false completion, obsolete step counting, stale completion after answer deletion, and phase/header completion consistency.
- Retained the 18 pitching fields and reused existing prototype readiness and three-user feedback as minimum phase evidence.
- Added stable Panduan IDs, backward-compatible numeric links, and status labels. Retained the seven-step structure.
- Linked 60-second preparation to 2-minute presentation and refreshed derived pitch answers while protecting manual edits.
- Added missing prototype type and testing evidence to Ringkasan; added draft/final labels and A4 print styling.
- Removed 2.5-second polling from wajib.js and narrowed mutation observation to relevant inserted controls/links.
- Existing five phase layouts, learning materials, Hab 3×3 files, original assets and submission integration are not redesigned.

## Newly refined files
- js/core/wajib.js, js/core/script.js, js/panduan/panduan.js
- fasa-4-prototaip.html, fasa-5-uji.html, ringkasan.html, css/style.css

## Included from prior updates for compatibility
- index.html, panduan.html, fasa-1-empati.html, fasa-2-definisi.html, fasa-3-idea.html, portfolio.html, daftar.html, pretest.html, posttest.html

## Intentionally omitted / unchanged
- Existing assets, supporting scripts and styles, backend, config, hasil, survey, daftar scripts, documentation and live board. Keep repository copies intact.

## V4.8.7 (14 Dis 2026): header, footer dan sinkronisasi halaman
- `live.html` dan `worksheets.html` kini guna header dan footer standard yang sama dengan 12 halaman lain.
- Halaman utama tidak lagi skrol sendiri melepasi hero apabila dibuka (hash `#welcome` ditulis hanya apabila pengguna bernavigasi).

## V4.8.8 (14 Dis 2026): 18 hasil wajib berkod warna
- Ringkasan kini memaparkan Lembaran Pitching: kumpulan, penyelia, tajuk inovasi, ahli kumpulan, kemudian 18 hasil wajib (W1 hingga W18) dalam 5 blok warna ikut fasa. Medan kosong ditanda merah "BELUM DIISI".
- Jawapan pilihan hanya muncul sebagai lampiran jika kotak semak ditanda.
- Di halaman fasa, 18 medan wajib ada tag W1 hingga W18, jalur dan bingkai warna fasa.
- Butang "Hantar hasil fasa ke guru" tidak lagi terapung (tiada pertindihan); ia di hujung setiap halaman fasa. Emoji hero disembunyikan pada telefon.
- Ringkasan ada ruang nama penyelia dan Ahli 1 hingga 6 (diisi daripada Daftar kumpulan).

## V4.8.9 (14 Dis 2026)
- Menu atas pada telefon: Fasa 1 hingga 5 kini semua kelihatan (nombor sahaja), tiada lagi yang terpotong.
- Ringkasan Fasa 5 memaparkan hasil ujian 3 pengguna (suka, harap, bagaimana jika) selain W14 hingga W18.
