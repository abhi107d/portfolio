// On a phone every swipe ends on the next view of the page, however fast it is. The browser does the scrolling and
// stops at marks in the page (CSS scroll snapping); this file says where the marks are. While the page rests, only the
// marks of the views before and after this one are there, so even the fastest swipe has nowhere else to go.

/** Equal steps from `first` to `last`, none longer than `most`. */
export function spread(first, last, most) {
  const n = Math.max(1, Math.ceil((last - first) / most - 1e-6));
  return Array.from({ length: n + 1 }, (_, i) => first + ((last - first) * i) / n);
}

/** Stops that show the page from `top` to `bottom` on a screen `room` high: one if that fits, more if it does not. */
export function through(top, bottom, room, edge = 14) {
  const [first, last] = [top - edge, bottom + edge - room];
  return last <= first ? [(first + last) / 2] : spread(first, last, room * 0.75);
}

/**
 * Stops for blocks that pass under a bar on the upper edge. Every block that fits below the bar is seen whole at one of
 * them. As few stops as possible, in equal steps if that works too.
 */
export function along(blocks, first, last, room, bar) {
  const stops = [first];
  for (let y = first; y < last - 1; stops.push(y)) {
    const cut = blocks.find((b) => b.bottom > y + room);
    const next = cut ? cut.top - bar : last;
    y = Math.min(last, next > y + 8 ? next : y + (room - bar) * 0.7);
  }
  if (stops.length < 3) return stops;
  const even = spread(first, last, (last - first) / (stops.length - 1));
  const whole = (b) => b.bottom - b.top > room - bar || even.some((y) => b.top >= y + bar - 1 && b.bottom <= y + room + 1);
  return blocks.every(whole) ? even : stops;
}

/** The stop nearest to a scroll position. */
export const nearest = (list, y) => list.reduce((best, s, i) => (Math.abs(s.y - y) < Math.abs(list[best].y - y) ? i : best), 0);

/** The stop where a page that moves in the direction `way` is about to arrive. */
export function ahead(list, y, way) {
  const i = way > 0 ? list.findIndex((s) => s.y > y - 2) : list.findLastIndex((s) => s.y < y + 2);
  return i < 0 ? nearest(list, y) : i;
}

/** Keep the marks in the page up to date, one for every stop `{ name, y }`. */
export function createStops() {
  const host = document.createElement('div');
  host.id = 'stops';
  host.setAttribute('aria-hidden', 'true');
  host.append(document.createElement('b')); // as high as the screen without the browser's bars; the box itself: with them
  document.body.append(host);
  const marks = new Map();
  let list = [];
  let off = false;
  let touching = false;
  let timer = 0;
  const now = { y: scrollY, way: 0, at: 0 }; // how the page moved last
  const leave = (from, to) => list.forEach(({ name }, i) => (marks.get(name).hidden = i < from || i > to));
  const around = (i) => leave(i - 1, i + 1);
  /** When the page has come to rest, only the views next to this one stay within reach. */
  const rest = (ms = 140) => {
    clearTimeout(timer);
    timer = setTimeout(() => !touching && list.length && around(nearest(list, scrollY)), ms);
  };
  /** A link, a button or a key may go anywhere. */
  const all = () => {
    leave(0, Infinity);
    rest(700);
  };
  addEventListener('scroll', () => {
    const y = scrollY;
    Object.assign(now, { y, way: Math.sign(y - now.y) || now.way, at: performance.now() });
    rest();
  }, { passive: true });
  addEventListener('touchstart', (e) => {
    touching = true;
    if (!list.length) return;
    if (e.touches.length > 1) leave(0, Infinity);
    // The next swipe came before the page was at rest: it goes on from the view that was about to arrive.
    else if (performance.now() - now.at < 120) around(ahead(list, scrollY, now.way));
  }, { passive: true });
  for (const end of ['touchend', 'touchcancel']) {
    addEventListener(end, (e) => {
      touching = e.touches.length > 0;
      rest();
    }, { passive: true });
  }
  for (const go of ['click', 'keydown', 'focusin', 'hashchange']) addEventListener(go, all, true);
  return {
    /** Height of the screen with the browser's bars, and without them. */
    room: () => host.offsetHeight,
    full: () => host.firstChild.offsetHeight,
    set(next) {
      next = (off ? [] : next).map(({ name, y }) => ({ name, y: Math.max(0, Math.round(y)) }));
      next = next.sort((a, b) => a.y - b.y).filter((s, i) => !i || s.y > next[i - 1].y);
      if (next.length === list.length && next.every((s, i) => s.name === list[i].name && s.y === list[i].y)) return;
      // A mark stays with its view when the page changes, so the browser stays on that view too.
      const names = new Set(next.map((s) => s.name));
      for (const [name, el] of marks) {
        if (names.has(name)) continue;
        el.remove();
        marks.delete(name);
      }
      for (const { name, y } of next) {
        if (!marks.has(name)) marks.set(name, host.appendChild(document.createElement('i')));
        marks.get(name).style.top = `${y}px`;
      }
      list = next;
      all();
      document.documentElement.classList.toggle('stops', list.length > 0);
    },
    /** Scroll freely from now on. */
    off() {
      off = true;
      this.set([]);
    },
    get list() {
      return list;
    },
  };
}
