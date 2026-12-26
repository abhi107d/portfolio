import assert from 'node:assert/strict';
import test from 'node:test';
import { along, ask, createWheel, glide, nearest, pace, spread, through } from '../src/stops.js';

const close = (got, want) => {
  assert.equal(got.length, want.length, `${got}`);
  got.forEach((v, i) => assert.ok(Math.abs(v - want[i]) < 1e-6, `${got} is not ${want}`));
};

test('a part that fits on the screen gets one view, in the middle', () => {
  close(through(1000, 1500, 660), [920]);
  close(through(1000, 1632, 660), [986]);
});

test('a taller part gets as many views as it needs, from its start to its end', () => {
  close(through(1000, 1900, 660), [986, 1254]);
  const views = through(1000, 3000, 660);
  assert.equal(views[0], 986);
  assert.equal(views.at(-1), 3000 + 14 - 660);
  for (let i = 1; i < views.length; i++) assert.ok(views[i] - views[i - 1] <= 660 * 0.75 + 1e-6);
});

test('a part that is only a little too tall gets one view, or two that are far enough apart', () => {
  close(through(1000, 1391, 390), [1000.5]); // it lacks no more than its margins
  const [a, b, ...more] = through(1000, 1440, 390);
  assert.equal(more.length, 0);
  assert.ok(b - a >= 390 * 0.3 - 1e-6, `${b - a}`);
  assert.ok(a <= 1000 - 14 && b + 390 >= 1440 + 14, 'the whole part is seen');
});

test('steps are equal and never longer than asked for', () => {
  close(spread(0, 100, 100), [0, 100]);
  close(spread(0, 101, 100), [0, 50.5, 101]);
  close(spread(10, 10, 5), [10, 10]);
});

test('under a bar every block is seen whole at one of the views', () => {
  const bar = 110;
  for (const room of [560, 620, 664, 745, 780]) {
    for (const heights of [[130, 140, 130, 190, 150, 120], [230, 90, 90, 90, 260, 80], [400, 60, 390, 60, 60, 60]]) {
      let y = 330;
      const blocks = heights.map((h) => ({ top: y, bottom: (y += h + 10) - 10 }));
      const last = y + 20 - room;
      const views = along(blocks, 0, last, room, bar);
      assert.equal(views[0], 0);
      assert.ok(Math.abs(views.at(-1) - last) < 1e-6);
      for (let i = 1; i < views.length; i++) assert.ok(views[i] > views[i - 1]);
      for (const b of blocks) assert.ok(views.some((v) => b.top >= v + bar - 1 && b.bottom <= v + room + 1), `${room}: ${b.top}-${b.bottom} in ${views}`);
    }
  }
});

test('a block that is too tall for the screen does not stop the way down', () => {
  const views = along([{ top: 200, bottom: 1700 }], 0, 1100, 600, 100);
  assert.ok(Math.abs(views.at(-1) - 1100) < 1e-6);
  assert.ok(views.length < 8);
});

test('the nearest view', () => {
  const list = [0, 600, 1200, 1800].map((y) => ({ y }));
  assert.equal(nearest(list, -50), 0);
  assert.equal(nearest(list, 250), 0);
  assert.equal(nearest(list, 350), 1);
  assert.equal(nearest(list, 9999), 3);
});

test('a swipe asks for one view, never for more, however fast or long it is', () => {
  assert.equal(ask(40, 0.6, 664), 1); // a short flick
  assert.equal(ask(500, 9, 664), 1); // a very hard one
  assert.equal(ask(-500, -9, 664), -1);
  assert.equal(ask(1300, 0, 664), 1); // pushed across the whole screen, slowly
  assert.equal(ask(80, 0, 664), 1);
  assert.equal(ask(20, 0.1, 664), 0); // hardly moved
  assert.equal(ask(300, -0.8, 664), 0); // pushed back before it was lifted
});

test('the speed of a finger is taken from the end of its way', () => {
  assert.equal(pace([[0, 500], [50, 400]]), 2);
  assert.equal(pace([[0, 500], [300, 480], [350, 480], [400, 480]]), 0); // it had stopped
  assert.ok(pace([[0, 300], [30, 330], [60, 390]]) < -1); // down
  assert.equal(pace([[5, 500]]), 0);
});

