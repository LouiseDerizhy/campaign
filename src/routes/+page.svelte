<script lang="ts">
  import Navigasi from '#lib/komponen/Navigasi.svelte';
  import Pembuka from '#lib/bagian/01-Pembuka.svelte';
  import Panggilan from '#lib/bagian/02-Panggilan.svelte';
  import Kenyataan from '#lib/bagian/03-Kenyataan.svelte';
  import TitikBalik from '#lib/bagian/04-TitikBalik.svelte';
  import Visi from '#lib/bagian/05-Visi.svelte';
  import Misi from '#lib/bagian/06-Misi.svelte';
  import Program from '#lib/bagian/07-Program.svelte';
  import SeratusHari from '#lib/bagian/08-SeratusHari.svelte';
  import Dampak from '#lib/bagian/09-Dampak.svelte';
  import Kepemimpinan from '#lib/bagian/10-Kepemimpinan.svelte';
  import Komitmen from '#lib/bagian/11-Komitmen.svelte';
  import Penutup from '#lib/bagian/12-Penutup.svelte';
</script>

<Navigasi />
<main id="isi">
  <Pembuka />
  <Panggilan /><Kenyataan /><TitikBalik />
  <Visi /><Misi />
  <Program /><SeratusHari /><Dampak />
  <Kepemimpinan /><Komitmen />
  <Penutup />
</main>
