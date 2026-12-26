// On a phone the page moves by views: one swipe, one view, however fast or long the swipe is. The browser does not
// scroll there by itself. The page follows the finger, glides to the next view when the finger is lifted, and stops.
// One swipe on a touchpad, one turn of the mouse wheel and the arrow keys move it by one view as well.

/** Equal steps from `first` to `last`, none longer than `most`. */
export function spread(first, last, most) {
  const n = Math.max(1, Math.ceil((last - first) / most - 1e-6));
  return Array.from({ length: n + 1 }, (_, i) => first + ((last - first) * i) / n);
}

/** Stops that show the page from `top` to `bottom` on a screen `room` high: one if that fits, more if it does not. */
export function through(top, bottom, room, edge = 14) {
  let [first, last] = [top - edge, bottom + edge - room];
  if (last - first <= edge * 2.5) return [(first + last) / 2];
  const short = room * 0.3 - (last - first); // a swipe has to move the page far enough to be seen
  if (short > 0) [first, last] = [first - short / 2, last + short / 2];
  return spread(first, last, room * 0.75);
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

/**
 * What a swipe asks for: 1 is the next view, -1 the one before, 0 stays here. `moved` is how far the finger has pushed
 * the page on (px), `speed` how fast it left the screen (px/ms), and `room` the height of the screen.
 */
export function ask(moved, speed, room) {
  if (Math.abs(speed) > 0.2) return moved * speed > 0 ? Math.sign(moved) : 0; // pushed back at the end: not meant
  return Math.abs(moved) > room * 0.08 ? Math.sign(moved) : 0;
}

/** How fast a finger moves at the end of its `trail` of [time, y]: px/ms, up is positive. */
export function pace(trail) {
  const [end, y] = trail.at(-1);
  const [start, from] = trail.find(([t]) => end - t <= 100);
  return end > start ? (from - y) / (end - start) : 0;
}

const PULL = 0.012; // 1/ms: higher is quicker
/** Where the page is `t` ms after it was let go at `from` with `speed` (px/ms), on its way to `to`. It never goes past it. */
export function glide(from, to, speed, t) {
  const off = from - to;
  const way = Math.sign(to - from);
  const v = way * Math.min(Math.abs(off) * PULL, Math.max(0, speed * way));
  return to + (off + (v + PULL * off) * t) * Math.exp(-PULL * t);
}

/**
 * Tells one swipe on a touchpad, or one turn of a mouse wheel, from the next. The computer goes on sending small steps
 * long after the fingers have left. Pass every step (px) with its time (ms): the result is 1 or -1 when a new swipe down
 * or up has begun, else 0. `took` is the time the step stands for, if that is not the time since the one before.
 */
export function createWheel() {
  let [last, size, way, turn, begun] = [-1e9, 0, 0, 0, 0];
  let [speed, peak, low] = [0, 0, 0];
  return (delta, at, took = at - last) => {
    const pause = at - last > 180;
    const even = Math.abs(delta) === size; // a mouse wheel turns in steps of one size
    [last, size] = [at, Math.abs(delta)];
    if (pause) [way, turn, speed] = [0, 0, size / 16];
    else speed += (size / Math.max(8, took) - speed) * (1 - Math.exp(-took / 40));
    if (Math.sign(delta) !== way) {
      turn += delta;
      if (Math.abs(turn) < 16) return 0; // fingers that only tremble
      way = Math.sign(turn);
    } else {
      turn = 0;
      if (speed > peak) peak = low = speed;
      low = Math.min(low, speed);
      // Another swipe while the last one runs out: it had become slow, and is clearly faster again.
      if (even || at - begun < 300 || low > peak / 2 || speed < low * 2 + 0.4) return 0;
    }
    begun = at;
    turn = 0;
    peak = low = speed;
    return way;
  };
}

const SLOP = 8; // px a finger moves before it is a swipe
const HOLD = 16; // the page starts to move without a jump, although the browser reports the first px late
const REST = 140; // ms without movement
const KEYS = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1, Home: -1e9, End: 1e9 };
/** The page gives way a little beyond the last place it can be pushed to. */
const soft = (d) => (48 * d) / (d + 160);

