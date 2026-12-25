// Parts that machines share: profiles, feet, brackets, cameras, motors, switches, lamps, crates.
import * as THREE from 'three';
import { Model, S, TAU, canvasTexture, mats, mesh, plate, rbox, rod, roundShape, seeded, slotBar, surf, tone, turned } from './kit.js';

const TURN = { x: [0, 0, Math.PI / 2], y: [0, 0, 0], z: [Math.PI / 2, 0, 0] };
const spun = (n, fn) => Array.from({ length: n }, (_, i) => fn((i / n) * TAU, i));

/** Slotted aluminium profile with plastic end caps. */
export function bar(m, size, length, x, y, z, axis = 'y', surface = S.alu) {
  m.put(slotBar(size, length), surface, x, y, z, ...TURN[axis]);
  for (const s of [-1, 1]) {
    const d = (s * (length + 0.008)) / 2;
    const c = size * 0.98;
    if (axis === 'x') m.box(S.black, 0.008, c, c, x + d, y, z, 0.003);
    else if (axis === 'z') m.box(S.black, c, c, 0.008, x, y, z + d, 0.003);
    else m.box(S.black, c, 0.008, c, x, y + d, z, 0.003);
  }
  return m;
}

/** Levelling foot under a leg whose lower end is at height h. */
export function foot(m, x, z, h = 0.09) {
  m.put(turned([[0.07, 0], [0.075, 0.01], [0.07, 0.026], [0.03, 0.04], [0.018, 0.046], [0, 0.046]], 24), S.charcoal, x, 0, z);
  m.rod(S.steel, 0.013, h, x, h / 2 + 0.03, z, 'y', 12);
  m.put(turned([[0.027, 0], [0.027, 0.018], [0, 0.018]], 6), S.steel, x, h - 0.022, z);
  return m;
}

/** Cast angle bracket. Its corner is at the origin, its legs run along x and y. */
export const gusset = (() => {
  const m = new Model();
  const l = 0.085;
  m.box(S.alu, l, 0.012, 0.07, l / 2, 0.006, 0, 0.003).box(S.alu, 0.012, l, 0.07, 0.006, l / 2, 0, 0.003);
  const web = new THREE.Shape([[0, 0], [l * 0.92, 0], [l * 0.92, 0.012], [0.012, l * 0.92], [0, l * 0.92]].map(([x, y]) => new THREE.Vector2(x, y)));
  for (const z of [-0.031, 0.031]) m.put(plate(web, 0.008, 0.002, 1), S.alu, 0, 0, z);
  m.screw(l * 0.6, 0.012, 0, 'y', 0.015).screw(0.012, l * 0.6, 0, 'x', 0.015);
  return m;
})();

