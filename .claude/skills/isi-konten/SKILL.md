---
name: isi-konten
description: Mengganti data contoh di situs kampanye dengan data asli milik kandidat. Gunakan saat pengguna memberi nama, foto, biodata, visi, angka, tim, kontak, atau tanggal pemilihan, atau berkata "isi data", "ganti dummy", "ini data diriku".
---

# Mengisi konten asli

1. Jalankan `npm run cek` untuk melihat bagian yang masih contoh.
2. Cocokkan bahan dari pengguna dengan bagian di `src/lib/data/kampanye.ts`. Jangan mengisi celah dengan karangan.
3. Tanyakan yang kurang, paling banyak empat pertanyaan sekali jalan, mulai dari yang paling menentukan:
   1. `identitas`: nama, nomor urut, sebutan jabatan menurut AD/ART, periode
   2. `kenyataan`: angka beserta sumber, tanggal, dan jumlah responden
   3. `titikBalik`: akar persoalan
   4. `kepemimpinan`: rekam jejak dan tim yang sudah bersedia
   5. sisanya
4. Tulis isinya. Pertahankan suara pengguna; rapikan kalimat tanpa menambah klaim.
5. Ubah `contoh` menjadi `false` hanya bila **semua** isi bagian itu asli dan sudah dipastikan pengguna.
6. Jalankan `npm run cek && npm run check && npm run build`, lalu laporkan bagian yang masih contoh.

## Tahan dan tanyakan bila

- Angka tidak punya sumber. Tawarkan menulisnya sebagai pertanyaan, atau hapus.
- Rekam jejak hanya berupa jabatan. Tanyakan: apa yang berubah karena kamu, dan siapa yang bisa mengonfirmasi?
- Anggota tim belum menyatakan bersedia.
- Isi menyerang orang. Ubah menjadi kritik terhadap cara kerja.
- Nomor telepon pribadi akan dimuat. Ingatkan bahwa nomor itu terbuka untuk umum.

## Foto

Simpan di `static/foto/`, potret tegak minimal 1000 × 1250 px, di bawah 400 KB, lalu isi `kepemimpinan.foto` dengan `foto/nama-berkas.jpg` (tanpa garis miring di depan). Hapus metadata lokasi sebelum menyimpan. Bentuk daun di belakang foto paling baik dengan foto berlatar transparan (PNG atau WebP).

Mengubah `aktifPer100` berarti juga mengubah `kenyataan.judul`, serta indikator di `program` dan `dampak` yang memakai angka yang sama.
