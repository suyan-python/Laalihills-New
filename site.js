// Laali Hills, every page: menu, header, bag count, reveals, parallax. The shop itself is app.js (home page only).
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Links glide within a page, but a link from another page lands straight away
const ready = () => setTimeout(() => document.documentElement.classList.add('is-ready'), 300);
if (document.readyState === 'complete') ready();
else addEventListener('load', ready, { once: true });

/* ---------- Menu ---------- */
const nav = $('.nav'), menuBtn = $('.nav__menu');
const setMenu = open => { nav.dataset.open = open; menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
menuBtn.addEventListener('click', () => setMenu(nav.dataset.open !== 'true'));
$('.nav__links').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.dataset.open === 'true') { setMenu(false); menuBtn.focus(); } });

// Bag count on pages without the shop (app.js keeps it live on the home page)
try {
  const n = Object.values(JSON.parse(localStorage.getItem('lh-bag')) || {}).reduce((a, b) => a + b, 0);
  $$('.bag-count').forEach(el => el.textContent = n);
} catch { /* private mode: count stays 0 */ }

/* ---------- Motion: reveal, header, parallax ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
}), { rootMargin: '0px 0px -6% 0px' });
$$('.reveal, .rise').forEach(el => io.observe(el));

// Our story: the altitude beside each line counts down as its stops cross the middle of the screen
const stops = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  const m = $('.meter output', en.target.closest('.way'));
  if (m.textContent === en.target.dataset.alt) return;
  m.textContent = en.target.dataset.alt;
  m.classList.remove('tick'); void m.offsetWidth; m.classList.add('tick');
}), { rootMargin: '-45% 0px -50% 0px' });
$$('.stop[data-alt]').forEach(el => stops.observe(el));

// Our story, the women of the hills: the picture in the middle is the one just before the words now crossing the middle of the screen
const said = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) $$('.her3__pic').forEach(p => p.classList.toggle('is-on', p === en.target.previousElementSibling));
}), { rootMargin: '-50% 0px -50% 0px' });
$$('.her3__say').forEach(el => said.observe(el));

// Nothing on the page is moved by script while it scrolls. Safari scrolls on its own and lets scripts catch up a moment later, so anything a script moves in step with the page shakes.
document.body.insertAdjacentHTML('beforeend', '<a class="totop" href="#top" aria-label="Back to the top"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M10 16V4M5 9l5-5 5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>');
const up = $('.totop'), end = $('.foot__sign');
let last = 0;
const scrolled = () => {
  nav.classList.toggle('is-solid', scrollY > 24);
  const back = innerWidth >= 768 || scrollY < last; last = scrollY; // on a phone it would sit on "Add to bag", so it waits until someone scrolls back up
  up.classList.toggle('is-on', back && scrollY > innerHeight * 1.5 && end.getBoundingClientRect().top > innerHeight);
};
addEventListener('scroll', scrolled, { passive: true });
scrolled();

const away = new IntersectionObserver(es => es.forEach(en => en.target.classList.toggle('is-away', !en.isIntersecting)));
$$('.hero, .say2__words, .foot__ridge, .closing__mark').forEach(el => away.observe(el));

// Sky and wordmark lean a little away from a mouse, for depth. Not the near leaves: they run off the screen, and moving them can open a gap at its edge
const hero = $('.hero');
if (hero && !reduce && matchMedia('(pointer: fine)').matches) hero.addEventListener('pointermove', e => {
  const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  $$('[data-depth]', hero).forEach(l => { const k = +l.dataset.depth; l.style.translate = `${(-x * 16 * k).toFixed(1)}px ${(-y * 8 * k).toFixed(1)}px`; });
});
