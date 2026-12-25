// SIGN-BRIDGE: the 21 hand points a landmark detector gives, posed with forward
// kinematics. The label is read back from the points, not from the pose name.
import * as THREE from 'three';
import { TAU, COLORS, mats, mesh, box, cyl, merge, part, rbox, canvasTexture, smooth, lerp } from './kit.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
// Knuckle positions and bone lengths of an average hand, wrist at the origin.
const FINGERS = [
  { base: V(-0.3, 0.2, 0.08), bones: [0.42, 0.33, 0.27] }, // thumb
  { base: V(-0.28, 0.94, 0), bones: [0.42, 0.26, 0.2] },
  { base: V(-0.06, 0.99, 0.01), bones: [0.47, 0.3, 0.21] },
  { base: V(0.15, 0.94, 0), bones: [0.43, 0.28, 0.2] },
  { base: V(0.34, 0.83, -0.03), bones: [0.33, 0.2, 0.18] },
];
// Per finger: [spread, bend at each joint] in radians. Thumb: [outward, across, bends].
const OPEN = [[0.85, 0, 0.08, 0.05], [-0.16, 0.05, 0.08, 0.05], [-0.02, 0.03, 0.06, 0.04], [0.12, 0.05, 0.08, 0.05], [0.3, 0.08, 0.1, 0.06]];
const CURL = [0, 1.45, 1.75, 1.1];
const curl = (spread) => [spread, ...CURL.slice(1)];
const TUCK = [0.35, 1.15, 0.75, 0.75];
export const POSES = {
  palm: { label: 'Open palm', angles: OPEN },
  fist: { label: 'Fist', angles: [TUCK, curl(-0.06), curl(0), curl(0.05), curl(0.12)] },
  point: { label: 'Pointing', angles: [TUCK, OPEN[1], curl(0), curl(0.05), curl(0.12)] },
  victory: { label: 'Victory', angles: [TUCK, [-0.24, 0.03, 0.05, 0.03], [0.14, 0.03, 0.05, 0.03], curl(0.05), curl(0.12)] },
  thumb: { label: 'Thumbs up', angles: [[0.5, -0.1, 0.02, 0.02], curl(-0.06), curl(0), curl(0.05), curl(0.12)] },
  love: { label: 'I love you', angles: [[1.05, 0, 0.05, 0.03], [-0.2, 0.05, 0.06, 0.04], curl(0), curl(0.05), [0.34, 0.06, 0.08, 0.05]] },
};

export function points(angles, out) {
  out[0].set(0, 0, 0);
  FINGERS.forEach((f, i) => {
    const a = angles[i];
    const p = f.base.clone();
    const q = new THREE.Quaternion();
    if (i === 0) q.setFromEuler(new THREE.Euler(a[1] * 0.35, a[1] * 1.1, a[0], 'ZYX'));
    else q.setFromAxisAngle(V(0, 0, 1), -a[0]);
    out[1 + i * 4].copy(p);
    for (let j = 0; j < 3; j++) {
      const bend = i === 0 ? (j ? a[j + 1] : 0) : a[j + 1];
      q.multiply(new THREE.Quaternion().setFromAxisAngle(i === 0 ? V(0, 0, 1) : V(1, 0, 0), i === 0 ? -bend : bend));
      p.add(V(0, f.bones[j], 0).applyQuaternion(q));
      out[2 + i * 4 + j].copy(p);
    }
  });
}

/** Which fingers are straight, and what that means. Works on any 21 points. */
export function read(p) {
  const up = [1, 2, 3, 4].map((i) => {
    const k = 1 + i * 4;
    return p[k + 3].distanceTo(p[0]) > p[k + 1].distanceTo(p[0]) * 1.08;
  });
  // The thumb counts as open when its tip is far from the ring-finger knuckle.
  const palm = p[5].distanceTo(p[17]);
  const thumb = p[4].distanceTo(p[13]) > palm * 1.35;
  const key = [thumb, ...up].map(Number).join('');
  const label = { '11111': 'Open palm', '01111': 'Four', '00000': 'Fist', '01000': 'Pointing', '11000': 'Pointing', '01100': 'Victory', '10000': 'Thumbs up', '11001': 'I love you' }[key] ?? 'Unknown';
  return { fingers: [thumb, ...up], label };
}

const BONES = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [18, 19], [19, 20], [0, 17]];
const TIPS = [0xf0641e, 0x2c55ff, 0x17a566, 0xf3b61f, 0xe2459a];

