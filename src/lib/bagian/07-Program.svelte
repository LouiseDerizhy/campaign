<script lang="ts">
  import Bagian from '#lib/komponen/Bagian.svelte';
  import { misi, program as p } from '#lib/data/kampanye.ts';

  const kolom = [
    ['Masalah', 'masalah'], ['Tujuan', 'tujuan'], ['Pelaksanaan', 'pelaksanaan'],
    ['Penerima manfaat', 'sasaran'], ['Tanda berhasil', 'indikator'], ['Waktu', 'waktu'],
  ] as const;
  const namaMisi = (id: string) => misi.daftar.find((m) => m.id === id)?.nama;
</script>

<Bagian data="program" id="strategi" bab="strategi" warna="danau">
  <h2 class="judul mb-blok max-w-[15em] text-[clamp(38px,6.4vw,88px)]">{p.judul}</h2>
  {#each p.daftar as x (x.nama)}
    <article class="border-garis-gelap grid gap-x-[clamp(32px,5vw,80px)] gap-y-7 border-t py-[clamp(40px,5vw,72px)] lg:grid-cols-[1fr_1.6fr]">
      <header class="self-start lg:sticky lg:top-22">
        <h3 class="judul text-[clamp(42px,5.4vw,76px)] leading-[.94] font-stretch-[76%]">{x.nama}</h3>
        <p class="text-kabut mt-3.5">Misi: {namaMisi(x.misi)}</p>
      </header>
      <dl class="grid gap-x-9 gap-y-5 sm:grid-cols-2 sm:gap-y-7">
        {#each kolom as [label, f] (f)}
          <div class={f === 'indikator' ? 'bg-fajar text-malam px-5 py-4.5 font-semibold' : 'text-kabut'}>
            <dt class={['mb-1 font-bold', f !== 'indikator' && 'text-putih']}>{label}</dt>
            <dd>{x[f]}</dd>
          </div>
        {/each}
      </dl>
    </article>
  {/each}
</Bagian>