/** Area camera with a fixed lens. It looks down; the front of the lens is at the origin. */
export function visionCamera({ accent = 0x2c55ff, cable = true } = {}) {
  const m = new Model();
  const black = surf(0x15171b, 0.35, 0.36, 0.2);
  m.put(turned([[0.074, 0.02], [0.086, 0], [0.1, 0], [0.106, 0.006], [0.106, 0.055], [0.1, 0.06], [0.1, 0.07], [0.112, 0.074], [0.112, 0.142], [0.106, 0.148], [0.1, 0.148], [0.1, 0.162]], 48), black);
  m.put(turned([[0.101, 0.162], [0.104, 0.164], [0.104, 0.176], [0.101, 0.178]], 48), surf(accent, 0.1, 0.35));
  m.put(turned([[0.1, 0.178], [0.109, 0.182], [0.109, 0.232], [0.1, 0.238], [0.082, 0.25], [0.074, 0.25], [0.074, 0.262]], 48), black);
  // Knurled rings to turn focus and aperture.
  for (const [r, y, h] of [[0.112, 0.108, 0.058], [0.109, 0.207, 0.04]]) spun(44, (a) => m.put(new THREE.BoxGeometry(0.005, h, 0.008), black, Math.cos(a) * r, y, Math.sin(a) * r, 0, -a, 0));
  m.rod(S.steel, 0.006, 0.02, 0.112, 0.082, 0, 'x', 8);
  m.put(turned([[0.074, 0.262], [0.09, 0.264], [0.09, 0.284]], 40), S.chrome);
  // Housing with cooling fins.
  const body = surf(0x3a4047, 0.55, 0.42, 0.45);
  m.box(body, 0.27, 0.03, 0.27, 0, 0.299, 0, 0.012);
  m.box(tone(body, 0x24282d), 0.232, 0.27, 0.232, 0, 0.44, 0);
  for (let i = 0; i < 7; i++) m.box(body, 0.262, 0.018, 0.262, 0, 0.334 + i * 0.033, 0, 0.005);
  m.box(body, 0.27, 0.05, 0.27, 0, 0.575, 0, 0.012);
  for (const x of [-0.108, 0.108]) for (const z of [-0.108, 0.108]) m.screw(x, 0.284, z, '-y', 0.013);
  m.box(surf(0xe9ebeb, 0, 0.5), 0.13, 0.075, 0.003, -0.02, 0.578, 0.1345, 0.001).box(surf(accent, 0, 0.5), 0.03, 0.03, 0.004, 0.09, 0.578, 0.1345, 0.001);
  m.pane(new THREE.SphereGeometry(0.12, 32, 8, 0, TAU, 0, 0.66), 0, -0.079, 0).pane(new THREE.CircleGeometry(0.075, 40), 0, 0.017, 0, Math.PI / 2);
  // Plugs on the back.
  m.put(turned([[0.03, 0], [0.03, 0.03], [0.024, 0.034], [0.024, 0.075], [0.012, 0.085], [0, 0.085]], 20), S.steel, -0.06, 0.6, -0.04);
  m.box(S.black, 0.062, 0.07, 0.05, 0.055, 0.635, -0.04, 0.006);
  m.glow(rod(0.007, 0.006, 10), 0x2bff9a, 2.4, 0.03, 0.602, 0.07);
  if (cable) {
    m.hose(S.black, [[-0.06, 0.67, -0.04], [-0.06, 0.76, -0.05], [-0.05, 0.8, -0.16], [-0.04, 0.72, -0.27], [-0.03, 0.62, -0.34]], 0.013);
    m.hose(tone(S.black, 0x2d5fa8), [[0.055, 0.66, -0.04], [0.055, 0.74, -0.05], [0.045, 0.77, -0.15], [0.035, 0.7, -0.25], [0.03, 0.6, -0.33]], 0.012);
  }
  return m;
}

/** Gear motor lying along x with its drive end at the origin. */
export function gearMotor(color = 0x3d5f93) {
  const m = new Model();
  const paint = surf(color, 0.05, 0.4, 0.75);
  m.box(paint, 0.24, 0.27, 0.23, 0.12, 0, 0, 0.03).box(paint, 0.05, 0.3, 0.26, 0.035, 0, 0, 0.02);
  for (const y of [-0.12, 0.12]) for (const z of [-0.1, 0.1]) m.screw(0.01, y, z, '-x', 0.017, S.steel);
  m.rod(S.steel, 0.035, 0.12, -0.05, 0, 0, 'x', 24);
  m.put(turned([[0.13, 0], [0.13, 0.03], [0.108, 0.036], [0.108, 0.33], [0.128, 0.336], [0.128, 0.4], [0.116, 0.42], [0.05, 0.424], [0.045, 0.418], [0, 0.418]], 36), paint, 0.24, 0, 0, 0, 0, -Math.PI / 2);
  spun(24, (a) => m.put(new THREE.BoxGeometry(0.29, 0.024, 0.008), paint, 0.42, Math.cos(a) * 0.117, Math.sin(a) * 0.117, a, 0, 0));
  m.box(paint, 0.15, 0.08, 0.13, 0.4, 0.15, 0, 0.012).box(tone(paint, 0x2f4a74), 0.156, 0.014, 0.136, 0.4, 0.194, 0, 0.004);
  for (const x of [0.345, 0.455]) for (const z of [-0.05, 0.05]) m.screw(x, 0.2, z, 'y', 0.009);
  m.rod(S.black, 0.02, 0.04, 0.33, 0.15, 0.075, 'z', 12).box(S.alu, 0.09, 0.055, 0.003, 0.43, 0.02, 0.129, 0.001);
  return m;
}