export function createHand() {
  const group = new THREE.Group();

  // Desk, camera on a stand, backdrop ------------------------------------------
  group.add(box(3.4, 0.1, 1.7, mats.paint, 0, 0.95, 0.1, 0.03));
  for (const x of [-1.5, 1.5]) for (const z of [-0.6, 0.8]) group.add(box(0.09, 0.9, 0.09, mats.alu, x, 0.45, z, 0.01));
  group.add(box(2.9, 2.5, 0.09, mats.dark, 0, 2.32, -0.72, 0.05));
  const grid = canvasTexture(560, 480, (c, w, h) => {
    c.fillStyle = '#10141b';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#1e2734';
    c.lineWidth = 2;
    for (let i = 0; i <= w; i += 40) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); }
    for (let i = 0; i <= h; i += 40) { c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); }
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.76, 2.36), new THREE.MeshBasicMaterial({ map: grid, toneMapped: false }));
  screen.position.set(0, 2.32, -0.672);
  group.add(screen);
  const webcam = new THREE.Group();
  webcam.add(mesh(merge([part(rbox(0.36, 0.13, 0.13, 0.05), 0x23282e, 0, 0, 0), part(rbox(0.05, 0.42, 0.05, 0.02), 0x23282e, 0, -0.26, 0), part(rbox(0.3, 0.03, 0.24, 0.01), 0x23282e, 0, -0.47, 0)]), mats.tinted));
  webcam.position.set(1.32, 1.49, 0.55);
  webcam.rotation.y = -0.75 + Math.PI;
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), new THREE.MeshBasicMaterial({ color: 0x2bdc88, toneMapped: false }));
  dot.position.set(0.12, 0.02, 0.066);
  webcam.add(dot);
  group.add(webcam);

  // Hand ----------------------------------------------------------------------------
  const hand = new THREE.Group();
  hand.position.set(0, 1.33, 0.05);
  hand.scale.setScalar(1.06);
  group.add(hand);
  const pts = Array.from({ length: 21 }, () => new THREE.Vector3());
  const bone = new THREE.MeshStandardMaterial({ color: 0xe9edf0, roughness: 0.4, metalness: 0.1, emissive: 0x3a4350 });
  const rods = BONES.map(() => {
    const m = mesh(new THREE.CylinderGeometry(0.021, 0.021, 1, 12), bone);
    hand.add(m);
    return m;
  });
  // The palm: one clear sheet between the wrist and the four knuckles.
  const PALM = [0, 5, 9, 13, 17];
  const palm = new THREE.BufferGeometry();
  palm.setAttribute('position', new THREE.BufferAttribute(new Float32Array(15), 3));
  palm.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 4]);
  const sheet = new THREE.Mesh(palm, new THREE.MeshBasicMaterial({ color: 0x5f80ff, transparent: true, opacity: 0.26, side: THREE.DoubleSide, depthWrite: false }));
  sheet.frustumCulled = false;
  hand.add(sheet);
  const balls = pts.map((_, i) => {
    const f = i === 0 ? -1 : Math.floor((i - 1) / 4);
    const color = f < 0 ? 0xffffff : TIPS[f];
    const m = mesh(new THREE.SphereGeometry(i === 0 ? 0.062 : 0.047, 24, 16), new THREE.MeshStandardMaterial({ color, roughness: 0.35, emissive: color, emissiveIntensity: 0.35 }));
    hand.add(m);
    return m;
  });
  // Landmark numbers would be noise at this size; the colours separate the fingers.

  let current = POSES.palm.angles.map((a) => [...a]);
  let start = current;
  let goal = POSES.palm.angles;
  let t = 1;
  let time = 0;
  let label = '';
  let hold = 0;
  let name = 'palm';
  let auto = true;
  const listeners = [];
  const up = V(0, 1, 0);

  function go(key) {
    name = key;
    start = current.map((a) => [...a]);
    goal = POSES[key].angles;
    t = 0;
  }

  const dir = new THREE.Vector3();
  function between(m, a, b, r) {
    dir.subVectors(b, a);
    const l = dir.length() || 1e-4;
    m.position.addVectors(a, b).multiplyScalar(0.5);
    m.scale.set(r, l, r);
    m.quaternion.setFromUnitVectors(up, dir.divideScalar(l));
  }

  function update(dt) {
    time += dt;
    if (t < 1) {
      t = Math.min(1, t + dt / 0.7);
      const k = smooth(t);
      current = goal.map((g, i) => g.map((v, j) => lerp(start[i][j], v, k)));
    } else if (auto) {
      hold += dt;
      if (hold > 2.6) {
        hold = 0;
        const keys = Object.keys(POSES);
        go(keys[(keys.indexOf(name) + 1) % keys.length]);
      }
    }
    points(current, pts);
    // A real hand never holds perfectly still.
    pts.forEach((p, i) => {
      p.x += Math.sin(time * 1.7 + i * 1.3) * 0.0035;
      p.z += Math.cos(time * 1.3 + i * 0.7) * 0.0035;
    });
    balls.forEach((b, i) => b.position.copy(pts[i]));
    BONES.forEach(([a, b], i) => between(rods[i], pts[a], pts[b], 1));
    PALM.forEach((k, i) => palm.attributes.position.setXYZ(i, pts[k].x, pts[k].y, pts[k].z));
    palm.attributes.position.needsUpdate = true;
    hand.rotation.y = Math.sin(time * 0.5) * 0.3 - 0.08;
    const now = read(pts);
    if (now.label !== label) {
      label = now.label;
      listeners.forEach((fn) => fn(now, pts));
    }
  }

  return {
    group,
    update,
    points: pts,
    show(key) {
      auto = false;
      go(key);
    },
    onRead: (fn) => listeners.push(fn),
    get pose() {
      return name;
    },
  };
}
