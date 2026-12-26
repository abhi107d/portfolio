import assert from 'node:assert/strict';
import test from 'node:test';
import { aim, armTo } from '../src/arm.js';

const arm = { root: [100, 300], L: 200, drop: 75 };
const far = ([a, b], [c, d]) => Math.hypot(a - c, b - d);
function* targets(step = 20) {
  for (let x = -300; x <= 800; x += step) for (let y = -300; y <= 370; y += step) yield [x, y];
}

test('the gripper always hangs straight below the end of the forearm', () => {
  for (const [x, y] of targets()) {
    const p = armTo(x, y, arm);
    const end = [p.joint[0] + Math.cos(p.elbow) * arm.L, p.joint[1] + Math.sin(p.elbow) * arm.L];
    assert.ok(Math.abs(far(p.joint, arm.root) - arm.L) < 1e-6);
    assert.ok(far(end, p.wrist) < 1e-6, `the forearm ends beside the wrist for ${x}, ${y}`);
    assert.ok(far([p.x, p.y], [p.wrist[0], p.wrist[1] + arm.drop]) < 1e-6);
  }
});

test('the elbow stays on top, and the forearm clear of the fingers', () => {
  for (const [x, y] of targets()) {
    const p = armTo(x, y, arm);
    assert.ok(p.joint[1] < arm.root[1] && p.joint[1] < p.wrist[1] + arm.L * 0.21, `${x}, ${y}`);
    assert.ok(p.elbow >= -0.2 - 1e-9, `${x}, ${y}: ${p.elbow}`);
    assert.ok(p.joint[0] > arm.root[0] - arm.L * 0.2, `leans back for ${x}, ${y}`);
  }
});

test('it goes exactly where it is told within its reach, and never jumps', () => {
  for (const [x, y] of [[310, 340], [440, 340], [310, 210], [440, 210]]) assert.ok(far([armTo(x, y, arm).x, armTo(x, y, arm).y], [x, y]) < 1e-6);
  for (const [x, y] of targets(10)) {
    const p = armTo(x, y, arm);
    for (const q of [armTo(x + 1, y, arm), armTo(x, y + 1, arm)]) assert.ok(far(p.wrist, q.wrist) < 6 && far(p.joint, q.joint) < 12, `${x}, ${y}`);
  }
});

test('an open finger never runs into the cube, wherever the hand goes', () => {
  const side = 40;
  const cube = { x: 400, y: 370, held: false };
  const tip = { x: 250, y: 150 };
  let taken = 0;
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let n = 0; n < 400; n++) {
    // Every third time it is sent to the cube, else anywhere, most often to the table.
    const hand = n % 3 ? { x: 220 + random() * 280, y: random() < 0.6 ? 352 : 100 + random() * 250 } : { x: cube.x + (random() - 0.5) * side * 2, y: 352 };
    for (let i = 0; i < 90; i++) {
      const next = aim(hand, tip, cube, side);
      tip.x += (next.x - tip.x) * 0.11;
      tip.y += (Math.min(next.y, 352) - tip.y) * 0.11;
      const low = tip.y + 0.3 * side > cube.y - side + 0.5; // the ends of the fingers are below the top of the cube
      for (const d of [-1, 1]) {
        const [a, b] = [tip.x + d * 0.98 * side, tip.x + d * 1.19 * side].sort((p, q) => p - q);
        assert.ok(!low || b < cube.x - side / 2 || a > cube.x + side / 2, `through the cube at ${tip.x.toFixed(1)}, ${tip.y.toFixed(1)}`);
      }
    }
    if (n % 3 === 0) taken += Math.abs(tip.x - cube.x) < 1 && tip.y > 350;
  }
  assert.equal(taken, 134); // it still gets down to the cube every time
});
