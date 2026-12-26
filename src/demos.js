// "More projects": five small working scenes. Each one runs only while it is on the screen, and shows a still
// picture until it is ready, or for good where 3D does not work.
import { clamp } from './kit.js';
import { createStudio } from './studio.js';
import { createLaser } from './laser.js';
import { createFaults } from './faults.js';
import { createUpdate } from './update.js';
import { createSensors } from './sensors.js';
import { createServo } from './servo.js';

const SCENES = {
  laser: { make: createLaser },
  faults: { make: createFaults, buttons: ['Double trigger', 'Lose a picture', 'Slow link'] },
  update: { make: createUpdate, buttons: ['Send version 2.4', 'Start again'] },
  sensors: { make: createSensors, buttons: ['Wrong material', 'Wrong height'] },
  arm: { make: createServo },
};
const GEARS = [1, 0.84, 0.7, 0.56]; // sharpness, from best to plain

/** Starts every scene on the page. `quality` as in main.js; without it there is no 3D. */
export function startDemos(quality) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => (document.body.dataset.still ?? String(calm.matches)) === 'true';
  const all = [];
  let studio = null;
  let queued = 0;
  let last = 0;
  let gear = 0;
  let soon = false; // the cards are nearly in view
  let moved = 0; // when the page moved last
  addEventListener('scroll', () => (moved = performance.now()), { passive: true });
  const wake = () => {
    if (!queued && studio) queued = requestAnimationFrame(tick);
  };

  // The cards rise into view when the page gets there.
  const enter = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) if (isIntersecting) delete target.dataset.wait;
  }, { rootMargin: '0px 0px -8% 0px' });
  const seen = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) all.find((d) => d.holder === target).seen = isIntersecting;
    wake();
  }, { threshold: 0.12 });
  const near = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    soon = true;
    prepare();
  }, { rootMargin: '120% 0px' });

  for (const el of document.querySelectorAll('[data-demo]')) {
    const plan = SCENES[el.dataset.demo];
    const holder = el.querySelector('.screen');
    const d = { el, holder, plan, w: 0, h: 0, seen: false, dirty: true, play: 0, run: null, pointer: { x: 0, y: 0, on: false, down: false, touch: false } };
    el.dataset.wait = '';
    enter.observe(el);
    if (!plan) continue;
    if (plan.buttons) {
      const row = document.createElement('div');
      row.className = 'try';
      plan.buttons.forEach((label, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = label;
        b.addEventListener('click', () => {
          d.run?.press(i);
          d.play = 9; // also runs for a while when motion is switched off
          wake();
        });
        row.append(b);
      });
      el.querySelector('.words').append(row);
    }
    all.push(d);
    seen.observe(holder);
    near.observe(holder);
    new ResizeObserver(([{ contentRect: r }]) => {
      if (!r.width || (r.width === d.w && r.height === d.h)) return;
      [d.w, d.h] = [r.width, r.height];
      if (d.run) fit();
    }).observe(holder);
  }

  const best = () => Math.min(devicePixelRatio || 1, [1, 1.75, 2][quality]) * GEARS[gear];
  /** Pixels the scene of a card is drawn with. */
  const pixels = (d) => [Math.round((d.w * best()) / 8) * 8, Math.round((d.h * best()) / 8) * 8];
  function fit() {
    const ready = all.filter((d) => d.run && d.w);
    if (!ready.length) return;
    studio.sizes(ready.map(pixels));
    const ratio = Math.min(2, devicePixelRatio || 1);
    for (const d of ready) {
      const [w, h] = [Math.round(d.w * ratio), Math.round(d.h * ratio)];
      if (d.canvas.width !== w || d.canvas.height !== h) [d.canvas.width, d.canvas.height] = [w, h];
      d.dirty = true;
    }
    wake();
  }

  function attach(d) {
    const canvas = (d.canvas = document.createElement('canvas'));
    d.c = canvas.getContext('2d');
    canvas.setAttribute('aria-hidden', 'true');
    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      Object.assign(d.pointer, { x: e.clientX - r.left, y: e.clientY - r.top, on: true, touch: e.pointerType !== 'mouse', last: e.pointerType });
      d.play = Math.max(d.play, 1.5);
      wake();
    };
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerdown', (e) => {
      move(e);
      d.pointer.down = true;
      d.run.tap?.(d.pointer, d.w, d.h);
    });
    canvas.addEventListener('pointerup', (e) => {
      d.pointer.down = false;
      if (e.pointerType !== 'mouse') d.pointer.on = false;
    });
    for (const name of ['pointerleave', 'pointercancel']) canvas.addEventListener(name, () => Object.assign(d.pointer, { on: false, down: false }));
  }

  const later = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 200));
  /** The next good moment for work that stops the page for a tenth of a second: not while it is moving. */
  const idle = async () => {
    await new Promise((done) => later(done, { timeout: 900 }));
    while (!soon && performance.now() - moved < 350) await new Promise((done) => setTimeout(done, 150));
  };
  let begun = null;
  let busy = true; // still building
  /** Build the scenes one after the other, between two frames, the one in view first. */
  function prepare() {
    return (begun ??= (async () => {
      if (quality === undefined || !all.length) throw new Error('no 3D');
      await idle();
      studio = createStudio(quality);
      let lost = false;
      studio.canvas.addEventListener('webglcontextlost', () => {
        lost = true;
        studio = null;
        give();
      });
      const rest = [...all];
      while (rest.length) {
        await idle();
        if (lost) return;
        const i = Math.max(0, rest.findIndex((d) => d.seen));
        const [d] = rest.splice(i, 1);
        const run = d.plan.make(studio);
        await idle();
        if (lost) return;
        attach(d);
        d.run = run;
        if (!d.w) [d.w, d.h] = [d.holder.clientWidth, d.holder.clientHeight];
        fit();
        // Some scenes start in the middle of their work.
        for (let t = 0; t <= (run.warm ?? 0); t += 1 / 30) run.step(1 / 30, d.pointer, d.w, d.h);
        await studio.compile(run.scene, run.camera);
        if (lost) return;
        // Motion is off: show a picture from the middle of the action.
        if (still()) for (let t = 0; t < run.ahead; t += 1 / 60) run.step(1 / 60, d.pointer, d.w, d.h);
        await idle();
        if (lost) return;
        show(d);
        d.holder.append(d.canvas);
        d.holder.classList.add('live');
        d.dirty = true;
        wake();
      }
      busy = false;
    })().catch(give));
  }
  /** 3D does not work here: the still pictures stay, without buttons. */
  function give() {
    studio = null;
    document.querySelector('#more .play')?.remove();
    for (const d of all) {
      d.canvas?.remove();
      d.run = null;
      d.holder.classList.remove('live');
      d.el.querySelector('.try')?.remove();
    }
  }

  function show(d) {
    studio.shoot(d.run.scene, d.run.camera, ...pixels(d), d.c);
    const k = d.canvas.width / d.w;
    d.c.setTransform(k, 0, 0, k, 0, 0);
    d.run.draw(d.c, d.w, d.h, d.pointer);
    d.c.setTransform(1, 0, 0, 1, 0, 0);
    d.dirty = false;
  }

  let [slow, frames, warm] = [0, 0, 20];
  /** Less sharp when the computer cannot keep up. */
  function judge(real) {
    if (busy || real > 200 || warm-- > 0) return;
    slow += real;
    if (++frames < 30) return;
    const mean = slow / frames;
    slow = frames = 0;
    if (mean < 23 || gear === GEARS.length - 1) return;
    gear = Math.min(GEARS.length - 1, gear + (mean > 38 ? 2 : 1));
    warm = 12;
    fit();
  }
  let pace = 16.7;
  function tick(now) {
    queued = 0;
    if (!studio) return;
    const real = now - last;
    last = now;
    pace = real > 100 ? 16.7 : pace + (real - pace) * 0.25;
    const dt = clamp(pace / 1000, 0, 0.05);
    let more = false;
    for (const d of all) {
      if (!d.seen || !d.w || !d.run || !d.holder.classList.contains('live')) continue;
      if (!still() || d.play > 0) {
        d.play -= dt;
        d.run.step(dt, d.pointer, d.w, d.h);
        more = true;
      } else if (!d.dirty) continue;
      show(d);
    }
    if (more) judge(real);
    if (more) wake();
  }
  document.fonts?.ready.then(() => {
    for (const d of all) d.dirty = true;
    wake();
  });
  new MutationObserver(wake).observe(document.body, { attributeFilter: ['data-still'] });
  return {
    all,
    prepare,
    get studio() {
      return studio;
    },
    get gear() {
      return gear;
    },
    /** For the automated checks: run a scene for some seconds and draw it once. */
    async run(name, seconds, pointer) {
      await prepare();
      const d = all.find((q) => q.el.dataset.demo === name);
      Object.assign(d.pointer, pointer);
      for (let t = 0; t < seconds; t += 1 / 60) d.run.step(1 / 60, d.pointer, d.w, d.h);
      show(d);
      return [d.w, d.h, studio.renderer.info.render.calls, studio.renderer.info.render.triangles];
    },
  };
}
