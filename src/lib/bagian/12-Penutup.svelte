<script lang="ts">
  import Bagian from '#lib/komponen/Bagian.svelte';
  import Pemandangan from '#lib/komponen/Pemandangan.svelte';
  import { identitas as i, penutup as p } from '#lib/data/kampanye.ts';

  const aksi = [
    p.whatsapp && { url: `https://wa.me/${p.whatsapp}`, teks: 'Tanya lewat WhatsApp' },
    p.instagram && { url: `https://instagram.com/${p.instagram}`, teks: 'Ikuti di Instagram' },
    { url: '#strategi', teks: 'Baca lagi programnya' },
  ].filter((a) => !!a);
</script>

<Bagian data="penutup" id="pilihan" bab="pilihan" warna="kabut" penuh>
  {#snippet latar()}<Pemandangan waktu="siang" />{/snippet}
  <h2 class="judul mt-24 max-w-[10em] text-[clamp(48px,min(8.6vw,14svh),124px)] leading-[.94]">{p.pesan}</h2>
  <div class="text-putih mt-auto flex flex-wrap items-end justify-between gap-x-10 gap-y-5 pt-[44svh] md:pt-6">
    <div>
      <p class="subjudul mb-2">{p.ajakan}</p>
      <p><strong>{i.kandidat}{i.nomorUrut ? `, nomor urut ${i.nomorUrut}` : ''}</strong><br />{p.waktuPemilihan}</p>
    </div>
    <div class="flex flex-wrap gap-3">
      {#each aksi as a (a.url)}
        <a href={a.url} class="bg-fajar text-malam hover:bg-putih inline-flex min-h-12 items-center px-5.5 font-bold">{a.teks}</a>
      {/each}
    </div>
  </div>
  <p class="text-kabut mt-4 text-sm">{i.organisasiPanjang}</p>
</Bagian>
