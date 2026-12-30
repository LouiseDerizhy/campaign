<script lang="ts">
  import Bagian from '#lib/komponen/Bagian.svelte';
  import { seratusHari as s } from '#lib/data/kampanye.ts';

  // Lebar kolom sebanding dengan jumlah hari tiap tahap.
  const kolom = s.tahap.map((t) => `${t.selesai - t.mulai + 1}fr`).join(' ');
  const warna = ['bg-danau text-putih', 'bg-malam text-putih', 'bg-fajar text-malam'];
</script>

<Bagian data="seratusHari" bab="strategi" warna="kabut">
  <h2 class="judul max-w-[15em] text-[clamp(38px,6.4vw,88px)]">{s.judul}</h2>
  <ol class="mt-blok grid gap-y-10 md:grid-cols-(--kolom)" style:--kolom={kolom}>
    {#each s.tahap as t, n (t.nama)}
      <li class="min-w-0">
        <p class={['px-4.5 py-3.5 font-bold', warna[n % warna.length]]}>Hari {t.mulai}–{t.selesai}</p>
        <div class={n < s.tahap.length - 1 ? 'md:pr-7' : ''}>
          <h3 class="judul mt-4.5 text-[clamp(38px,4.6vw,64px)] font-stretch-[76%] md:mt-7">{t.nama}</h3>
          <ul class="mt-3">{#each t.langkah as l (l)}<li class="border-garis-terang border-b py-3">{l}</li>{/each}</ul>
        </div>
      </li>
    {/each}
  </ol>
</Bagian>
