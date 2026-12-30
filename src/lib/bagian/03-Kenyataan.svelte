<script lang="ts">
  import Bagian from '#lib/komponen/Bagian.svelte';
  import Daun from '#lib/komponen/Daun.svelte';
  import { kenyataan as k } from '#lib/data/kampanye.ts';

  const peta = [['Kekuatan', k.peta.kekuatan], ['Kelemahan', k.peta.kelemahan], ['Peluang', k.peta.peluang], ['Tantangan', k.peta.tantangan]] as const;
</script>

<Bagian data="kenyataan" id="masa-kini" bab="masa-kini" warna="danau">
  <div class="grid items-center gap-x-[clamp(32px,6vw,96px)] gap-y-10 lg:grid-cols-[1.15fr_1fr]">
    <div>
      <h2 class="judul text-[clamp(38px,5.4vw,76px)]">{k.judul}</h2>
      <p class="text-kabut mt-5 max-w-[40ch]">{k.sumber}</p>
    </div>
    <div class="grid grid-cols-10 gap-x-2 gap-y-2.5" role="img" aria-label="{k.aktifPer100} dari 100 daun menyala">
      {#each { length: 100 }, n}<Daun class={n < k.aktifPer100 ? 'text-fajar' : 'text-redup/35'} />{/each}
    </div>
  </div>
  <ul class="mt-bagian grid gap-8 md:grid-cols-3">
    {#each k.angka as a (a.label)}
      <li>
        <strong class="judul block text-[clamp(56px,8vw,108px)]">{a.nilai}</strong>
        <p class="mt-3 max-w-[24ch] text-[19px] leading-[1.35]">{a.label}</p>
        <p class="text-kabut mt-2 text-sm">{a.sumber}</p>
      </li>
    {/each}
  </ul>
  <div class="border-garis-gelap mt-[clamp(56px,8vw,110px)] grid grid-cols-2 gap-8 border-t pt-8 lg:grid-cols-4">
    {#each peta as [nama, isi] (nama)}
      <div>
        <h3 class="subjudul">{nama}</h3>
        <ul>{#each isi as x (x)}<li class="mt-3 leading-[1.4]">{x}</li>{/each}</ul>
      </div>
    {/each}
  </div>
</Bagian>
