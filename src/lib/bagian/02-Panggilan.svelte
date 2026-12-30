<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import Bagian from '#lib/komponen/Bagian.svelte';
  import { panggilan as p } from '#lib/data/kampanye.ts';
  import { ikutiGulir } from '#lib/gerak.ts';

  const kata = p.pertanyaan.split(' ');
  // Awalnya semua kata terang, sehingga tanpa JavaScript kalimat tetap terbaca penuh.
  let nyala = $state(kata.length);

  const terangiKata: Attachment<HTMLElement> = (el) =>
    ikutiGulir(el, (_, diam) => {
      const { top, height } = el.getBoundingClientRect();
      const maju = (innerHeight * 0.85 - top) / (innerHeight * 0.35 + height);
      nyala = diam ? kata.length : Math.ceil(maju * kata.length);
    });
</script>

<Bagian data="panggilan" id="masa-lalu" bab="masa-lalu" warna="malam">
  <h2 class="judul max-w-[11em] text-[clamp(44px,8.6vw,124px)]" {@attach terangiKata}>
    {#each kata as k, n (n)}<span class={['transition-colors duration-350', n >= nyala && 'text-redup']}>{k}</span>{' '}{/each}
  </h2>
  <div class="mt-[clamp(64px,9vw,130px)] grid gap-x-[clamp(32px,7vw,110px)] gap-y-12 md:grid-cols-2">
    {#each [{ judul: 'Yang sudah kita capai', isi: p.tercapai, kelas: '' }, { judul: 'Yang belum selesai', isi: p.belumSelesai, kelas: 'text-fajar' }] as k (k.judul)}
      <div>
        <h3 class={['subjudul', k.kelas]}>{k.judul}</h3>
        <ul class="mt-5">{#each k.isi as x (x)}<li class="border-garis-gelap border-t py-4 text-[19px]">{x}</li>{/each}</ul>
      </div>
    {/each}
  </div>
</Bagian>
