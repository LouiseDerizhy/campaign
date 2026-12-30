<script lang="ts">
  import Bagian from '#lib/komponen/Bagian.svelte';
  import { komitmen as k } from '#lib/data/kampanye.ts';
</script>

<Bagian data="komitmen" bab="orang" warna="putih">
  <h2 class="judul max-w-[15em] text-[clamp(38px,6.4vw,88px)]">{k.judul}</h2>
  <ol class="mt-blok grid gap-x-[clamp(32px,6vw,96px)] gap-y-[clamp(40px,5vw,72px)] md:grid-cols-2">
    {#each k.janji as j (j.isi)}
      <li>
        <p class="judul mb-4 text-[clamp(28px,3.4vw,46px)] leading-[1.04]">{j.isi}</p>
        <p>Cara memeriksanya: {j.bukti}</p>
      </li>
    {/each}
  </ol>
</Bagian>
