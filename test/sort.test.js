import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createStream, GRAIN_AREA, KINDS, PIXELS, scanRow } from '../src/sort.js';
import { createStripReader, judgeGrain } from '../src/vision.js';

/** Let one grain fall through the camera line and return what the reader finds. */
function pass(kind, tilt = 0.2) {
  const found = [];
  const push = createStripReader({ width: PIXELS, back: [24, 58, 128], onObject: (o) => found.push(o) });
  const row = new Uint8Array(PIXELS * 3);
  for (let i = 0; i < 40; i++) {
    scanRow([{ kind, tilt, shade: 1, z: 0.1, y: 1.72 - i * (2.45 / 240) }], row);
    push(row);
  }
  return found;
}

test('each kind of grain is recognised from its own pixels', () => {
  const want = { good: 'Whole grain', dark: 'Discoloured', broken: 'Broken', stone: 'Stone' };
  for (const kind of Object.keys(KINDS)) {
    for (const tilt of [-0.45, 0, 0.3]) {
      const found = pass(kind, tilt);
      assert.equal(found.length, 1, kind);
      assert.equal(judgeGrain(found[0], GRAIN_AREA).reason, want[kind], `${kind} at ${tilt}`);
    }
  }
});

test('nearly all bad grains are blown out, with few good ones', () => {
  const s = createStream({ seed: 21 });
  s.drop('dark', 20);
  s.drop('stone', 20);
  let bad = 0;
  let good = 0;
  for (let i = 0; i < 240 * 20; i++) {
    s.step();
    s.collect((g) => (g.kind === 'good' ? good++ : bad++));
  }
  const { missed, lost, removed } = s.count;
  assert.ok(bad > 60, `bad ${bad}`);
  assert.ok(missed / bad < 0.12, `missed ${missed} of ${bad}`);
  assert.ok(lost / good < 0.03, `lost ${lost} of ${good}`);
  assert.ok(removed > 50);
});
