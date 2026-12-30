---
name: parallax-section
description: Menambah atau mengubah section, tata letak, ilustrasi, warna, dan gerak parallax di situs kampanye. Gunakan untuk setiap perubahan tampilan atau animasi.
---

# Section dan parallax

## Kerangka section

```svelte
<script lang="ts">
  import Bagian from '#lib/komponen/Bagian.svelte';
  import { misi as m } from '#lib/data/kampanye.ts';
  import { parallax } from '#lib/gerak.ts';
</script>

<Bagian data="misi" bab="masa-depan" warna="putih">
  {#snippet latar()}<div aria-hidden="true" {@attach parallax(0.2)}>…</div>{/snippet}
  <h2 class="judul max-w-[15em] text-[clamp(38px,6.4vw,88px)]">{m.judul}</h2>
</Bagian>
```

- `data`: kunci di objek `semua` (`kampanye.ts`). `bab`: id bab di `Navigasi.svelte`. `id` hanya untuk section pertama dalam sebuah bab.
- `warna`: `malam`, `danau`, `kabut`, `putih`, atau `fajar`. Dua section berurutan jangan sewarna, kecuali pembuka ke panggilan yang memang menyatu. `fajar` penuh hanya untuk visi.
- Section baru: tambah data dengan `contoh: true`, daftarkan di `semua`, impor di `src/routes/+page.svelte`.

## Gerak

- `{@attach parallax(v)}`: posisi = −(jarak atas section ke layar) × v. Positif terasa jauh, negatif terasa dekat. Pakai −0,3 sampai 0,45.
- Lapisan terjauh paling cepat bergeser; lapisan terdepan tidak diberi parallax supaya tepinya selalu menutup celah.
- Untuk efek gulir selain geser, pakai `ikutiGulir(el, f)` dari `gerak.ts` (contoh: `02-Panggilan.svelte`). Jangan memasang pendengar `scroll` sendiri.
- Teks yang harus dibaca tidak ikut parallax.
- Hanya `transform` yang digerakkan. Jangan menganimasikan `filter`, `blur`, bayangan, atau tinggi elemen.
- Satu gerakan utama per section. Section argumen (kenyataan, program, dampak) sebaiknya tenang.

## Tailwind

- Warna hanya dari `@theme` di `src/app.css`. Jarak: `px-tepi`, `py-bagian`, `mt-blok`.
- Judul memakai utility `judul` atau `subjudul`; ukuran diatur dengan `text-[clamp(...)]`.

## Periksa hasilnya

Jalankan `npm run build && npm run preview`, lalu ambil tangkapan layar dengan Playwright pada 390, 760, dan 1440 px. Lihat gambarnya, dan pastikan:

- `document.documentElement.scrollWidth` tidak melebihi `innerWidth`
- tidak ada celah di antara lapisan saat digulir setengah jalan
- teks tidak menimpa orang atau matahari dengan kontras rendah
- dengan `reducedMotion: 'reduce'`, halaman tetap utuh
