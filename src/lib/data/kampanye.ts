/**
 * SATU-SATUNYA tempat mengisi konten kampanye.
 *
 * Setiap bagian punya `contoh: true`. Selama nilainya true:
 *   - halaman menampilkan label "Data contoh" di bagian itu,
 *   - halaman tidak diindeks mesin pencari,
 *   - `npm run rilis` menolak membuat versi publik.
 * Ubah menjadi false HANYA setelah semua isi bagian itu benar dan bisa kamu pertanggungjawabkan.
 */

import type { AssetPath } from '$app/types';

export const identitas = {
  contoh: true,
  kandidat: 'Nama Kandidat',
  nomorUrut: '1' as string | null, // null bila tidak ada nomor urut
  // Sumber daring menyebut pimpinan tingkat provinsi "Sekretaris Provinsi (Sekprov)". Cocokkan dengan AD/ART.
  jabatan: 'Calon Ketua Sekber PMVBI Provinsi Sumatera Utara',
  periode: '2027–2030',
  tagline: 'Bukan sekadar bertahan, saatnya bertumbuh.',
  organisasi: 'Sekber PMVBI Sumatera Utara',
  organisasiPanjang:
    'Sekretariat Bersama Persaudaraan Muda-Mudi Vihara-Vihara Buddhayana Indonesia (Pemuda Buddhayana), Provinsi Sumatera Utara',
  logo: null as AssetPath | null, // contoh: 'logo.svg' (simpan di folder static/, tulis tanpa garis miring di depan)
};

/* ── MASA LALU ─────────────────────────────────────────── */

export const panggilan = {
  contoh: true,
  pertanyaan:
    'Kita punya banyak anggota. Tetapi apakah semua merasa menjadi bagian dari organisasi ini?',
  tercapai: [
    'Kegiatan tahunan tetap berjalan di tengah pergantian pengurus.',
    'Jejaring pemuda vihara terbentuk di beberapa kabupaten dan kota.',
    'Banyak alumni masih peduli dan bersedia dihubungi.',
  ],
  belumSelesai: [
    'Kegiatan besar selesai, tetapi pesertanya tidak kembali.',
    'Vihara di luar kota besar jarang dilibatkan sejak perencanaan.',
    'Pengurus baru sering memulai dari nol karena arsip tidak diwariskan.',
  ],
};

/* ── MASA KINI ─────────────────────────────────────────── */

export const kenyataan = {
  contoh: true,
  judul: 'Dari setiap 100 anggota terdaftar, hanya 34 yang rutin hadir.',
  aktifPer100: 34,
  sumber: 'Angka contoh. Ganti dengan hasil pendataan beserta tanggal dan jumlah respondennya.',
  angka: [
    { nilai: '12', label: 'vihara terhubung dengan Sekber provinsi', sumber: 'Contoh: data pengurus, bulan/tahun' },
    { nilai: '5', label: 'vihara terlibat aktif dalam setahun terakhir', sumber: 'Contoh: daftar hadir kegiatan' },
    { nilai: '2 dari 9', label: 'kegiatan punya laporan yang bisa dibaca anggota', sumber: 'Contoh: arsip sekretariat' },
  ],
  peta: {
    kekuatan: ['Ikatan persaudaraan antarvihara', 'Alumni di berbagai profesi'],
    kelemahan: ['Data anggota tidak mutakhir', 'Kaderisasi bergantung pada orang tertentu'],
    peluang: ['Komunitas mahasiswa Buddhis di Medan', 'Kolaborasi lintas organisasi pemuda'],
    tantangan: ['Anggota pindah kota untuk kuliah dan kerja', 'Jarak antarkabupaten dan biaya perjalanan'],
  },
};

export const titikBalik = {
  contoh: true,
  judul: 'Kita bukan kekurangan kegiatan. Kita kekurangan sistem yang membuat orang tinggal.',
  pengantar:
    'Setiap kepengurusan bekerja keras dengan apa yang ada. Yang perlu diperbaiki adalah cara kerjanya, bukan orang-orang sebelumnya.',
  // `id` dirujuk oleh misi (field `menjawab`).
  akar: [
    { id: 'rasa-memiliki', gejala: 'Peserta datang sekali, lalu hilang', sebab: 'Tidak ada yang menyapa dan memberi peran setelah acara selesai' },
    { id: 'kaderisasi', gejala: 'Pengurus itu-itu saja', sebab: 'Tidak ada jalur belajar dari anggota menjadi pengurus' },
    { id: 'pemerataan', gejala: 'Kegiatan terpusat di kota besar', sebab: 'Daerah hanya diundang, tidak ikut merencanakan' },
    { id: 'keterbukaan', gejala: 'Anggota tidak tahu apa yang dikerjakan pengurus', sebab: 'Laporan kerja dan keuangan tidak punya jadwal terbit' },
  ],
};