test('the page glides to the view without passing it, however fast it was thrown', () => {
  for (const speed of [-6, -1, 0, 0.4, 2, 5, 40]) {
    let last = 100;
    for (let t = 0; t <= 1200; t += 8) {
      const y = glide(100, 800, speed, t);
      assert.ok(y >= last - 1e-9 && y <= 800, `${speed} px/ms: ${y} after ${last}`);
      last = y;
    }
    assert.ok(800 - last < 0.5, `${speed} px/ms: ${800 - last} px left`);
    // ... and back again
    assert.ok(Math.abs(glide(800, 100, -speed, 300) - (900 - glide(100, 800, speed, 300))) < 1e-9);
  }
  assert.ok(glide(100, 800, 5, 100) > glide(100, 800, 0, 100)); // a fast throw starts faster
});

/** What the page is told by a touchpad: a swipe of `ms`, then the slow end the computer adds. Steps every 16 ms. */
function swipe(start, { top = 90, way = 1, ms = 120, tail = 0.955, jitter = 0, until = 1 } = {}) {
  const steps = [];
  let seed = 7;
  const noise = () => 1 + jitter * (((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1);
  let t = start;
  for (; t < start + ms; t += 16) steps.push([t, way * top * Math.min(1, (t - start + 16) / 64) * noise()]);
  for (let d = top; d > until; d *= tail, t += 16) steps.push([t, way * d * noise()]);
  return steps;
}
const count = (steps) => {
  const wheel = createWheel();
  return steps.map(([t, d]) => wheel(d, t)).filter(Boolean);
};

test('one swipe on a touchpad is one step, however hard and however long it runs out', () => {
  for (const top of [20, 90, 400, 1500]) {
    for (const tail of [0.9, 0.955, 0.98]) {
      for (const jitter of [0, 0.25]) assert.deepEqual(count(swipe(0, { top, tail, jitter })), [1], `${top} ${tail} ${jitter}`);
    }
  }
  assert.deepEqual(count(swipe(0, { way: -1 })), [-1]);
});

test('two swipes are two steps, also when the second one comes while the first is running out', () => {
  assert.deepEqual(count([...swipe(0), ...swipe(3000)]), [1, 1]);
  const first = swipe(0).filter(([t]) => t < 700);
  assert.deepEqual(count([...first, ...swipe(716)]), [1, 1]);
  assert.deepEqual(count([...first, ...swipe(716, { way: -1 })]), [1, -1]);
});

test('a page that was busy for a moment does not take the rest of a swipe for a new one', () => {
  for (const [from, to] of [[60, 700], [300, 1100], [900, 1400]]) {
    // The steps of that time arrive as one, and the clock of the page has moved on by only 50 ms.
    const steps = swipe(0, { top: 160 });
    const late = steps.filter(([t]) => t >= from && t < to);
    const sum = late.reduce((s, [, d]) => s + d, 0);
    const wheel = createWheel();
    const got = [];
    let before = 0;
    for (const [t, d] of [...steps.filter(([t]) => t < from), [to, sum], ...steps.filter(([t]) => t > to)]) {
      got.push(wheel(d, t < to ? t : t - (to - from) + 50, t - before));
      before = t;
    }
    assert.deepEqual(got.filter(Boolean), [1], `${from} to ${to} ms`);
  }
});

test('every turn of a mouse wheel is one step, and spinning it does not run away', () => {
  assert.deepEqual(count([[0, 100]]), [1]);
  assert.deepEqual(count([[0, 100], [400, 100], [800, 100], [1200, -100]]), [1, 1, 1, -1]);
  assert.deepEqual(count(Array.from({ length: 12 }, (_, i) => [i * 30, 100])), [1]); // twelve notches in one go
});

test('fingers that only tremble on the touchpad do nothing', () => {
  assert.deepEqual(count([[0, 1], [16, 2], [32, -1], [48, 1]]), []);
});
