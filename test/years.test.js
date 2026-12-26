import assert from 'node:assert/strict';
import test from 'node:test';
import { HALF, gaugeAt, monthsSince, reading, restOf, stackOf, stepAt } from '../src/years.js';

const now = new Date(2026, 11, 26);
const stack = stackOf(now);

test('the job grows by one plate every month', () => {
  assert.equal(monthsSince(2025, 11, now), 13);
  assert.equal(stack.plates, 13);
  assert.equal(stackOf(new Date(2027, 0, 1)).plates, 14);
  assert.equal(stackOf(new Date(2020, 0, 1)).plates, 13); // a computer with a wrong clock
});

test('the gauge reads how long each step took', () => {
  const read = [0, 1, 2, 3, 4].map((k) => {
    const { step, y } = gaugeAt(k, stack);
    assert.equal(step, k);
    return `${reading(stack.steps[step], y)} ${stack.steps[step].unit}`;
  });
  assert.deepEqual(read, ['13.0 months', '1.0 month', '2.0 months', '15.0 days', '4.00 years']);
});

test('the tip never passes through a block, and never jumps', () => {
  for (const day of [now, new Date(2027, 0, 3), new Date(2028, 5, 1)]) {
    const stack = stackOf(day);
    const { engineer, freelance, intern, college } = Object.fromEntries(stack.steps.map((s) => [s.name, s]));
    const blocks = [
      [HALF.college, 0, 2], [HALF.leaf, 2, 2 + stack.leaf], [HALF.college, 2 + stack.leaf, college.to],
      [HALF.intern, intern.from, intern.to], [HALF.engineer, engineer.from, stack.top], [HALF.freelance, freelance.from, freelance.to],
    ];
    let last = gaugeAt(-1, stack);
    for (let k = -1; k <= 4; k += 0.002) {
      const at = gaugeAt(k, stack);
      for (const [half, low, high] of blocks) assert.ok(at.x > half || at.y >= high - 1e-9 || at.y + 0.08 <= low, `inside a block at ${k.toFixed(3)}: ${at.x.toFixed(3)}, ${at.y.toFixed(3)}`);
      assert.ok(Math.hypot(at.x - last.x, at.y - last.y) < 0.03, `jump at ${k.toFixed(3)}`);
      last = at;
    }
  }
});

test('the freelance month is the plate of November 2026', () => {
  const [job, beside] = stack.steps;
  assert.ok(Math.abs(beside.from - (job.from + 12 * stack.month)) < 1e-9);
  assert.equal(stack.beside, 12);
});

test('it rests on every step of the list', () => {
  assert.deepEqual([0, 0.1, 0.3, 0.5, 0.73, 0.95, 1].map(stepAt), [0, 0, 1, 2, 3, 4, 4]);
  for (const i of [0, 1, 2, 3, 4]) assert.equal(stepAt(restOf(i)), i);
});
