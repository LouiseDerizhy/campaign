<script lang="ts">
  import { asset } from '$app/paths';
  import Bagian from '#lib/komponen/Bagian.svelte';
  import Pemandangan from '#lib/komponen/Pemandangan.svelte';
  import { identitas as i } from '#lib/data/kampanye.ts';
</script>

<Bagian data="identitas" id="pembuka" warna="malam" penuh>
  {#snippet latar()}<Pemandangan waktu="subuh" />{/snippet}
  <p class="mt-21 flex items-center gap-3.5 font-semibold">
    {#if i.logo}<img src={asset(i.logo)} alt="" class="h-12" />{/if}{i.organisasi}
  </p>
  <h1 class="judul mt-4.5 max-w-[9.5em] text-[clamp(50px,min(9.4vw,15svh),136px)] leading-[.92]">{i.tagline}</h1>
  <div class="mt-auto flex items-center gap-5 pt-[40svh] md:pt-6">
    {#if i.nomorUrut}
      <p class="judul bg-fajar text-malam grid h-21 min-w-21 flex-none place-items-center text-6xl"><span class="sr-only">Nomor urut </span>{i.nomorUrut}</p>
    {/if}
    <p>
      <strong class="judul mb-1 block text-[clamp(28px,3.4vw,44px)]">{i.kandidat}</strong>
      {i.jabatan}, <span class="whitespace-nowrap">{i.periode}</span>
    </p>
  </div>
</Bagian>
