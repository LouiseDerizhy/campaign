---
name: parallax-section
description: Menambah atau mengubah section, tata letak, ilustrasi, warna, dan gerak parallax di situs kampanye. Gunakan untuk setiap perubahan tampilan atau animasi.
---

# Section dan parallax

## Kerangka section

```astro
---
import Bagian from '../components/Bagian.astro';
import { misi as m } from '../data/kampanye';
---
<Bagian data="misi" bab="masa-depan" warna="putih">
  <div slot="latar" data-parallax="0.2" aria-hidden="true">…</div>
  <h2>{m.judul}</h2>
</Bagian>
```

- `data`: kunci di objek `semua` (`kampanye.ts`). `bab`: id bab di `Navigasi.astro`. `id` hanya untuk section pertama dalam sebuah bab.
- `warna`: `malam`, `danau`, `kabut`, `putih`, atau `fajar`. Dua section berurutan jangan sewarna, kecuali pembuka ke panggilan yang memang menyatu. `fajar` penuh hanya untuk visi.
- Section baru: tambah data dengan `contoh: true`, daftarkan di `semua`, impor di `pages/index.astro`.

## Gerak

- `data-parallax="v"`: posisi = −(jarak atas section ke layar) × v. Positif terasa jauh, negatif terasa dekat. Pakai −0,3 sampai 0,45.
- Lapisan terjauh paling cepat bergeser; lapisan terdepan tidak diberi atribut supaya tepinya selalu menutup celah.
- Teks yang harus dibaca tidak ikut parallax.
- Hanya `transform` yang digerakkan. Jangan menganimasikan `filter`, `blur`, bayangan, atau tinggi elemen.
- Satu gerakan utama per section. Section argumen (kenyataan, program, dampak) sebaiknya tenang.

## Periksa hasilnya

Jalankan `npm run build && npx astro preview`, lalu ambil tangkapan layar dengan Playwright pada 390, 760, dan 1440 px. Lihat gambarnya, dan pastikan:

- `document.documentElement.scrollWidth` tidak melebihi `innerWidth`
- tidak ada celah di antara lapisan saat digulir setengah jalan
- teks tidak menimpa orang atau matahari dengan kontras rendah
- dengan `reducedMotion: 'reduce'`, halaman tetap utuh
