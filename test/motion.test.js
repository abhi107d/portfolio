import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { solve } from '../src/robot.js';
import { impellerGeometry } from '../src/scan.js';
import { POSES, points, read } from '../src/hand.js';

const [D1, A1, L1, L2, D6] = [0.72, 0.17, 1.12, 1.06, 0.36];

test('inverse kinematics puts the tool on the target, pointing down', () => {
  for (const [x, y, z] of [[1.2, 0.6, 1.1], [-1.6, 0.55, 1.2], [0, 1.05, 1.2], [1.7, 1.0, 1.4]]) {
    const p = new THREE.Vector3(x, y, z);
    const a = solve(p, 0.3);
    const fore = a.upper + a.elbow;
    const tool = fore + a.wrist;
    const r = A1 + L1 * Math.cos(a.upper) + L2 * Math.cos(fore) + D6 * Math.cos(tool);
    const h = D1 + L1 * Math.sin(a.upper) + L2 * Math.sin(fore) + D6 * Math.sin(tool);
    assert.ok(Math.abs(tool + Math.PI / 2) < 1e-9);
    assert.ok(Math.abs(r * Math.cos(a.q1) - x) < 1e-6, `x ${r * Math.cos(a.q1)} vs ${x}`);
    assert.ok(Math.abs(-r * Math.sin(a.q1) - z) < 1e-6);
    assert.ok(Math.abs(h - y) < 1e-6, `y ${h} vs ${y}`);
    assert.ok(a.elbow < 0, 'elbow up');
  }
});

test('every hand pose is recognised from its 21 points', () => {
  const p = Array.from({ length: 21 }, () => new THREE.Vector3());
  for (const [key, pose] of Object.entries(POSES)) {
    points(pose.angles, p);
    assert.equal(read(p).label, pose.label, `${key} ${JSON.stringify(read(p))}`);
  }
});

test('the scanned impeller has outward normals, so the projector lights it', () => {
  const { blades, body } = impellerGeometry();
  const p = body.attributes.position;
  const n = body.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const r = Math.hypot(p.getX(i), p.getZ(i));
    if (r < 0.2 || p.getY(i) < 0.12) continue;
    assert.ok((p.getX(i) * n.getX(i) + p.getZ(i) * n.getZ(i)) / r + n.getY(i) > 0);
  }
  const bp = blades.attributes.position;
  const bn = blades.attributes.normal;
  const sheet = 41 * 11; // vertices on one side of a blade
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const na = new THREE.Vector3();
  for (let i = 0; i < sheet; i++) {
    a.fromBufferAttribute(bp, i);
    b.fromBufferAttribute(bp, i + sheet).sub(a);
    assert.ok(na.fromBufferAttribute(bn, i).dot(b) < 0);
  }
});
