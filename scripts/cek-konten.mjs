// Memeriksa kelengkapan dan logika konten. `--rilis`: gagal juga bila masih ada data contoh.
import { existsSync } from 'node:fs';
import { semua as s } from '../src/lib/data/kampanye.ts';

const rilis = process.argv.includes('--rilis');
const salah = [];
const cek = (ok, pesan) => { if (!ok) salah.push(pesan); };

const kosong = (v, jalur) => {
  if (typeof v === 'string') cek(v.trim(), `${jalur} kosong`);
  else if (Array.isArray(v)) { cek(v.length, `${jalur} tidak punya isi`); v.forEach((x, i) => kosong(x, `${jalur}[${i}]`)); }
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) kosong(x, `${jalur}.${k}`);
};
kosong(s, 'konten');

const akar = s.titikBalik.akar.map((a) => a.id);
const misi = s.misi.daftar;
cek(misi.length >= 3 && misi.length <= 4, `misi harus 3–4, sekarang ${misi.length}`);
for (const m of misi) cek(akar.includes(m.menjawab), `misi "${m.nama}" menjawab akar yang tidak ada: ${m.menjawab}`);
for (const a of akar) cek(misi.some((m) => m.menjawab === a), `akar persoalan "${a}" belum dijawab misi mana pun`);
for (const m of misi) cek(s.program.daftar.some((p) => p.misi === m.id), `misi "${m.nama}" belum punya program`);
for (const p of s.program.daftar) {
  cek(misi.some((m) => m.id === p.misi), `program "${p.nama}" merujuk misi yang tidak ada: ${p.misi}`);
  for (const f of ['masalah', 'tujuan', 'pelaksanaan', 'sasaran', 'indikator', 'waktu']) cek(p[f], `program "${p.nama}" belum punya ${f}`);
  cek(/\d|satu|dua|tiga|empat|lima|enam|tujuh|delapan|sembilan|sepuluh/i.test(p.indikator), `indikator program "${p.nama}" tidak punya angka`);
}
let hari = 1;
for (const t of s.seratusHari.tahap) { cek(t.mulai === hari && t.selesai >= t.mulai, `tahap "${t.nama}" harus mulai hari ke-${hari}`); hari = t.selesai + 1; }
cek(hari === 101, 'tahap 100 hari harus berakhir di hari ke-100');
for (const i of s.dampak.indikator) cek(i.kini >= 0 && i.kini <= i.maks && i.target > i.kini && i.target <= i.maks, `indikator "${i.nama}": harus 0 ≤ kini < target ≤ maks`);
const n = s.kenyataan.aktifPer100;
cek(Number.isInteger(n) && n >= 0 && n <= 100, 'kenyataan.aktifPer100 harus bilangan bulat 0–100');
cek(s.kenyataan.judul.includes(String(n)), `kenyataan.judul tidak menyebut angka aktifPer100 (${n})`);
for (const f of [s.identitas.logo, s.kepemimpinan.foto]) if (f) cek(existsSync(new URL(`../static/${f}`, import.meta.url)), `berkas static/${f} tidak ditemukan`);
if (s.penutup.whatsapp) cek(/^62\d{8,13}$/.test(s.penutup.whatsapp), 'penutup.whatsapp harus berformat 628…');

const contoh = Object.entries(s).filter(([, b]) => b.contoh).map(([k]) => k);
for (const [k, b] of Object.entries(s)) if (!b.contoh)
  cek(!/20XX|Contoh:|Angka contoh|Nama (Kandidat|Sekretaris|Bendahara|Bidang)|Tulis dua sampai|Tanggal dan tempat pemilihan/.test(JSON.stringify(b)), `"${k}" ditandai asli tetapi masih memuat teks contoh`);

console.log(`Terisi data asli: ${Object.keys(s).length - contoh.length}/${Object.keys(s).length} bagian`);
if (contoh.length) console.log(`Masih contoh: ${contoh.join(', ')}`);
if (rilis) {
  cek(!contoh.length, 'rilis ditolak: masih ada data contoh');
  cek(s.kepemimpinan.foto, 'rilis ditolak: foto kandidat belum ada');
  cek(s.penutup.whatsapp || s.penutup.instagram, 'rilis ditolak: belum ada kontak');
}
if (salah.length) { console.error('\nPerlu diperbaiki:\n' + salah.map((x) => `  - ${x}`).join('\n')); process.exit(1); }
console.log('Logika konten: lolos');
