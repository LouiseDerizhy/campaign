<script lang="ts">
  import Bagian from '#lib/komponen/Bagian.svelte';
  import { titikBalik as t } from '#lib/data/kampanye.ts';
</script>

<Bagian data="titikBalik" bab="masa-kini" warna="kabut">
  <h2 class="judul max-w-[15em] text-[clamp(38px,6.4vw,88px)]">{t.judul}</h2>
  <p class="mt-7 max-w-[58ch] text-xl">{t.pengantar}</p>
  <div class="mt-blok hidden grid-cols-[1fr_1.7fr] gap-x-10 pb-3 font-[650] md:grid" aria-hidden="true">
    <span>Yang terlihat</span><span>Akar persoalannya</span>
  </div>
  <ul class="mt-12 md:mt-0">
    {#each t.akar as a (a.id)}
      <li class="border-malam grid items-baseline gap-x-10 gap-y-2 border-t-2 py-6.5 md:grid-cols-[1fr_1.7fr]">
        <p class="text-[19px]">{a.gejala}</p>
        <h3 class="text-[clamp(24px,3.2vw,42px)] leading-[1.12] font-[750] font-stretch-[80%]">{a.sebab}</h3>
      </li>
    {/each}
  </ul>
</Bagian>
