import assert from 'node:assert/strict';
import test from 'node:test';
import { HALF, gaugeAt, monthsSince, reading, restOf, stackOf, stepAt } from '../src/years.js';

const now = new Date(2026, 11, 26);
const stack = stackOf(now);

test('the job grows by one plate every month', () => {
  assert.equal(monthsSince(2025, 11, now), 13);
  assert.equal(stack.plates, 13);
  assert.equal(stackOf(new Date(2027, 0, 1)).plates, 14);
  assert.equal(stackOf(new Date(2025, 10, 3)).plates, 1);
});

test('the gauge reads how long each step took', () => {
  const read = [0, 1, 2, 3].map((k) => {
    const { step, y } = gaugeAt(k, stack);
    assert.equal(step, k);
    return `${reading(stack.steps[step], y)} ${stack.steps[step].unit}`;
  });
  assert.deepEqual(read, ['13.0 months', '2.0 months', '15.0 days', '4.00 years']);
});

test('the tip never passes through a block, and never jumps', () => {
  const blocks = [
    [HALF.college, 0, 2], [HALF.leaf, 2, 2 + stack.leaf], [HALF.college, 2 + stack.leaf, stack.steps[3].to],
    [HALF.intern, stack.steps[1].from, stack.steps[1].to], [HALF.engineer, stack.steps[0].from, stack.top],
  ];
  let last = gaugeAt(-1, stack);
  for (let k = -1; k <= 3; k += 0.002) {
    const at = gaugeAt(k, stack);
    for (const [half, low, high] of blocks) assert.ok(at.x > half || at.y >= high - 1e-9 || at.y + 0.08 <= low, `inside a block at ${k.toFixed(3)}: ${at.x.toFixed(3)}, ${at.y.toFixed(3)}`);
    assert.ok(Math.hypot(at.x - last.x, at.y - last.y) < 0.03, `jump at ${k.toFixed(3)}`);
    last = at;
  }
});

test('it rests on every step of the list', () => {
  assert.deepEqual([0, 0.1, 0.4, 0.7, 0.95, 1].map(stepAt), [0, 0, 1, 2, 3, 3]);
  for (const i of [0, 1, 2, 3]) assert.equal(stepAt(restOf(i)), i);
});