/* ── MASA DEPAN ────────────────────────────────────────── */

export const visi = {
  contoh: true,
  kalimat: 'Rumah tempat setiap pemuda Buddhayana Sumatera Utara dikenal, dilatih, dan dipercaya.',
  gambaran:
    'Pada akhir masa bakti, anggota baru di vihara mana pun disapa dalam sepekan, punya jalur belajar yang jelas, dan bisa melihat ke mana iurannya digunakan.',
};

export const misi = {
  contoh: true,
  judul: 'Empat misi untuk empat akar persoalan',
  daftar: [
    { id: 'merangkul', nama: 'Merangkul', isi: 'Memastikan setiap anggota dikenal namanya dan punya tempat berperan.', menjawab: 'rasa-memiliki' },
    { id: 'melatih', nama: 'Melatih', isi: 'Membangun jenjang kaderisasi yang tetap berjalan meski pengurus berganti.', menjawab: 'kaderisasi' },
    { id: 'meratakan', nama: 'Meratakan', isi: 'Memberi vihara daerah hak merencanakan, bukan sekadar undangan hadir.', menjawab: 'pemerataan' },
    { id: 'membuka', nama: 'Membuka', isi: 'Menerbitkan laporan kerja dan keuangan pada jadwal yang diketahui anggota.', menjawab: 'keterbukaan' },
  ],
};

/* ── STRATEGI ──────────────────────────────────────────── */

export const program = {
  contoh: true,
  judul: 'Program yang bisa ditagih, bukan daftar nama kegiatan',
  daftar: [
    {
      nama: 'Sapa Vihara',
      misi: 'merangkul',
      masalah: 'Anggota baru datang sekali lalu tidak pernah dihubungi lagi.',
      tujuan: 'Setiap anggota baru punya satu orang yang mengenalnya.',
      pelaksanaan: 'Satu penghubung per vihara, kontak pertama dalam tujuh hari, lalu ajakan peran kecil dalam 30 hari.',
      sasaran: 'Anggota baru dan anggota yang lama tidak aktif.',
      indikator: 'Kehadiran rutin naik dari 34 menjadi 55 per 100 anggota.',
      waktu: 'Bulan 1–12, dievaluasi tiap tiga bulan.',
    },
    {
      nama: 'Sekolah Penggerak',
      misi: 'melatih',
      masalah: 'Calon pengurus belajar mendadak setelah terpilih.',
      tujuan: 'Selalu ada kader siap sebelum masa bakti berakhir.',
      pelaksanaan: 'Tiga jenjang: anggota, penggerak vihara, pengurus. Setiap lulusan memimpin satu proyek nyata dengan pendamping.',
      sasaran: 'Anggota usia 17–25 tahun dari seluruh vihara.',
      indikator: '40 lulusan per tahun, sedikitnya separuh memegang peran.',
      waktu: 'Angkatan pertama pada bulan ke-4, lalu setiap enam bulan.',
    },
    {
      nama: 'Tuan Rumah Bergilir',
      misi: 'meratakan',
      masalah: 'Vihara di luar kota besar hanya menjadi tamu.',
      tujuan: 'Daerah ikut memutuskan bentuk dan isi kegiatan.',
      pelaksanaan: 'Kegiatan provinsi berpindah lokasi. Panitia inti berasal dari daerah tuan rumah dan didampingi tim provinsi.',
      sasaran: 'Vihara di kabupaten dan kota di luar Medan.',
      indikator: 'Enam daerah menjadi tuan rumah dalam satu masa bakti.',
      waktu: 'Satu daerah setiap semester.',
    },
    {
      nama: 'Meja Terbuka',
      misi: 'membuka',
      masalah: 'Anggota tidak tahu keputusan dan penggunaan dana.',
      tujuan: 'Setiap anggota bisa memeriksa kerja pengurus tanpa harus bertanya.',
      pelaksanaan: 'Laporan satu halaman setiap tiga bulan dan forum tanya jawab daring yang dicatat.',
      sasaran: 'Seluruh anggota, vihara, dan pembina.',
      indikator: 'Empat laporan terbit tepat waktu setiap tahun.',
      waktu: 'Laporan pertama pada hari ke-90.',
    },
  ],
};

export const seratusHari = {
  contoh: true,
  judul: 'Seratus hari pertama untuk membereskan fondasi',
  tahap: [
    { mulai: 1, selesai: 30, nama: 'Mendengar', langkah: ['Serah terima arsip dan keuangan', 'Kunjungan atau panggilan ke setiap vihara', 'Pendataan ulang anggota'] },
    { mulai: 31, selesai: 60, nama: 'Menata', langkah: ['Penghubung ditetapkan di setiap vihara', 'Kalender kerja setahun disepakati bersama', 'Arsip digital dibuka untuk pengurus'] },
    { mulai: 61, selesai: 100, nama: 'Memulai', langkah: ['Sapa Vihara berjalan', 'Laporan terbuka pertama terbit', 'Pendaftaran Sekolah Penggerak dibuka'] },
  ],
};

