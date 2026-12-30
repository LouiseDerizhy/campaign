/**
 * Mesin parallax. Pakai sebagai attachment di dalam <section>:
 *
 *   <div {@attach parallax(0.25)}>…</div>
 *
 * Nilai positif membuat lapisan bergerak lebih lambat dari halaman (terasa jauh), negatif lebih cepat (terasa dekat).
 * Semua lapisan berbagi satu pendengar gulir. Hanya transform yang diubah, dan hanya untuk section yang terlihat.
 */
import type { Attachment } from 'svelte/attachments';

type Gambar = (atas: number, diam: boolean) => void;

const section = new Map<Element, Set<Gambar>>();
const terlihat = new Set<Element>();
let antre = false;
let pantau: IntersectionObserver | undefined;
let diam: MediaQueryList | undefined;

function gambar() {
  antre = false;
  // Baca semua posisi dulu, baru menulis, supaya tidak memicu layout berulang.
  const posisi = [...terlihat].map((s) => [s, s.getBoundingClientRect().top] as const);
  for (const [s, atas] of posisi) section.get(s)?.forEach((f) => f(atas, diam!.matches));
}
function minta() {
  if (!antre) { antre = true; requestAnimationFrame(gambar); }
}
function mulai() {
  diam = matchMedia('(prefers-reduced-motion: reduce)');
  diam.addEventListener('change', minta);
  addEventListener('scroll', minta, { passive: true });
  addEventListener('resize', minta);
  pantau = new IntersectionObserver((e) => {
    for (const x of e) x.isIntersecting ? terlihat.add(x.target) : terlihat.delete(x.target);
    minta();
  }, { rootMargin: '15% 0px' });
}
function berhenti() {
  diam?.removeEventListener('change', minta);
  removeEventListener('scroll', minta);
  removeEventListener('resize', minta);
  pantau?.disconnect();
  pantau = undefined;
}

/** Panggil `f` setiap kali halaman digulir selama section induk `el` terlihat. */
export function ikutiGulir(el: Element, f: Gambar): () => void {
  const induk = el.closest('section');
  if (!induk) throw new Error('parallax harus berada di dalam <section>');
  if (!pantau) mulai();
  const daftar = section.get(induk) ?? new Set<Gambar>();
  daftar.add(f);
  section.set(induk, daftar);
  pantau!.observe(induk);
  return () => {
    daftar.delete(f);
    if (daftar.size) return;
    section.delete(induk);
    terlihat.delete(induk);
    pantau?.unobserve(induk);
    if (!section.size) berhenti();
  };
}

export const parallax = (v: number): Attachment<HTMLElement> => (el) => {
  el.style.willChange = 'transform';
  return ikutiGulir(el, (atas, diam) => {
    el.style.transform = diam ? '' : `translate3d(0,${(-atas * v).toFixed(1)}px,0)`;
  });
};
