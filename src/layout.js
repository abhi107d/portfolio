// Where everything on the page is, measured again whenever something changes its size. There is no 3D in here, so on a
// phone every swipe counts from the first moment on, long before the 3D models have been loaded.
import { clamp } from './math.js';
import { RESTS, restOf } from './years.js';
import { along, createStops, spread, through } from './stops.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

export const HEAD = 56; // height of the menu
export const NAME = 116; // ... and of the big name, on phones
export const SHUT = 0.15; // the part of a screen in which the open camera starts to close, before the next section comes
export let W = 1;
export let H = 1;
export let narrow = false; // a phone or a small tablet: the words come in two steps, on the lower edge
export let mobile = false; // ... and it is held upright, so the picture goes above them
export let paged = false; // a phone with a touch screen: one swipe moves the page by one view
const touch = matchMedia('(pointer: coarse)');

export const sections = $$('[data-view]').map((el) => ({
  el, name: el.dataset.view, panel: el.querySelector('.panel'), seen: 1, a: 0, b: 0,
  pages: !!el.querySelector('.show'), // on phones its words come in two steps
  covered: !!el.nextElementSibling?.matches('.cover'), // the plain part of the page slides over it
}));
export const covers = $$('.cover');
export const jobs = $$('.jobs li').map((el) => ({ el, more: el.querySelector('.more') }));
export const deck = $$('.case').map((el) => ({ el }));
export const stops = createStops();
const goals = [...new Set($$('a[href^="#"]').map((a) => a.hash))].map($); // of the links in the page
let flat = false;
const others = [];
/** `fn` runs after every measurement. */
export const measured = (fn) => others.push(fn);

/** Where a block is on the page, without its entrance. */
function box(el) {
  let top = 0;
  for (let o = el; o; o = o.offsetParent) top += o.offsetTop;
  return { top, bottom: top + el.offsetHeight };
}

export function measure() {
  if (flat) return;
  W = innerWidth;
  H = innerHeight;
  narrow = W < 860;
  mobile = narrow && H > W * 0.9;
  paged = touch.matches && (narrow || H < 560);
  // Room for the longest step, so the list keeps its place while its steps open and close.
  const list = jobs[0].el.parentElement;
  const tall = jobs.map((j) => j.more.firstElementChild.scrollHeight);
  if (narrow) list.style.removeProperty('--most');
  else list.style.setProperty('--most', `${jobs.reduce((sum, j) => sum + j.el.offsetHeight - j.more.offsetHeight, 0) + Math.max(...tall)}px`);
  for (const s of sections) {
    s.a = s.el.getBoundingClientRect().top + scrollY;
    s.b = Math.max(s.a, s.a + s.el.offsetHeight - H);
    // On phones the text lies on the lower edge; `free` is the share of the screen above it.
    const first = Math.min(...[...s.panel.children].map((el) => el.offsetTop));
    s.text = s.panel.offsetHeight - first;
    s.free = mobile ? clamp(first / H, 0.35, 1) : 1;
    s.panel.style.setProperty('--text', `${s.text}px`);
    const top = s.name === 'top' || s.name === 'contact' ? NAME : HEAD;
    s.high = mobile ? 0.5 - (s.free + top / H) / 2 : s.name === 'top' ? -0.03 : 0;
  }
  const last = sections.at(-1);
  const end = document.body.offsetHeight - H; // not scrollHeight: words that are still to rise make that too long
  last.a = Math.min(last.a, end - 1);
  last.b = end;
  stack();
  for (const fn of others) fn();
  stops.set(paged ? views() : []);
  // A link goes right to the first view of its part.
  const first = new Map(stops.list.filter((s) => s.name.endsWith(' 1')).map((s) => [s.name.slice(0, -2), s.y]));
  for (const el of goals) el.style.scrollMarginTop = first.has(el.id) ? `${box(el).top - first.get(el.id)}px` : '';
}

/** The project cards stop below one another, like a deck. A card taller than the screen stops when its end is in view. */
function stack() {
  const [base, step] = narrow ? [54, 7] : [62, 10];
  const pile = deck[0].el.parentElement;
  pile.style.removeProperty('--tall');
  if (!narrow) pile.style.setProperty('--tall', `${Math.max(...deck.map((c) => c.el.offsetHeight))}px`);
  const gap = parseFloat(getComputedStyle(pile).rowGap);
  const room = paged ? stops.room() : H;
  let y = pile.getBoundingClientRect().top + scrollY;
  deck.forEach((c, i) => {
    const tall = c.el.offsetHeight;
    c.top = y;
    c.line = base + i * step;
    c.stick = Math.min(c.line, room - tall - 14);
    c.el.style.setProperty('--stick', `${c.stick}px`);
    y += tall + gap;
  });
}

/**
 * Every view of the page on a phone, from top to bottom, as the scroll position where it is complete. None of them
 * depends on the browser's own bars, which come and go while the page scrolls.
 */
function views() {
  const [room, full] = [stops.room(), stops.full()];
  const list = [];
  const add = (name, ...at) => at.forEach((y, i) => list.push({ name: `${name} ${i + 1}`, y }));
  const scenes = (from, to) => {
    for (const s of sections.slice(sections.findIndex((o) => o.name === from), sections.findIndex((o) => o.name === to) + 1)) {
      const h = s.el.offsetHeight;
      if (s.name === 'top' || s.name === 'contact') add(s.name, s.a);
      else if (s.name === 'experience') add(s.name, ...RESTS.map((_, i) => s.a + (h - (room + full) / 2) * [0.01, restOf(1), restOf(2), restOf(3), 0.99][i]));
      else add(s.name, ...spread(s.a, s.a + h - full * (s.name === 'eye' ? 1 + SHUT : 1), room * 1.25)); // the words, then what to try
    }
  };
  scenes('top', 'hand');
  add('work', box(covers[0]).top);
  deck.forEach((c, i) => {
    const end = c.top - c.stick;
    add(`case ${i + 1}`, ...(c.stick < 8 ? spread(c.top - c.line, end, room) : [end])); // a card taller than the screen is two views
  });
  scenes('experience', 'experience');
  const rows = new Map(); // cards side by side are one view
  for (const { top, bottom } of $$('.cards li').map(box)) rows.set(top, Math.max(bottom, rows.get(top) ?? 0));
  const [first, ...others] = [...rows].map(([top, bottom]) => ({ top, bottom }));
  add('more', Math.min(Math.max(box($('#more-h')).top - 64, first.bottom + 14 - room), first.top - 14));
  others.forEach((b, i) => add(`more ${i + 2}`, ...through(b.top, b.bottom, room)));
  const map = box($('.map'));
  add('tools', ...along($$('.node').map(box), box($('#tools-h')).top - 64, map.bottom + 20 - room, room, HEAD + $('.picks').offsetHeight));
  scenes('contact', 'contact');
  return list;
}

/** Without 3D the page is plain: everything stands where the style sheet puts it, and it scrolls freely. */
export function plain() {
  flat = true;
  document.body.classList.add('flat');
  stops.off();
  for (const el of [...sections.map((s) => s.panel), ...deck.map((c) => c.el), deck[0].el.parentElement, jobs[0].el.parentElement, ...goals]) el.removeAttribute('style');
}

/** From now on, when everything that belongs to the page is in it. */
export function watch() {
  addEventListener('resize', measure);
  touch.addEventListener('change', measure);
  document.fonts?.ready.then(measure);
  new ResizeObserver(measure).observe(document.body);
  measure();
}
