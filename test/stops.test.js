import assert from 'node:assert/strict';
import test from 'node:test';
import { ahead, along, nearest, spread, through } from '../src/stops.js';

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

test('the next swipe goes on from the view that is about to arrive', () => {
  const list = [0, 600, 1200, 1800].map((y) => ({ y }));
  assert.equal(nearest(list, 250), 0);
  assert.equal(nearest(list, 350), 1);
  assert.equal(ahead(list, 250, 1), 1); // on the way down
  assert.equal(ahead(list, 250, -1), 0); // on the way up
  assert.equal(ahead(list, 1200, 1), 2);
  assert.equal(ahead(list, 1200, -1), 2);
  assert.equal(ahead(list, 1900, 1), 3); // past the end
});
