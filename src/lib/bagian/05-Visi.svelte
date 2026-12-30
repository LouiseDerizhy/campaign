<script lang="ts">
  import Bagian from '#lib/komponen/Bagian.svelte';
  import { visi as v } from '#lib/data/kampanye.ts';
  import { parallax } from '#lib/gerak.ts';
</script>

<Bagian data="visi" id="masa-depan" bab="masa-depan" warna="fajar" penuh>
  {#snippet latar()}
    <div class="bg-putih/20 absolute top-[12%] right-[-12vw] aspect-square w-[min(110vw,1000px)] rounded-full" aria-hidden="true" {@attach parallax(-0.28)}></div>
  {/snippet}
  <h2 class="judul mt-auto max-w-[10em] pt-30 text-[clamp(48px,9.2vw,132px)] leading-[.94]">{v.kalimat}</h2>
  <p class="mt-9 mb-auto max-w-[48ch] pb-15 text-[clamp(19px,1.7vw,23px)] font-medium">{v.gambaran}</p>
</Bagian>
