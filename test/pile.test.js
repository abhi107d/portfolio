import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createPile } from '../src/pile.js';
import { seeded } from '../src/kit.js';

const CRATE = { at: [2.08, 0, 1.14], wide: 0.6, deep: 0.5, rim: 0.54, edge: { z: -0.515, y: 1.01 }, most: 4 };
const R = 0.34;
const part = () => ({ mesh: new THREE.Object3D() });

test('rejected parts fall into the crate, stay in it and never jump', () => {
  const random = seeded(3);
  let left = 0;
  const pile = createPile({ ...CRATE, onLeave: () => left++ });
  pile.fill([part(), part()], R);
  const at = new THREE.Vector3();
  let [fastest, slowest, overlap] = [0, 0, 0];
  const N = 150;
  for (let k = 0; k < N; k++) {
    const it = part();
    it.mesh.position.set(1.86 + random() * 0.06, 1.02, 0.5 + random() * 0.03);
    it.mesh.rotation.y = random() * 6;
    const body = pile.take(it, R, new THREE.Vector3(0.57, 0, 1.9 + random() * 0.5));
    const last = new Map();
    let t = 0;
    for (; t < 6 && !pile.bodies.every((b) => b.still); t += 1 / 60) {
      pile.update(1 / 60);
      for (const b of pile.bodies) {
        const p = b.item.mesh.position;
        if (last.has(b)) fastest = Math.max(fastest, last.get(b).distanceTo(p) * 60);
        last.set(b, p.clone());
        for (const s of b.skin) {
          at.copy(s).applyQuaternion(b.q).add(b.p);
          assert.ok(at.y > 0.02, `through the floor: ${at.y}`);
          if (at.y < CRATE.rim) assert.ok(Math.abs(at.x) < CRATE.wide + 0.025 && at.z < CRATE.deep + 0.025, `part ${k} sticks through a wall: ${at.toArray()}`);
        }
      }
    }
    slowest = Math.max(slowest, t);
    assert.ok(t < 6, `part ${k} does not come to rest`);
    assert.ok(body.p.y < CRATE.rim + 0.08, `part ${k} hangs over the crate`);
    for (const b of pile.bodies) for (const c of pile.bodies) {
      if (b === c) continue;
      for (const s of b.skin) {
        at.copy(s).applyQuaternion(b.q).add(b.p).sub(c.p).applyQuaternion(c.q.clone().conjugate());
        const [y, r] = [at.y + 0.058, Math.hypot(at.x, at.z)];
        const top = r < R * 0.47 ? 0.17 : 0.09;
        if (y > 0 && y < top && r < R) overlap = Math.max(overlap, Math.min(y, top - y, (y < 0.09 ? R : R * 0.47) - r));
      }
    }
  }
  assert.equal(pile.bodies.length, CRATE.most);
  assert.equal(left, N + 2 - CRATE.most);
  assert.ok(fastest < 5, `a part moves at ${fastest.toFixed(1)} m/s: that is a jump, not a fall`);
  assert.ok(overlap < 0.012, `parts cut ${overlap.toFixed(3)} into each other`);
  console.log(`# fastest ${fastest.toFixed(2)} m/s, slowest to rest ${slowest.toFixed(1)} s, deepest overlap ${(overlap * 1000).toFixed(1)} mm`);
});
