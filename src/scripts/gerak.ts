/**
 * Mesin parallax. Pakai: <div data-parallax="0.25"> di dalam <section>.
 * Nilai positif membuat lapisan bergerak lebih lambat dari halaman (terasa jauh), negatif lebih cepat (terasa dekat).
 * Hanya mengubah transform, dan hanya untuk section yang sedang terlihat.
 */
const diam = matchMedia('(prefers-reduced-motion: reduce)');
type Lapis = { el: HTMLElement; v: number; induk: HTMLElement };

const lapis: Lapis[] = [...document.querySelectorAll<HTMLElement>('[data-parallax]')].map((el) => ({
  el, v: Number(el.dataset.parallax) || 0, induk: el.closest('section')!,
}));
const kata = [...document.querySelectorAll<HTMLElement>('[data-kata] span')];
const blokKata = document.querySelector<HTMLElement>('[data-kata]');
const terlihat = new Set<Element>();
let antre = false;

function gambar() {
  antre = false;
  const t = innerHeight;
  // Baca semua posisi dulu, baru menulis, supaya tidak memicu layout berulang.
  const atas = new Map([...terlihat].map((s) => [s, s.getBoundingClientRect().top]));
  const pk = blokKata?.getBoundingClientRect();
  for (const { el, v, induk } of lapis) {
    const y = atas.get(induk);
    if (y !== undefined) el.style.transform = diam.matches ? '' : `translate3d(0,${(-y * v).toFixed(1)}px,0)`;
  }
  if (pk) {
    const maju = diam.matches ? 1 : (t * 0.85 - pk.top) / (t * 0.35 + pk.height);
    kata.forEach((k, i) => k.classList.toggle('nyala', maju * kata.length > i));
  }
}
const minta = () => { if (!antre) { antre = true; requestAnimationFrame(gambar); } };

const pantau = new IntersectionObserver((e) => {
  for (const x of e) x.isIntersecting ? terlihat.add(x.target) : terlihat.delete(x.target);
  minta();
}, { rootMargin: '15% 0px' });
new Set(lapis.map((l) => l.induk)).forEach((s) => pantau.observe(s));

// Navigasi: tandai bab yang sedang dibaca.
const tautan = [...document.querySelectorAll<HTMLAnchorElement>('nav a[data-bab]')];
const baris = document.querySelector<HTMLElement>('nav ol');
const babPantau = new IntersectionObserver((e) => {
  for (const x of e) if (x.isIntersecting) {
    const bab = (x.target as HTMLElement).dataset.bab;
    for (const a of tautan) {
      const ini = a.dataset.bab === bab;
      if (ini) { a.setAttribute('aria-current', 'true'); baris?.scrollTo({ left: a.offsetLeft - 20 }); }
      else a.removeAttribute('aria-current');
    }
  }
}, { rootMargin: '-45% 0px -54% 0px' });
document.querySelectorAll('section[data-bab]').forEach((s) => babPantau.observe(s));

addEventListener('scroll', minta, { passive: true });
addEventListener('resize', minta);
diam.addEventListener('change', minta);
document.documentElement.classList.add('siap');
minta();
