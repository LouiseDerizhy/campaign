<script lang="ts">
  import '../app.css';
  import { asset } from '$app/paths';
  import { identitas as i, masihContoh } from '#lib/data/kampanye.ts';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
  const judul = `${i.kandidat} · ${i.organisasi}`;
</script>

<svelte:head>
  <title>{judul}</title>
  <meta name="description" content="{i.tagline} {i.jabatan}, {i.periode}." />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={judul} />
  <meta property="og:description" content={i.tagline} />
  {#if masihContoh}<meta name="robots" content="noindex" />{/if}
  <link rel="icon" href={asset('favicon.svg')} type="image/svg+xml" />
</svelte:head>

<a href="#isi" class="bg-putih absolute -left-[999px] z-20 px-4 py-3 focus:top-2 focus:left-2">Langsung ke isi</a>
{@render children()}