/** Wall box with an emergency stop, two lit buttons and a key switch. Its back is at z = 0. */
export function controlBox(w = 0.5, h = 0.38) {
  const m = new Model();
  const shell = surf(0xd6d9d7, 0, 0.42, 0.45);
  m.box(shell, w, h, 0.17, 0, 0, 0.085, 0.014).box(shell, w - 0.03, h - 0.03, 0.018, 0, 0, 0.176, 0.006);
  for (const y of [-h * 0.3, h * 0.3]) m.rod(S.steel, 0.01, 0.06, -w / 2 - 0.004, y, 0.176, 'y', 10);
  const front = 0.185;
  // Emergency stop
  m.put(rod(0.062, 0.006, 32), S.yellow, -w * 0.27, 0.02, front + 0.003, Math.PI / 2);
  m.put(turned([[0.03, 0], [0.03, 0.022], [0.043, 0.03], [0.046, 0.042], [0.04, 0.054], [0.02, 0.06], [0, 0.061]], 32), S.red, -w * 0.27, 0.02, front, Math.PI / 2);
  // Start and stop
  [[0, 0x24ff8c, 1.6], [0.105, 0xfff1d8, 0.35]].forEach(([dx, color, power]) => {
    m.put(turned([[0.032, 0], [0.032, 0.01], [0.026, 0.014], [0.022, 0.012]], 28), S.chrome, dx, 0.05, front, Math.PI / 2);
    m.glow(turned([[0.022, 0], [0.022, 0.012], [0.019, 0.015], [0, 0.0155]], 24), color, power, dx, 0.05, front, Math.PI / 2);
    m.box(surf(0xf2f3f2, 0, 0.6), 0.06, 0.016, 0.002, dx, 0.105, front + 0.001, 0.0005);
  });
  m.put(turned([[0.028, 0], [0.028, 0.012], [0.02, 0.014], [0.02, 0.03], [0, 0.03]], 28), S.black, 0.052, -0.055, front, Math.PI / 2);
  m.box(S.steel, 0.008, 0.03, 0.02, 0.052, -0.055, front + 0.036, 0.002);
  m.box(tone(S.white, 0x31507f), w * 0.8, 0.028, 0.002, 0, h * 0.36, front + 0.001, 0.0005);
  for (const x of [-0.12, -0.02, 0.09]) {
    m.put(turned([[0.02, 0], [0.024, 0.006], [0.024, 0.026], [0.016, 0.034], [0.016, 0.05]], 12), S.black, x, -h / 2 + 0.002, 0.09, Math.PI);
  }
  return m;
}

/** Optical sensor on an angle plate. It looks along -z from the origin. */
export function photoEye() {
  const m = new Model();
  m.box(S.black, 0.05, 0.1, 0.07, 0, 0, 0.035, 0.008).box(S.yellow, 0.052, 0.022, 0.072, 0, 0.042, 0.035, 0.006);
  m.pane(rod(0.017, 0.004, 20), 0, 0.006, -0.001, Math.PI / 2).pane(rod(0.017, 0.004, 20), 0, -0.032, -0.001, Math.PI / 2);
  m.glow(rod(0.005, 0.004, 8), 0xff7a1f, 3, 0.012, 0.054, 0.05).box(S.steel, 0.012, 0.18, 0.06, 0.034, -0.07, 0.045, 0.003);
  m.screw(0.04, -0.02, 0.045, 'x', 0.01).hose(S.black, [[0, -0.05, 0.05], [0, -0.12, 0.06], [0.02, -0.2, 0.05]], 0.008);
  return m;
}

/** Air cylinder pointing along +z; the end of its barrel is at the origin. */
export function airCylinder(length, size = 0.15) {
  const m = new Model();
  const s = roundShape(size, size, size * 0.2);
  m.put(plate(roundShape(size * 0.93, size * 0.93, size * 0.16), length - 0.12, 0.002, 4), S.alu, 0, 0, -length / 2);
  for (const z of [-0.04, -length + 0.04]) m.put(plate(s, 0.08, 0.005, 4), S.charcoal, 0, 0, z);
  for (const x of [-1, 1]) for (const y of [-1, 1]) m.screw(x * size * 0.35, y * size * 0.35, 0, 'z', 0.012, S.steel);
  m.put(turned([[0.045, 0], [0.045, 0.02], [0.034, 0.026], [0.026, 0.026]], 28), S.black, 0, 0, 0, Math.PI / 2);
  for (const z of [-0.04, -length + 0.04]) m.put(turned([[0.02, 0], [0.02, 0.018], [0.015, 0.018], [0.015, 0.04], [0.019, 0.04], [0.019, 0.055], [0, 0.055]], 14), S.steel, 0, size / 2, z);
  return m;
}

