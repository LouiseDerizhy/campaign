<script lang="ts">
  /**
   * Danau dan perbukitan berlapis. Tempatnya sama di pembuka dan penutup, waktunya berbeda:
   * "subuh" dengan satu orang, "siang" dengan banyak orang.
   */
  import { parallax } from '#lib/gerak.ts';

  let { waktu }: { waktu: 'subuh' | 'siang' } = $props();
  const siang = $derived(waktu === 'siang');
  // [x, y kaki, skala, angkat tangan]
  const orang: [number, number, number, boolean][] = $derived(siang
    ? [[590,606,.86,false],[650,600,.94,true],[712,596,.9,false],[768,592,1,true],[832,588,.92,false],[890,585,1.02,true],[952,582,.9,false],[1008,580,.98,true],[1070,577,.9,false],[1126,575,1,false],[1186,573,.94,true],[1242,571,.88,false]]
    : [[1080,577,1.05,true]]);
</script>

<div class={['latar', waktu]} aria-hidden="true">
  <div class="lapis" {@attach parallax(0.42)}>
    <svg viewBox="0 0 1600 900"><circle cx={siang ? 1290 : 1080} cy={siang ? 330 : 470} r="120" class="surya" /></svg>
  </div>
  <div class="lapis" {@attach parallax(0.32)}>
    <svg viewBox="0 0 1600 900"><path class="b1" d="M0 470C120 430 190 380 300 392c90 10 130 58 220 44 110-18 160-108 290-104 100 4 150 84 250 92 110 8 170-72 290-66 110 6 170 50 250 74v468H0z" /></svg>
  </div>
  <div class="lapis" {@attach parallax(0.22)}>
    <svg viewBox="0 0 1600 900">
      <path class="b2" d="M0 520c90-60 190-96 290-70 90 24 130 74 240 84 130 10 220-20 330-10 130 10 190-70 310-84 150-16 280 40 430 90v370H0z" />
      <path class="b2t" d="M290 450c90 24 130 74 240 84 80 6 146-3 210-8-130 26-260 34-350 10-60-16-80-60-100-86zM1170 440c150-16 280 40 430 90v30c-150-30-250-30-340-60-50-18-70-40-90-60z" />
    </svg>
  </div>
  <div class="lapis" {@attach parallax(0.12)}>
    <svg viewBox="0 0 1600 900">
      <path class="air" d="M0 548h1600v352H0z" />
      <path class="kilau" d="M960 556h240l-20 5H985zM1000 572h170l-14 5h-140zM940 590h270l-22 6H966zM1020 610h120l-10 5h-98z" />
    </svg>
  </div>
  <div class="lapis">
    <svg viewBox="0 0 1600 900">
      <path class="b3" d="M0 640c160-50 300-12 460-14 190-2 330-46 560-50 230-4 400 36 580 4v320H0z" />
      {#each orang as [x, y, s, naik] (x)}
        <g class="orang" transform="translate({x} {y + 3}) scale({s})">
          <circle cx="0" cy="-82" r="9.5" />
          <path d="M-13-66q13-7 26 0l3 33h-6l-1 33h-7l-2-29-2 29h-7l-1-33h-6z" />
          {#if naik}
            <path class="lengan" d="M11-62 24-88M-12-62-18-36" /><path class="pelita" d="M24-112c7 9 8 13 8 17a8 8 0 0 1-16 0c0-4 1-8 8-17z" />
          {:else}
            <path class="lengan" d="M12-62 19-36M-12-62-19-36" />
          {/if}
        </g>
      {/each}
      <path class="b4" d="M0 716c200-46 380-20 600 0 330 30 620-40 1000-8v192H0z" />
    </svg>
  </div>
</div>

<style>
  .latar { position: absolute; inset: 0; overflow: hidden; }
  .lapis { position: absolute; bottom: 0; left: 50%; width: max(100%, 1240px, 125svh); translate: -50% 0; }
  .lapis svg { width: 100%; }
  /* Di layar sempit, geser supaya orang dan matahari tetap terlihat. */
  @media (max-width: 767px) { .lapis { translate: -66% 0; }
    /* Teks penutup di ponsel lebih tinggi: naikkan pemandangan dan isi dasarnya. */
    .siang .lapis { bottom: 230px; }
    .siang::after { content: ""; position: absolute; inset: auto 0 0; height: 231px; background: #06292e; } }
  .subuh { background: linear-gradient(#06292e 25%, #0e4a50 55%, #ff8a66 88%); --b1: #2c6a6d; --b2: #13545a; --b2t: #0f474d; --air: #1c656a; --kilau: #ff9a78; --b3: #0a363c; --b4: #06292e; }
  .siang { background: linear-gradient(#8fd0d6, #dcebe9 70%); --b1: #8fbfc1; --b2: #4f9497; --b2t: #3f8387; --air: #b8dcdd; --kilau: #fff; --b3: #0e4a50; --b4: #06292e; }
  .surya { fill: #ff5a36; } .b1 { fill: var(--b1); } .b2 { fill: var(--b2); } .b2t { fill: var(--b2t); }
  .air { fill: var(--air); } .kilau { fill: var(--kilau); } .b3 { fill: var(--b3); } .b4 { fill: var(--b4); }
  .orang { fill: #041d21; } .lengan { fill: none; stroke: #041d21; stroke-width: 6; stroke-linecap: round; }
  .pelita { fill: #ff5a36; } .subuh .pelita { fill: #fff; }
</style>
