---
name: cek-rilis
description: Pemeriksaan terakhir sebelum situs kampanye dipublikasikan atau tautannya dibagikan. Gunakan saat pengguna berkata "publish", "deploy", "online-kan", "sebar", atau "siap rilis".
---

# Pemeriksaan sebelum rilis

1. `npm run check`, lalu `npm run rilis`. Bila gagal, berhenti dan laporkan penyebabnya. Jangan mengubah `contoh` atau skrip supaya lolos.
2. Tampilan pada 390, 760, dan 1440 px memakai langkah di skill `parallax-section`.
3. Uji tautan WhatsApp dan Instagram.
4. Minta pengguna memastikan sendiri, satu per satu:
   - Semua orang yang disebut atau difoto sudah memberi izin
   - Sebutan jabatan, periode, dan tanggal sesuai dokumen resmi
   - Aturan kampanye panitia memperbolehkan situs web dan waktunya sudah masuk masa kampanye
   - Logo Sekber dan nama vihara boleh dipakai
5. Pratinjau tautan di WhatsApp: judul dan deskripsi sudah ada, gambar belum. Buat `static/og.jpg` 1200 × 630 px dan tambahkan `og:image` dengan URL lengkap di `src/routes/+layout.svelte`.
6. Deploy hanya setelah pengguna menyetujui tujuan publikasinya. Untuk GitHub Pages, set `BASE_PATH=/campaign` saat build dan tambahkan berkas kosong `static/.nojekyll` (tanpa itu folder `_app` tidak tersaji).

Laporkan sebagai tiga daftar: lolos, gagal, menunggu kepastian pengguna.
