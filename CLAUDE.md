# Kampanye Sekber PMVBI Sumatera Utara

Situs satu halaman bergaya parallax untuk kampanye calon pimpinan Sekber PMVBI (Pemuda Buddhayana) Provinsi Sumatera Utara. Bahasa situs dan percakapan: Indonesia.

**Tujuan:** pengunjung pulang dengan tiga pemahaman: masalah organisasi saat ini, perubahan yang ditawarkan, dan alasan percaya bahwa kandidat mampu mewujudkannya. Bila sebuah perubahan tidak membantu salah satunya, jangan dikerjakan.

## Perintah

```bash
npm install
npm run dev      # http://localhost:4321
npm run cek      # kelengkapan dan logika konten
npm run build    # hasil di dist/, boleh masih berisi data contoh
npm run rilis    # build publik, menolak bila masih ada data contoh
```

Butuh Node 22.18 ke atas (skrip membaca TypeScript langsung).

## Peta kode

| Lokasi | Isi |
| --- | --- |
| `src/data/kampanye.ts` | Semua konten. Satu-satunya berkas yang diubah untuk mengganti isi |
| `src/sections/01-…12-*.astro` | Satu berkas per bagian, urut sesuai cerita |
| `src/components/Bagian.astro` | Pembungkus section: warna, jarak, bab, label data contoh |
| `src/components/Pemandangan.astro` | Danau dan bukit berlapis untuk pembuka dan penutup |
| `src/components/Daun.astro` | Motif daun bodhi |
| `src/scripts/gerak.ts` | Mesin parallax, tanpa pustaka |
| `src/styles/global.css` | Token warna, huruf, jarak |
| `scripts/cek-konten.mjs` | Aturan konten yang diperiksa otomatis |

## Alur cerita

| Bab | Bagian |
| --- | --- |
| Pembuka | 01 Siapa kita |
| Masa lalu | 02 Panggilan, capaian, yang belum selesai |
| Masa kini | 03 Kenyataan, 04 Akar persoalan |
| Masa depan | 05 Visi, 06 Misi |
| Strategi | 07 Program, 08 Seratus hari, 09 Dampak |
| Tim | 10 Kepemimpinan, 11 Komitmen |
| Pilihan | 12 Penutup |

Rantai argumen wajib utuh: **akar persoalan → misi → program → indikator**. `npm run cek` gagal bila ada akar tanpa misi, misi tanpa program, atau indikator program tanpa angka. Jangan melonggarkan aturan itu supaya lolos; perbaiki isinya.

## Aturan konten

- **Jangan mengarang fakta.** Angka, nama, jabatan, rekam jejak, kutipan, dan dukungan hanya boleh berasal dari pengguna. Bila belum ada, biarkan sebagai contoh dan tanyakan.
- `contoh: true` hanya boleh menjadi `false` setelah pengguna memastikan seluruh isi bagian itu benar.
- Setiap angka membawa sumber.
- Kritik cara kerja dan sistem, jangan menyebut atau menyindir pengurus terdahulu.
- Kalimat pendek dan konkret. "Kita" untuk organisasi, "kami" untuk kandidat dan tim.
- Setiap program memuat enam unsur: masalah, tujuan, pelaksanaan, penerima manfaat, tanda berhasil, waktu.
- Nama resmi: Sekretariat Bersama Persaudaraan Muda-Mudi Vihara-Vihara Buddhayana Indonesia. Sebutan jabatan tingkat provinsi (Ketua atau Sekretaris Provinsi) harus dicocokkan pengguna dengan AD/ART.
- Jangan memakai rupang Buddha atau foto anggota Sangha sebagai hiasan, dan jangan menyiratkan dukungan Sangha, MBI, atau vihara tanpa izin tertulis.
- Foto orang butuh izin; untuk anak di bawah umur, izin orang tua.

## Sistem visual

Konsep: **satu tempat, dari subuh ke siang.** Pembuka menampilkan satu orang dengan pelita sebelum fajar; penutup menampilkan tempat yang sama pada siang hari dengan banyak orang.

- Dua warna dominan: danau (`--malam`, `--danau`) dan terang (`--kabut`, `--putih`). Satu aksen: `--fajar`. Jangan menambah rona baru.
- Teks di atas `--fajar` selalu `--malam`; putih di atasnya kurang kontras.
- Satu keluarga huruf, Archivo: judul rapat dan tebal, isi lebar normal.
- Bentuk daun bodhi adalah satu-satunya motif. Tanpa emoji, tanpa ikon campuran.
- Bidang warna penuh sampai tepi. Hindari kotak kartu berbayang.

## Aturan teknis

- Teks konten tidak ditulis langsung di `.astro`, kecuali label tetap.
- Parallax hanya lewat `data-parallax` dan hanya mengubah `transform`. Hormati `prefers-reduced-motion`.
- Semua teks terbaca tanpa JavaScript; jangan menyembunyikan isi sampai digulir.
- Uji pada lebar 390, 760, dan 1440 px, tanpa gulir ke samping.
- Jangan menambah dependensi tanpa alasan kuat. Pengunjung banyak memakai ponsel dan kuota terbatas.
- URL berkas di `public/` harus melewati `BASE_URL` (lihat fungsi `url` di `Dasar.astro`).

## Skills

Skill proyek ada di `.claude/skills/`:

| Skill | Pakai saat |
| --- | --- |
| `isi-konten` | Mengganti data contoh dengan data asli |
| `program-unggulan` | Menyusun atau menajamkan program kerja |
| `uji-argumen` | Menguji isi seperti pemilih yang skeptis, berlatih tanya jawab |
| `parallax-section` | Menambah atau mengubah tampilan dan gerak |
| `cek-rilis` | Sebelum tautan dibagikan ke siapa pun |

Urutan kerja yang disarankan: `isi-konten` → `program-unggulan` → `uji-argumen` → `parallax-section` → `cek-rilis`. Isi lebih dulu, hiasan belakangan.
