<script lang="ts">
  import { asset } from '$app/paths';
  import Bagian from '#lib/komponen/Bagian.svelte';
  import Daun from '#lib/komponen/Daun.svelte';
  import { identitas, kepemimpinan as k } from '#lib/data/kampanye.ts';
  import { parallax } from '#lib/gerak.ts';
</script>

<Bagian data="kepemimpinan" id="orang" bab="orang" warna="malam">
  <div class="grid items-center gap-x-[clamp(32px,6vw,96px)] gap-y-12 lg:grid-cols-[1fr_1.25fr]">
    <figure class="relative flex aspect-4/5 w-full max-w-[420px] items-end lg:max-w-none">
      <div class="text-fajar absolute inset-0" {@attach parallax(0.06)}><Daun class="size-full" /></div>
      {#if k.foto}
        <img src={asset(k.foto)} alt="Potret {identitas.kandidat}" loading="lazy" class="relative mx-auto max-h-[92%] w-[84%] object-cover" />
      {:else}
        <svg viewBox="0 0 400 500" role="img" aria-label="Tempat foto kandidat" class="relative mx-auto max-h-[92%] w-[84%]">
          <path class="fill-danau" d="M200 96c54 0 84 38 84 92s-32 104-84 104-84-50-84-104 30-92 84-92zM30 500c0-108 66-166 170-166s170 58 170 166z" />
          <text x="200" y="440" text-anchor="middle" class="fill-putih text-[22px] font-semibold">Foto kandidat</text>
        </svg>
      {/if}
    </figure>
    <div>
      <h2 class="judul text-[clamp(40px,5.6vw,80px)]">{k.judul}</h2>
      <h3 class="subjudul mt-7">{identitas.kandidat}</h3>
      <p class="text-kabut mt-2.5 max-w-[56ch] text-[19px]">{k.perkenalan}</p>
      <ol class="mt-8">
        {#each k.rekamJejak as r (r.tahun + r.peran)}
          <li class="border-garis-gelap grid grid-cols-[110px_1fr] gap-4 border-t py-4">
            <span>{r.tahun}</span>
            <div><strong>{r.peran}</strong><p class="text-kabut">{r.hasil}</p></div>
          </li>
        {/each}
      </ol>
    </div>
  </div>
  <ul class="mt-[clamp(56px,8vw,110px)] grid grid-cols-2 gap-8 lg:grid-cols-4">
    {#each k.tim as t (t.nama)}
      <li>
        <h3 class="subjudul mb-1.5">{t.nama}</h3>
        <p>{t.peran}</p>
        <p class="text-kabut mt-2.5">{t.tugas}</p>
      </li>
    {/each}
  </ul>
</Bagian>
