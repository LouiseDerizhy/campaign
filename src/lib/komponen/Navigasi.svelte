<script lang="ts">
  import { identitas } from '#lib/data/kampanye.ts';

  const bab = [
    ['masa-lalu', 'Masa lalu'], ['masa-kini', 'Masa kini'], ['masa-depan', 'Masa depan'],
    ['strategi', 'Strategi'], ['orang', 'Tim'], ['pilihan', 'Pilihan'],
  ] as const;
  let aktif = $state('');
  let baris: HTMLOListElement;

  // Tandai bab yang sedang dibaca: section yang melewati tengah layar.
  $effect(() => {
    const pantau = new IntersectionObserver((e) => {
      for (const x of e) if (x.isIntersecting) aktif = (x.target as HTMLElement).dataset.bab ?? '';
    }, { rootMargin: '-45% 0px -54% 0px' });
    document.querySelectorAll('section').forEach((s) => pantau.observe(s));
    return () => pantau.disconnect();
  });
  $effect(() => {
    const a = baris.querySelector<HTMLElement>(`[href="#${aktif}"]`);
    baris.scrollTo({ left: a ? a.offsetLeft - 20 : 0 });
  });
</script>

<nav aria-label="Bab kampanye" class="bg-malam text-putih px-tepi fixed inset-x-0 top-0 z-10 flex h-13 items-center gap-6 text-[15px]">
  <a href="#pembuka" class="hidden min-h-11 flex-none items-center font-[750] font-stretch-[88%] whitespace-nowrap md:flex">{identitas.kandidat}</a>
  <ol bind:this={baris} class="relative flex gap-5.5 overflow-x-auto [scrollbar-width:none] md:ml-auto">
    {#each bab as [id, nama] (id)}
      <li class="flex-none">
        <a
          href="#{id}"
          aria-current={aktif === id ? 'true' : undefined}
          class="text-kabut hover:text-putih aria-[current]:text-putih flex min-h-11 items-center border-y-3 border-transparent whitespace-nowrap hover:border-b-fajar aria-[current]:border-b-fajar"
        >{nama}</a>
      </li>
    {/each}
  </ol>
</nav>
