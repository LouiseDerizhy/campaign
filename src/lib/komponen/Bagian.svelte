<script lang="ts">
  /** Pembungkus semua section: warna, jarak, bab navigasi, dan label "Data contoh". */
  import type { Snippet } from 'svelte';
  import { semua, type KunciBagian } from '#lib/data/kampanye.ts';

  interface Props {
    data: KunciBagian;
    bab?: string;
    id?: string;
    warna?: keyof typeof kelasWarna;
    /** Setinggi layar, isi menyebar dari atas ke bawah. */
    penuh?: boolean;
    latar?: Snippet;
    children: Snippet;
  }
  const kelasWarna = {
    malam: 'bg-malam text-putih',
    danau: 'bg-danau text-putih',
    kabut: 'bg-kabut',
    putih: 'bg-putih',
    fajar: 'bg-fajar',
  };
  let { data, bab, id, warna = 'putih', penuh = false, latar, children }: Props = $props();
</script>

<section {id} data-bab={bab} data-bagian={data} class={['px-tepi relative overflow-clip', kelasWarna[warna], penuh ? 'grid min-h-svh' : 'py-bagian']}>
  {@render latar?.()}
  <div class={['max-w-isi relative mx-auto w-full min-w-0', penuh && 'flex flex-col']}>
    {@render children()}
    {#if semua[data].contoh}
      <p class={['w-fit border-[1.5px] border-dashed px-3 py-1.5 text-sm', penuh ? 'mt-3 mb-4' : 'mt-10', data === 'penutup' && 'text-putih']}>
        Data contoh, belum data asli. Sumber: <code class="text-[13px] wrap-anywhere">kampanye.ts → {data}</code>
      </p>
    {/if}
  </div>
</section>