/** Moves the page from stop to stop. They are set as a list of `{ name, y }`; without any, the page scrolls freely. */
export function createStops() {
  const root = document.documentElement;
  const host = document.createElement('div');
  host.id = 'stops';
  host.setAttribute('aria-hidden', 'true');
  host.append(document.createElement('b')); // as high as the screen without the browser's bars; the box itself: with them
  document.body.append(host);
  let list = [];
  let off = false;
  let at = 0; // the view the page is on, or on its way to
  let way = null; // ... and how it gets there
  let rests = false; // it stands on that view
  let finger = null; // on the screen
  let queued = 0;
  let timer = 0;

  const put = (top) => scrollTo({ top, behavior: 'instant' });
  const zoomed = () => (window.visualViewport?.scale ?? 1) > 1.02;
  const marked = () => getSelection()?.type === 'Range';
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => (document.body.dataset.still ?? String(calm.matches)) === 'true';
  const here = () => (way ? at : nearest(list, scrollY));

  function go(i, speed = 0) {
    at = Math.min(list.length - 1, Math.max(0, i));
    way = { from: scrollY, to: list[at].y, speed, t: 0, last: performance.now() };
    rests = false;
    queued ||= requestAnimationFrame(step);
  }
  function step(now) {
    queued = 0;
    if (!way) return;
    way.t += Math.min(50, Math.max(0, now - way.last)) * (still() ? 2.5 : 1); // after a pause in the picture it goes on where it was
    way.last = now;
    const y = glide(way.from, way.to, way.speed, way.t);
    const there = Math.abs(y - way.to) < 0.5;
    put(there ? way.to : y);
    if (there) [way, rests] = [null, true];
    else queued = requestAnimationFrame(step);
  }
  /** Something else moves the page, such as the browser itself: when it is done, go to the nearest view. */
  function settle() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const y = scrollY;
      // It may only have been held up by a busy page: look again two frames later.
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (!list.length || way || finger || zoomed()) return;
        if (Math.abs(scrollY - y) > 0.5) return settle();
        at = nearest(list, y);
        rests = Math.abs(list[at].y - y) <= 1;
        if (!rests) go(at);
      }));
    }, REST);
  }

  // A finger on the screen ------------------------------------------------------------------
  function down(e) {
    if (finger?.page) release(0, 0);
    const t = e.touches[0];
    finger = {
      id: t.identifier, x: t.clientX, y: t.clientY, trail: [[e.timeStamp, t.clientY]], target: e.target, marked: marked(),
      page: false, // it moves the page
      own: e.touches.length > 1 || zoomed(), // it does something else: two fingers zoom, a slider slides
    };
    // Something taken out of the page meanwhile still hears of the finger that landed on it, but the window does not.
    for (const [name, fn] of Object.entries({ touchmove: move, touchend: up, touchcancel: up })) e.target.addEventListener(name, fn, { passive: true });
  }
  function track(t, time) {
    const [dx, dy] = [t.clientX - finger.x, t.clientY - finger.y];
    if (!finger.page) {
      if (Math.hypot(dx, dy) < SLOP) return;
      const lean = finger.target.closest?.('.picks, input, .screen canvas') ? 1 : 0.5; // these can be used sideways
      if (Math.abs(dy) < Math.abs(dx) * lean || (marked() && !finger.marked)) {
        finger.own = true;
        return;
      }
      Object.assign(finger, { page: true, from: here(), base: scrollY, grip: finger.y + Math.sign(dy) * Math.min(HOLD, Math.abs(dy)) });
      way = null;
      rests = false;
      // Whatever is below the finger must not take the swipe for itself.
      root.classList.add('swiping');
      finger.target.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true, pointerType: 'touch' }));
    }
    finger.trail.push([time, t.clientY]);
    const y = finger.base + finger.grip - t.clientY;
    const [lo, hi] = [list[Math.max(0, finger.from - 1)].y, list[Math.min(list.length - 1, finger.from + 1)].y];
    put(y < lo ? lo - soft(lo - y) : y > hi ? hi + soft(y - hi) : y);
  }
  const mine = (touches) => [...touches].find((t) => t.identifier === finger.id);
  function move(e) {
    if (!finger || finger.own) return;
    const t = mine(e.changedTouches);
    if (t) track(t, e.timeStamp);
  }
  /** ... and the browser must not scroll as well. */
  function hold(e) {
    move(e);
    if (finger?.page && e.cancelable) e.preventDefault();
  }
  function release(steps, speed) {
    const { from } = finger;
    finger = null;
    setTimeout(() => root.classList.remove('swiping'));
    go(from + steps, speed);
  }
  function up(e) {
    if (!finger) return;
    const t = mine(e.changedTouches);
    if (t && !finger.own && e.type === 'touchend') track(t, e.timeStamp); // the fastest swipes have no steps in between
    if (finger.page) {
      const speed = pace(finger.trail);
      if (t) release(e.type === 'touchend' ? ask(finger.y - t.clientY, speed, innerHeight) : 0, speed);
    } else if (!e.touches.length) {
      finger = null;
      settle();
    }
  }

  // Touchpad, mouse wheel and keys ------------------------------------------------------------
  const turned = createWheel();
  let [clock, beat, heard, stamp] = [0, 0, -1e9, 0];
  let beating = false;
  /** The time for the wheel stands still while the page is too busy to draw: a break in its steps then means nothing. */
  function pulse(now) {
    clock += Math.min(50, Math.max(0, now - beat));
    beat = now;
    beating = clock - heard < 400;
    if (beating) requestAnimationFrame(pulse);
  }
  function wheel(e) {
    if (e.ctrlKey || zoomed() || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (!beating) {
      clock += 1000;
      beat = performance.now();
      beating = true;
      requestAnimationFrame(pulse);
    }
    heard = clock + Math.min(50, Math.max(0, performance.now() - beat));
    // What came in while the page was busy arrives as one large step.
    const steps = turned(e.deltaY * [1, 18, innerHeight][e.deltaMode], heard, e.timeStamp - stamp);
    stamp = e.timeStamp;
    if (steps && !finger?.page) go(here() + steps);
  }
  function key(e) {
    const steps = e.key === ' ' && e.shiftKey ? -1 : KEYS[e.key];
    if (!steps || e.ctrlKey || e.altKey || e.metaKey || zoomed()) return;
    if (e.target.closest?.(e.key === ' ' ? 'input, video, button' : 'input, video')) return;
    e.preventDefault();
    if (!e.repeat || !way) go(here() + steps);
  }

  addEventListener('scroll', () => {
    if (way || finger?.page || !list.length) return;
    rests = Math.abs(scrollY - list[at].y) < 2;
    if (!rests) settle();
  }, { passive: true });
  /** Go to the view of this name, if there is one. */
  function to(name) {
    const i = list.findIndex((s) => s.name === name);
    if (i >= 0) go(i);
    return i >= 0;
  }
  addEventListener('click', (e) => {
    const link = e.target.closest?.('a[href^="#"]');
    if (link && !to(`${link.hash.slice(1)} 1`)) way = null;
  });
  window.visualViewport?.addEventListener('resize', () => {
    root.classList.toggle('zoomed', zoomed());
    settle();
  });
  /** Take over from the browser, or hand back to it. */
  function control(on) {
    const change = on ? addEventListener : removeEventListener;
    change('touchstart', down, { passive: true });
    for (const [name, fn] of Object.entries({ touchmove: hold, wheel, keydown: key })) change(name, fn, { passive: false });
    for (const name of ['touchend', 'touchcancel']) change(name, up, { passive: true });
    root.classList.toggle('stops', on);
    // While a video shows the browser's own buttons, it keeps every touch to itself: a swipe that starts there would do nothing.
    for (const clip of document.querySelectorAll('video')) clip.controls = !on;
    if (on) return;
    way = finger = null;
    root.classList.remove('swiping');
  }

  return {
    /** Height of the screen with the browser's bars, and without them. */
    room: () => host.offsetHeight,
    full: () => host.firstChild.offsetHeight,
    set(next) {
      const end = Math.max(0, document.body.offsetHeight - innerHeight);
      next = (off ? [] : next).map(({ name, y }) => ({ name, y: Math.min(end, Math.max(0, Math.round(y))) }));
      next = next.sort((a, b) => a.y - b.y).filter((s, i) => !i || s.y > next[i - 1].y);
      if (next.length === list.length && next.every((s, i) => s.name === list[i].name && s.y === list[i].y)) return;
      const old = list[at];
      if (!next.length !== !list.length) control(next.length > 0);
      list = next;
      if (!list.length) return;
      // The page has changed its size: stay on the same view, or go on to it. There may be fewer of its part now.
      const part = (s) => s?.name.replace(/ \d+$/, '');
      let i = list.findIndex((s) => s.name === old?.name);
      if (i < 0) i = list.map(part).lastIndexOf(part(old));
      if (i < 0) i = nearest(list, scrollY);
      at = i;
      if (finger?.page) finger.from = i;
      else if (way) go(i, way.speed * Math.exp(-PULL * way.t));
      else if (rests) put(list[i].y);
      else settle();
    },
    to,
    /** The swipe made before this file had arrived (see index.html). */
    by: (steps) => list.length && go(here() + steps),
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
