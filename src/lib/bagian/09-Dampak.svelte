<script lang="ts">
  import Bagian from '#lib/komponen/Bagian.svelte';
  import { dampak as d } from '#lib/data/kampanye.ts';
</script>

{#snippet batang(nilai: number, maks: number, label: string, warna: string)}
  <!-- Ruang 110px di kanan disisihkan untuk angka, supaya batang penuh pun tidak meluber. -->
  <div class="flex items-center gap-3 pr-27.5">
    <span class={['h-7.5 min-w-[3px] flex-none', warna]} style:width="{(nilai / maks) * 100}%"></span>
    <b class="-mr-27.5 flex-none text-[22px] whitespace-nowrap">{nilai} <span class="text-sm font-medium">{label}</span></b>
  </div>
{/snippet}

<Bagian data="dampak" bab="strategi" warna="putih">
  <h2 class="judul max-w-[15em] text-[clamp(38px,6.4vw,88px)]">{d.judul}</h2>
  <p class="mt-6 max-w-[56ch] text-xl">{d.pengantar}</p>
  <ul class="mt-blok">
    {#each d.indikator as i (i.nama)}
      <li class="border-garis-terang grid items-center gap-x-12 gap-y-4 border-t py-6 md:grid-cols-[1fr_1.9fr]">
        <div>
          <h3 class="subjudul">{i.nama}</h3>
          <p>{i.satuan}</p>
          <p class="text-sm">{i.sumber}</p>
        </div>
        <div class="grid gap-1.5">
          {@render batang(i.kini, i.maks, 'hari ini', 'bg-garis-terang')}
          {@render batang(i.target, i.maks, 'target', 'bg-fajar')}
        </div>
      </li>
    {/each}
  </ul>
</Bagian>