/** Signal lamp on a pole: colours from the bottom up. */
export function stackLight(colors, pole = 0.34) {
  const g = new THREE.Group();
  const m = new Model();
  m.put(turned([[0.05, 0], [0.05, 0.014], [0.026, 0.024], [0.018, 0.03]], 28), S.black);
  m.rod(S.steel, 0.018, pole, 0, pole / 2, 0, 'y', 20);
  const h = 0.105;
  m.put(turned([[0.02, 0], [0.052, 0.012], [0.056, 0.02], [0.056, 0.045]], 32), S.black, 0, pole - 0.045, 0);
  const lamps = colors.map((color, i) => {
    const y = pole + i * (h + 0.01);
    m.put(turned([[0.057, 0], [0.057, 0.01]], 32), S.black, 0, y + h, 0);
    const ribs = [];
    for (let k = 0; k <= 9; k++) ribs.push([k % 2 ? 0.0555 : 0.053, (k / 9) * h]);
    const lens = new THREE.Mesh(turned(ribs, 32), new THREE.MeshStandardMaterial({ color, emissive: color, roughness: 0.22 }));
    lens.position.y = y;
    g.add(lens);
    return lens.material;
  });
  const top = pole + colors.length * (h + 0.01);
  m.put(turned([[0.057, 0], [0.057, 0.012], [0.04, 0.026], [0, 0.03]], 32), S.black, 0, top, 0);
  g.add(m.mesh());
  return { group: g, set: (i, on) => (lamps[i].emissiveIntensity = on) };
}

/** Moulded plastic crate, open at the top. */
export function crate(color, w, d, h) {
  const m = new Model();
  const s = surf(color, 0, 0.42, 0.5);
  const t = 0.022;
  m.box(s, w - 0.02, t, d - 0.02, 0, 0.02, 0, 0.008);
  for (const k of [-1, 1]) {
    m.box(s, w, h - 0.02, t, 0, h / 2, k * (d / 2 - 0.028), 0.006).box(s, t, h - 0.02, d, k * (w / 2 - 0.028), h / 2, 0, 0.006);
    // Rim, band and base stand proud of the wall.
    for (const [y, th, out] of [[h - 0.022, 0.044, 0.012], [h * 0.72, 0.02, 0.004], [0.03, 0.05, 0]]) {
      m.box(s, w + out, th, 0.034, 0, y, k * (d / 2 - 0.016 + out / 2), 0.007).box(s, 0.034, th, d + out, k * (w / 2 - 0.016 + out / 2), y, 0, 0.007);
    }
    const [nx, nz] = [Math.round(w / 0.17), Math.round(d / 0.17)];
    for (let i = 0; i <= nx; i++) m.box(s, 0.016, h * 0.7, 0.03, (i / nx - 0.5) * (w - 0.05), h * 0.37, k * (d / 2 - 0.012), 0.004);
    for (let i = 0; i <= nz; i++) m.box(s, 0.03, h * 0.7, 0.016, k * (w / 2 - 0.012), h * 0.37, (i / nz - 0.5) * (d - 0.05), 0.004);
    m.box(S.hole, 0.028, 0.05, 0.2, k * (w / 2 - 0.013), h * 0.84, 0, 0.012);
    m.box(surf(0xf0f0ea, 0, 0.6), 0.2, 0.11, 0.003, 0, h * 0.55, k * (d / 2 + 0.0045), 0.001);
  }
  const g = m.geometry;
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const k = 0.94 + 0.06 * Math.min(1, p.getY(i) / h);
    p.setX(i, p.getX(i) * k);
    p.setZ(i, p.getZ(i) * k);
  }
  return mesh(g);
}

/** Industrial screen that shows a canvas. Returns the group; `texture` needs an update after drawing. */
export function panelScreen(canvas, w, h = w) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const m = new Model();
  m.box(S.charcoal, w + 0.07, h + 0.07, 0.05, 0, 0, 0, 0.012).box(S.black, w + 0.055, h + 0.055, 0.02, 0, 0, 0.026, 0.008).box(S.charcoal, w * 0.66, h * 0.66, 0.09, 0, 0, -0.06, 0.02);
  const n = Math.round(h * 9);
  for (let i = 0; i < n; i++) m.box(S.black, w * 0.54, 0.02, 0.012, 0, (i - (n - 1) / 2) * 0.05, -0.108, 0.003);
  m.glow(rod(0.006, 0.004, 10), 0x39ff9f, 2.2, w / 2 - 0.015, -h / 2 - 0.009, 0.038, Math.PI / 2);
  m.box(S.black, 0.16, 0.16, 0.03, 0, 0, -0.118).rod(S.charcoal, 0.032, 0.14, 0, 0, -0.17, 'z', 20).rod(S.charcoal, 0.045, 0.12, 0, 0, -0.22, 'y', 24);
  const group = m.mesh();
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: texture }));
  face.position.z = 0.0375;
  group.add(face);
  return { group, texture, face };
}

