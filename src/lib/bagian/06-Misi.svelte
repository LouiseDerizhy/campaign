<script lang="ts">
  import Bagian from '#lib/komponen/Bagian.svelte';
  import { misi as m, titikBalik } from '#lib/data/kampanye.ts';

  const gejala = (id: string) => titikBalik.akar.find((a) => a.id === id)?.gejala;
</script>

<Bagian data="misi" bab="masa-depan" warna="putih">
  <h2 class="judul max-w-[15em] text-[clamp(38px,6.4vw,88px)]">{m.judul}</h2>
  <ul class="mt-blok">
    {#each m.daftar as x (x.id)}
      <li class="border-malam grid items-center gap-x-12 gap-y-3 border-t-2 py-[clamp(20px,2.6vw,36px)] md:grid-cols-[1.3fr_1fr]">
        <h3 class="judul text-danau text-[clamp(52px,10vw,140px)] leading-[.9] font-stretch-[72%]">{x.nama}</h3>
        <div>
          <p class="text-[clamp(19px,1.7vw,23px)] leading-[1.4]">{x.isi}</p>
          <p class="mt-3 text-[15px]">Menjawab: {gejala(x.menjawab)}</p>
        </div>
      </li>
    {/each}
  </ul>
</Bagian>