export const dampak = {
  contoh: true,
  judul: 'Nilai kami dengan angka ini',
  pengantar: 'Batang pucat menunjukkan posisi hari ini. Batang terang menunjukkan target pada akhir masa bakti.',
  indikator: [
    { nama: 'Partisipasi anggota', satuan: 'dari 100 anggota hadir rutin', kini: 34, target: 55, maks: 100, sumber: 'Contoh: daftar hadir' },
    { nama: 'Vihara terlibat aktif', satuan: 'dari 12 vihara', kini: 5, target: 10, maks: 12, sumber: 'Contoh: daftar panitia' },
    { nama: 'Lulusan kaderisasi', satuan: 'orang per tahun', kini: 0, target: 40, maks: 50, sumber: 'Contoh: data pelatihan' },
    { nama: 'Kolaborasi antarorganisasi', satuan: 'kegiatan per tahun', kini: 1, target: 4, maks: 6, sumber: 'Contoh: nota kerja sama' },
    { nama: 'Laporan terbuka', satuan: 'terbitan per tahun', kini: 0, target: 4, maks: 4, sumber: 'Contoh: arsip laporan' },
  ],
};

/* ── ORANG-ORANGNYA ────────────────────────────────────── */

export const kepemimpinan = {
  contoh: true,
  judul: 'Yang akan mengerjakannya',
  foto: null as AssetPath | null, // contoh: 'foto/kandidat.jpg' (potret tegak, minimal 1000 × 1250 px)
  perkenalan:
    'Tulis dua sampai tiga kalimat dengan suaramu sendiri: dari vihara mana kamu bertumbuh, apa yang membuatmu bertahan, dan mengapa kamu maju sekarang.',
  // Utamakan hasil yang bisa diperiksa, bukan daftar jabatan.
  rekamJejak: [
    { tahun: '20XX–20XX', peran: 'Peran di vihara atau Sekber', hasil: 'Hasil nyata yang bisa dikonfirmasi oleh seseorang' },
    { tahun: '20XX', peran: 'Ketua panitia kegiatan', hasil: 'Jumlah peserta, jumlah vihara, atau apa yang berubah setelahnya' },
    { tahun: '20XX–kini', peran: 'Pekerjaan atau studi', hasil: 'Keahlian yang relevan untuk memimpin organisasi' },
  ],
  tim: [
    { nama: 'Nama Sekretaris', peran: 'Sekretaris', tugas: 'Arsip, data anggota, dan kalender kerja' },
    { nama: 'Nama Bendahara', peran: 'Bendahara', tugas: 'Anggaran dan laporan terbuka' },
    { nama: 'Nama Bidang Kader', peran: 'Bidang kaderisasi', tugas: 'Sekolah Penggerak' },
    { nama: 'Nama Bidang Daerah', peran: 'Bidang daerah', tugas: 'Sapa Vihara dan Tuan Rumah Bergilir' },
  ],
};

export const komitmen = {
  contoh: true,
  judul: 'Pegang janji kami, lalu periksa',
  janji: [
    { isi: 'Kami menerbitkan laporan kerja dan keuangan setiap tiga bulan.', bukti: 'Tanggal terbit diumumkan pada awal tahun.' },
    { isi: 'Kami menjawab pertanyaan anggota paling lama tujuh hari.', bukti: 'Pertanyaan dan jawaban dicatat di forum terbuka.' },
    { isi: 'Kami melanjutkan program lama yang terbukti bermanfaat.', bukti: 'Hasil peninjauan dibagikan sebelum hari ke-60.' },
    { isi: 'Kami dievaluasi anggota setiap tahun.', bukti: 'Hasil survei dibuka utuh, termasuk kritiknya.' },
  ],
};

/* ── PILIHAN ───────────────────────────────────────────── */

export const penutup = {
  contoh: true,
  pesan: 'Masa depan organisasi dibangun oleh kita semua.',
  ajakan: 'Beri kami kepercayaanmu, lalu tagih hasilnya.',
  waktuPemilihan: 'Tanggal dan tempat pemilihan',
  whatsapp: null as string | null, // format: '628123456789'
  instagram: null as string | null, // tanpa @
};

export const semua = {
  identitas, panggilan, kenyataan, titikBalik, visi, misi, program,
  seratusHari, dampak, kepemimpinan, komitmen, penutup,
};
export type KunciBagian = keyof typeof semua;
export const masihContoh = Object.values(semua).some((b) => b.contoh);