/** Wire mesh of a safety fence: a sheet with holes. */
export function wireMesh(w, h, cell = 0.05) {
  const t = canvasTexture(256, 256, (c) => {
    c.clearRect(0, 0, 256, 256);
    c.fillStyle = '#fff';
    for (let i = 0; i < 4; i++) {
      c.fillRect(i * 64, 0, 8, 256);
      c.fillRect(0, i * 64, 256, 8);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(w / (cell * 4), h / (cell * 4));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, color: 0x15181c, roughness: 0.55, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
  return m;
}

/** Stepper motor: its front plate is at the origin, its shaft points along +y. */
export function stepper(size = 0.17, l = 0.2) {
  const m = new Model();
  m.box(S.black, size, l, size, 0, -l / 2, 0, 0.012);
  for (const y of [-0.014, -l + 0.014]) m.box(S.alu, size * 1.015, 0.028, size * 1.015, 0, y, 0, 0.008);
  for (const x of [-1, 1]) for (const z of [-1, 1]) m.screw(x * size * 0.37, 0, z * size * 0.37, 'y', 0.009, S.steel);
  m.put(turned([[size * 0.2, 0], [size * 0.2, 0.01], [0.011, 0.01], [0.011, 0.05]], 24), S.steel);
  m.put(turned([[0.026, 0.03], [0.026, 0.085], [0, 0.085]], 20), S.alu).box(S.white, 0.05, 0.03, 0.03, size * 0.52, -l + 0.03, 0, 0.004);
  return m;
}

/**
 * Cable chain lying along x. Its lower end stands still at `from`, its upper end follows `set(to)`,
 * and the bend rolls along between them.
 */
export function dragChain(length, { from = 0, r = 0.07, width = 0.07, pitch = 0.036 } = {}) {
  const n = Math.round(length / pitch);
  const link = new Model();
  for (const z of [-1, 1]) link.box(S.black, pitch * 1.12, 0.042, 0.009, 0, 0, (z * width) / 2, 0.003);
  for (const y of [-0.016, 0.016]) link.box(S.charcoal, pitch * 0.5, 0.006, width, 0, y, 0, 0.002);
  const chain = new THREE.InstancedMesh(link.geometry, mats.surface, n);
  chain.castShadow = chain.receiveShadow = true;
  chain.frustumCulled = false;
  const m = new THREE.Matrix4();
  chain.set = (to) => {
    const bend = (n * pitch - Math.PI * r + from + to) / 2;
    const [down, round] = [bend - from, Math.PI * r];
    for (let i = 0; i < n; i++) {
      const s = (i + 0.5) * pitch;
      const a = Math.min(Math.PI, Math.max(0, (s - down) / r));
      const x = s < down ? from + s : bend + Math.sin(a) * r - Math.max(0, s - down - round);
      chain.setMatrixAt(i, m.makeRotationZ(a).setPosition(x, r - Math.cos(a) * r, 0));
    }
    chain.instanceMatrix.needsUpdate = true;
  };
  return chain;
}

/** Polished granite slab, the base of measuring machines. */
let speckle;
export function granite(w, h, d) {
  speckle ??= canvasTexture(512, 512, (c) => {
    const r = seeded(31);
    c.fillStyle = '#33373b';
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9000; i++) {
      c.fillStyle = ['#23262a', '#4a4f54', '#5e6469', '#2b2f33', '#7a8085'][(r() * 4.25) | 0];
      c.globalAlpha = 0.35 + r() * 0.5;
      c.fillRect(r() * 512, r() * 512, 1 + r() * 2.5, 1 + r() * 2.5);
    }
  });
  const map = speckle.clone();
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(w * 1.06, d * 1.06);
  return mesh(rbox(w, h, d, 0.012), new THREE.MeshPhysicalMaterial({ map, roughness: 0.32, clearcoat: 0.3, clearcoatRoughness: 0.2 }));
}

/** Lacquered and plain parts of one moving link. */
export function limb(parent, build) {
  const paint = new Model();
  const plain = new Model();
  build(paint, plain);
  parent.add(paint.mesh(mats.coated), plain.mesh());
}
