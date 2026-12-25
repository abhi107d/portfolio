import test from 'node:test';
import assert from 'node:assert/strict';
import { measurePart, judge, difference } from '../src/vision.js';
import { crc16, readResponse } from '../src/modbus.js';

const SPEC = { diameter: 48, tolerance: 0.8, holes: 7, maxDip: 0.07 };
const W = 256;
const MM = 64 / W;

// Draw a flange silhouette the way the backlight camera sees it.
function flange({ diameter = 48, bolts = 6, chip = false, turn = 0.2 } = {}) {
  const px = new Uint8Array(W * W * 4).fill(255);
  const R = diameter / 2 / MM;
  const c = W / 2;
  for (let y = 0; y < W; y++) {
    for (let x = 0; x < W; x++) {
      const dx = x - c;
      const dy = y - c;
      const d = Math.hypot(dx, dy);
      if (d > R || d < R * 0.32) continue;
      let hole = false;
      for (let i = 0; i < bolts; i++) {
        const a = turn + (i * Math.PI) / 3;
        if (Math.hypot(dx - Math.cos(a) * R * 0.7, dy - Math.sin(a) * R * 0.7) < R * 0.13) hole = true;
      }
      if (hole) continue;
      if (chip && Math.hypot(dx - R, dy) < R * 0.3) continue;
      px.fill(0, (y * W + x) * 4, (y * W + x) * 4 + 3);
    }
  }
  return px;
}

test('a good flange passes and is measured to 0.3 mm', () => {
  const m = measurePart(flange(), W, W, MM);
  assert.ok(Math.abs(m.diameter - 48) < 0.3, `measured ${m.diameter}`);
  assert.equal(m.holes, 7);
  assert.equal(judge(m, SPEC).ok, true);
});

test('a missing hole is rejected', () => {
  const v = judge(measurePart(flange({ bolts: 5 }), W, W, MM), SPEC);
  assert.equal(v.ok, false);
  assert.match(v.reason, /6 holes/);
});

test('an undersized flange is rejected', () => {
  const v = judge(measurePart(flange({ diameter: 45.5 }), W, W, MM), SPEC);
  assert.equal(v.ok, false);
  assert.match(v.reason, /under size/);
});

test('a chipped edge is rejected', () => {
  const v = judge(measurePart(flange({ chip: true }), W, W, MM), SPEC);
  assert.equal(v.ok, false);
  assert.match(v.reason, /Chipped/);
});

test('an empty image is not a pass', () => {
  assert.equal(judge(measurePart(new Uint8Array(W * W * 4).fill(255), W, W, MM), SPEC).ok, false);
});

test('golden-image comparison finds only the changed area', () => {
  const a = new Uint8Array(64 * 64 * 4).fill(90);
  const b = a.slice();
  assert.equal(difference(a, b, 64, 64).length, 0);
  for (let y = 20; y < 30; y++) for (let x = 40; x < 52; x++) b.fill(220, (y * 64 + x) * 4, (y * 64 + x) * 4 + 3);
  const [hit, ...rest] = difference(a, b, 64, 64);
  assert.equal(rest.length, 0);
  assert.deepEqual([hit.x0, hit.x1, hit.y0, hit.y1], [40, 51, 20, 29]);
});

test('Modbus CRC matches the published check value', () => {
  assert.equal(crc16([...'123456789'].map((c) => c.charCodeAt(0))), 0x4b37);
  const f = readResponse(1, [-1, 258]);
  assert.deepEqual(f.slice(0, 7), [1, 3, 4, 0xff, 0xff, 1, 2]);
  assert.equal(crc16(f), 0, 'a frame with its CRC appended has remainder 0');
});
