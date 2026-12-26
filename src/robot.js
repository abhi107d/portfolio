// Robot cell: a six-axis arm solved with closed-form inverse kinematics. Its joint
// angles are packed into a real Modbus RTU frame (CRC included) for the read-out.
import * as THREE from 'three';
import { Model, S, Spring, TAU, clamp, lerp, lever, machinedFlange, mats, mesh, plate, rod, smooth, surf, tone, turned } from './kit.js';
import { bar, foot, limb, stackLight, wireMesh } from './things.js';
import { readResponse } from './modbus.js';

const D1 = 0.72; // floor of the arm to the shoulder axis
const A1 = 0.17; // shoulder offset
const L1 = 1.12; // upper arm
const L2 = 1.06; // forearm
const D6 = 0.36; // wrist to tool face
const TOP = 0.74; // table height
const PART = 0.6; // scale of the parts
const SEAT = TOP + 0.05;
const GRIP = SEAT + 0.18 * PART; // tool height when touching a part
const HOVER = TOP + 0.62;
const PAINT = surf(0xe95f14, 0, 0.36, 0.22);

/** Joint angles (radians) that put the tool at p, pointing straight down. */
export function solve(p, yaw = 0) {
  const r = Math.hypot(p.x, p.z);
  const q1 = Math.atan2(-p.z, p.x);
  const dx = r - A1;
  const dy = p.y + D6 - D1;
  const far = clamp(Math.hypot(dx, dy), Math.abs(L1 - L2) + 0.02, L1 + L2 - 0.004);
  const lift = Math.acos(clamp((L1 * L1 + far * far - L2 * L2) / (2 * L1 * far), -1, 1));
  const upper = Math.atan2(dy, dx) + lift;
  const fore = upper - Math.PI + Math.acos(clamp((L1 * L1 + L2 * L2 - far * far) / (2 * L1 * L2), -1, 1));
  return { q1, upper, elbow: fore - upper, wrist: -Math.PI / 2 - fore, spin: yaw - q1 };
}

// Pieces of the arm --------------------------------------------------------------
const Z = Math.PI / 2; // turns a part that stands along y so it points along z ...
const X = -Math.PI / 2; // ... or, about the other axis, along x

/** Screwed cover on the end of a joint, facing z (side 1) or -z (side -1). */
function cover(m, r, x, y, z, side, screws = 8) {
  m.put(turned([[r, 0], [r, 0.012], [r * 0.93, 0.02], [r * 0.5, 0.02], [r * 0.46, 0.028], [0, 0.028]], 44), S.charcoal, x, y, z, side * Z);
  for (let i = 0; i < screws; i++) {
    const a = ((i + 0.5) / screws) * TAU;
    m.screw(x + Math.cos(a) * r * 0.76, y + Math.sin(a) * r * 0.76, z + side * 0.02, side > 0 ? 'z' : '-z', Math.max(0.007, r * 0.07));
  }
}
/** Servo motor standing on the origin, its plug towards x. */
function servo(r, l) {
  const m = new Model();
  m.put(turned([[0, 0], [r * 1.12, 0], [r * 1.12, 0.02], [r, 0.024], [r, l * 0.62], [r * 1.04, l * 0.64], [r * 1.04, l * 0.7], [r, l * 0.72], [r * 0.98, l * 0.96], [r * 0.88, l], [0, l]], 36), S.black);
  m.box(S.black, r, r * 0.7, r * 0.7, r * 0.75, l * 0.82, 0, 0.008).put(rod(r * 0.24, r * 0.5, 14), S.steel, r * 1.4, l * 0.82, 0, 0, 0, X);
  m.box(surf(0xd9dcdc, 0, 0.5), r * 0.8, l * 0.16, 0.002, 0, l * 0.3, r, 0.0005);
  return m;
}

export function createRobot() {
  const group = new THREE.Group();

  // Arm ----------------------------------------------------------------------
  const arm = new THREE.Group();
  arm.position.set(0, 0.34, -0.25);
  group.add(arm);
  limb(arm, (paint, plain) => {
    paint.put(turned([[0, 0], [0.345, 0], [0.352, 0.008], [0.352, 0.045], [0.345, 0.052], [0.31, 0.056], [0.285, 0.085], [0.268, 0.16], [0.268, 0.235], [0.284, 0.255], [0.284, 0.29], [0, 0.29]], 64), PAINT);
    for (let i = 0; i < 10; i++) plain.screw(Math.cos((i / 10) * TAU) * 0.33, 0.052, Math.sin((i / 10) * TAU) * 0.33, 'y', 0.017, S.steel);
    // Welded pedestal with ribs, bolted to the floor.
    plain.box(S.charcoal, 0.86, 0.034, 0.86, 0, -0.323, 0, 0.008).box(S.charcoal, 0.5, 0.28, 0.5, 0, -0.18, 0, 0.03).box(S.charcoal, 0.76, 0.034, 0.76, 0, -0.017, 0, 0.008);
    const rib = plate(new THREE.Shape([[0, 0], [0.16, 0], [0.12, 0.27], [0, 0.27]].map(([x, y]) => new THREE.Vector2(x, y))), 0.016, 0.003);
    for (let k = 0; k < 4; k++) {
      const [c, s] = [Math.cos(k * Z), Math.sin(k * Z)];
      for (const d of [-0.14, 0.14]) plain.put(rib, S.charcoal, c * 0.25 - s * d, -0.306, -s * 0.25 - c * d, 0, k * Z, 0);
    }
    for (const x of [-0.37, 0.37]) for (const z of [-0.37, 0.37]) {
      plain.rod(S.steel, 0.012, 0.06, x, -0.285, z, 'y', 12).put(turned([[0.028, 0], [0.028, 0.02], [0, 0.02]], 6), S.steel, x, -0.306, z);
    }
    // Plug panel at the back
    plain.box(S.charcoal, 0.14, 0.17, 0.26, -0.3, 0.14, 0, 0.015);
    for (const z of [-0.06, 0.06]) plain.put(turned([[0.034, 0], [0.034, 0.03], [0.028, 0.034], [0.028, 0.08], [0, 0.08]], 20), S.steel, -0.368, 0.14, z, 0, 0, Z);
    plain.conduit(S.black, [[-0.44, 0.14, 0.06], [-0.56, 0.11, 0.05], [-0.66, -0.08, -0.06], [-0.6, -0.3, -0.3], [-0.2, -0.31, -0.72], [0.7, -0.31, -0.88], [1.6, -0.31, -0.9], [1.95, -0.24, -0.9]], 0.026);
    plain.hose(S.black, [[-0.44, 0.14, -0.06], [-0.54, 0.1, -0.07], [-0.6, -0.1, -0.14], [-0.52, -0.31, -0.34], [-0.1, -0.32, -0.66], [0.8, -0.32, -0.8], [1.6, -0.32, -0.82], [1.95, -0.24, -0.82]], 0.016, 60);
  });

  const waist = new THREE.Group();
  arm.add(waist);
  limb(waist, (paint, plain) => {
    plain.put(turned([[0.27, 0], [0.272, 0.002], [0.272, 0.036], [0.27, 0.038]], 64), S.black, 0, 0.29, 0);
    paint.put(turned([[0, 0], [0.3, 0], [0.306, 0.01], [0.306, 0.075], [0.296, 0.088], [0, 0.088]], 64), PAINT, 0, 0.328, 0);
    paint.box(PAINT, 0.46, 0.1, 0.32, 0.02, 0.455, 0, 0.03);
    // Two cheeks carry the shoulder.
    const s = new THREE.Shape().moveTo(-0.225, 0.41).lineTo(0.29, 0.41);
    s.absarc(A1, D1, 0.205, -0.3, Math.PI + 0.12, false).closePath();
    for (const z of [-0.19, 0.19]) paint.put(plate(s, 0.085, 0.014, 22), PAINT, 0, 0, z);
    paint.put(turned([[0.17, 0], [0.17, 0.02], [0.13, 0.03], [0, 0.03]], 44), PAINT, A1, D1, 0.23, Z);
    plain.add(servo(0.1, 0.3), A1, D1, 0.258, Z).add(servo(0.082, 0.36), -0.2, 0.415, 0, 0, Math.PI, 0);
    cover(plain, 0.17, A1, D1, -0.2325, -1);
    plain.box(surf(0xf2c21b, 0, 0.5), 0.11, 0.05, 0.002, 0.03, 0.5, 0.2335, 0.0005);
  });

  const shoulder = new THREE.Group();
  shoulder.position.set(A1, D1, 0);
  waist.add(shoulder);
  limb(shoulder, (paint, plain) => {
    // A cast beam: deep rim, thin web, a few ribs.
    const beam = lever(L1, 0.195, 0.15);
    beam.holes.push(lever(L1 - 0.5, 0.108, 0.082, new THREE.Path(), 0.25));
    paint.put(plate(beam, 0.25, 0.02, 24), PAINT).put(plate(lever(L1 - 0.02, 0.18, 0.135, undefined, 0.01), 0.1, 0.01, 20), tone(PAINT, 0xd9570f));
    for (const [x, h] of [[0.42, 0.2], [0.62, 0.19], [0.82, 0.17]]) paint.box(PAINT, 0.016, h, 0.21, x, 0, 0, 0.004);
    // Cable pack on its brackets
    plain.conduit(S.black, [[0.27, 0.12, 0.17], [0.42, 0.125, 0.185], [0.66, 0.1, 0.18], [0.9, 0.11, 0.185], [1.04, 0.19, 0.185]], 0.03);
    for (const [x, y] of [[0.27, 0.12], [0.6, 0.105], [1.03, 0.185]]) plain.box(S.charcoal, 0.055, 0.1, 0.1, x, y, 0.165, 0.012).screw(x, y + 0.03, 0.215, 'z', 0.009, S.steel).screw(x, y - 0.03, 0.215, 'z', 0.009, S.steel);
  });

  const elbow = new THREE.Group();
  elbow.position.x = L1;
  shoulder.add(elbow);
  limb(elbow, (paint, plain) => {
    for (const z of [-1, 1]) {
      paint.put(plate(lever(0.32, 0.145, 0.17), 0.062, 0.012, 20), PAINT, 0, 0, z * 0.166);
      cover(plain, 0.105, 0, 0, z * 0.197, z, 8);
    }
    paint.box(PAINT, 0.2, 0.34, 0.39, 0.38, 0, 0, 0.045).box(PAINT, 0.56, 0.15, 0.37, 0.1, 0.236, 0, 0.04);
    for (const z of [-0.095, 0.095]) plain.add(servo(0.06, 0.25), -0.178, 0.236, z, 0, 0, Z);
    plain.box(S.charcoal, 0.3, 0.02, 0.24, 0.1, 0.315, 0, 0.006);
    for (const x of [-0.02, 0.22]) for (const z of [-0.09, 0.09]) plain.screw(x, 0.325, z, 'y', 0.01, S.steel);
    // Forearm tube, wrist fork
    paint.put(turned([[0, 0], [0.152, 0], [0.158, 0.01], [0.158, 0.045], [0.148, 0.056], [0.118, 0.095], [0.1, 0.34], [0.1, 0.366], [0, 0.366]], 48), PAINT, 0.475, 0, 0, 0, 0, X);
    plain.put(turned([[0.103, 0], [0.103, 0.018]], 40), S.black, 0.841, 0, 0, 0, 0, X);
    paint.put(turned([[0, 0], [0.104, 0], [0.109, 0.006], [0.109, 0.03], [0.1, 0.038], [0, 0.038]], 40), PAINT, 0.859, 0, 0, 0, 0, X);
    for (const z of [-1, 1]) {
      paint.put(plate(lever(L2 - 0.9, 0.094, 0.077), 0.044, 0.008, 18), PAINT, 0.9, 0, z * 0.088);
      cover(plain, 0.058, L2, 0, z * 0.11, z, 6);
    }
    plain.conduit(S.black, [[0.4, 0.1, 0.21], [0.52, 0.12, 0.215], [0.66, 0.1, 0.17], [0.8, 0.08, 0.135], [0.9, 0.05, 0.135]], 0.018, 0.02);
    plain.box(S.charcoal, 0.05, 0.06, 0.05, 0.4, 0.1, 0.205, 0.01).box(S.charcoal, 0.04, 0.05, 0.05, 0.9, 0.05, 0.128, 0.01);
  });

  const wrist = new THREE.Group();
  wrist.position.x = L2;
  elbow.add(wrist);
  limb(wrist, (paint, plain) => {
    plain.put(turned([[0, 0], [0.07, 0], [0.073, 0.006], [0.073, 0.122], [0.07, 0.128], [0, 0.128]], 40), S.charcoal, 0, 0, -0.064, Z);
    paint.put(turned([[0, 0], [0.066, 0], [0.069, 0.006], [0.069, 0.085], [0.061, 0.094], [0, 0.094]], 40), PAINT, 0.035, 0, 0, 0, 0, X);
    plain.put(turned([[0.057, 0], [0.057, 0.014]], 36), S.black, 0.128, 0, 0, 0, 0, X);
  });

  // Tool flange with a three-jaw gripper
  const tool = new THREE.Group();
  wrist.add(tool);
  const hand = new Model();
  hand.put(turned([[0, 0], [0.062, 0], [0.062, 0.022], [0.056, 0.026], [0, 0.026]], 40), S.steel, 0.142, 0, 0, 0, 0, X);
  hand.put(turned([[0, 0], [0.047, 0], [0.047, 0.024], [0, 0.024]], 32), S.black, 0.168, 0, 0, 0, 0, X);
  hand.put(turned([[0, 0], [0.084, 0], [0.091, 0.008], [0.091, 0.084], [0.085, 0.092], [0, 0.092]], 44), S.charcoal, 0.192, 0, 0, 0, 0, X);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU;
    hand.put(new THREE.BoxGeometry(0.03, 0.09, 0.05).translate(0.298, 0.055, 0), S.steel, 0, 0, 0, a, 0, 0);
    hand.put(turned([[0.014, 0], [0.014, 0.014], [0.009, 0.014], [0.009, 0.026], [0, 0.026]], 12).translate(0.215, 0.09, 0), S.steel, 0, 0, 0, a + 0.5, 0, 0);
  }
  for (const z of [-0.024, 0.024]) hand.hose(surf(0x2f6fd6, 0, 0.35), [[0.215, 0.105, z], [0.205, 0.14, z], [0.165, 0.142, z], [0.142, 0.1, z], [0.15, 0.058, z]], 0.007);
  const status = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const lit = new THREE.Mesh(turned([[0.0915, 0], [0.0925, 0.002], [0.0925, 0.01], [0.0915, 0.012]], 44).rotateZ(X), status);
  lit.position.x = 0.262;
  tool.add(hand.mesh(), lit);
  const jaw = new Model().box(S.charcoal, 0.036, 0.05, 0.042, 0.326, 0.113, 0, 0.005).box(S.steel, 0.09, 0.02, 0.034, 0.3615, 0.1085, 0, 0.004).box(S.rubber, 0.036, 0.004, 0.03, 0.387, 0.0975, 0, 0.001);
  const jawGeometry = jaw.geometry;
  const fingers = [0, 1, 2].map((i) => {
    const turn = new THREE.Group();
    turn.rotation.x = (i / 3) * TAU;
    const j = mesh(jawGeometry);
    turn.add(j);
    tool.add(turn);
    return j;
  });
  const grip = new THREE.Object3D();
  grip.position.x = D6;
  grip.rotation.z = Math.PI / 2; // the held part stays level
  tool.add(grip);

  // Table, trays, parts --------------------------------------------------------
  const table = new Model();
  table.box(S.alu, 4.3, 0.05, 1.25, 0, TOP - 0.025, 1.02, 0.006);
  for (let i = -10; i <= 10; i++) for (let j = 0; j < 6; j++) {
    const [x, z] = [i * 0.205, 0.5 + j * 0.208];
    if (Math.abs(Math.abs(x) - 1.2) > 0.76 || Math.abs(z - 1) > 0.49) table.put(rod(0.014, 0.002, 12), S.hole, x, TOP + 0.0002, z);
  }
  for (const x of [-2, 0, 2]) for (const z of [0.5, 1.54]) {
    bar(table, 0.09, TOP - 0.15, x, (TOP - 0.05 + 0.1) / 2, z);
    foot(table, x, z, 0.1);
  }
  for (const z of [0.5, 1.54]) {
    for (const x of [-1, 1]) bar(table, 0.08, 1.9, x, TOP - 0.095, z, 'x');
    bar(table, 0.08, 1.9, -1, 0.2, z, 'x');
    bar(table, 0.08, 1.9, 1, 0.2, z, 'x');
  }
  for (const x of [-2, 0, 2]) bar(table, 0.08, 0.94, x, 0.2, 1.02, 'z');
  const slots = [];
  for (const side of [-1, 1]) {
    const cx = side * 1.2;
    const block = side < 0 ? surf(0x2448d6, 0.5, 0.36, 0.3) : surf(0x31373e, 0.5, 0.4, 0.3);
    table.box(block, 1.42, 0.05, 0.94, cx, TOP + 0.025, 1.0, 0.008);
    for (const x of [-0.66, 0, 0.66]) for (const z of [-0.43, 0.43]) table.screw(cx + x, SEAT, 1 + z, 'y', 0.014, S.steel);
    for (let j = 0; j < 2; j++) {
      for (let i = 0; i < 3; i++) {
        const s = { side, x: cx + (i - 1) * 0.455, z: 1.0 + (j - 0.5) * 0.44, item: null };
        table.put(turned([[0.229, 0], [0.229, 0.014], [0.223, 0.02], [0.214, 0.02], [0.208, 0.012], [0.208, 0]], 56), tone(block, side < 0 ? 0x3a5cf0 : 0x4a525b), s.x, SEAT, s.z);
        table.put(rod(0.207, 0.001, 48), S.black, s.x, SEAT + 0.0006, s.z).put(rod(0.055, 0.03, 24), S.steel, s.x, SEAT + 0.015, s.z);
        slots.push(s);
      }
    }
  }
  group.add(table.mesh());
  const flange = machinedFlange();
  slots.forEach((s, i) => {
    if (s.side > 0) return;
    const m = mesh(flange, mats.surface, s.x, SEAT, s.z);
    m.scale.setScalar(PART);
    m.rotation.y = i * 1.7;
    group.add(m);
    s.item = m;
  });

  // Safety fence -----------------------------------------------------------------
  const fence = new Model();
  for (let i = 0; i <= 4; i++) {
    const x = -2.9 + i * 1.45;
    fence.box(S.yellow, 0.07, 1.94, 0.07, x, 0.98, -1.75, 0.008).box(S.yellow, 0.2, 0.014, 0.14, x, 0.007, -1.75, 0.004).box(S.black, 0.072, 0.014, 0.072, x, 1.957, -1.75, 0.005);
    for (const d of [-0.075, 0.075]) fence.screw(x + d, 0.014, -1.75, 'y', 0.014, S.steel);
    if (i === 4) break;
    const mid = x + 0.725;
    for (const y of [0.16, 1.88]) fence.box(S.black, 1.33, 0.03, 0.03, mid, y, -1.75, 0.005);
    for (const s of [-1, 1]) {
      fence.box(S.black, 0.03, 1.75, 0.03, mid + s * 0.65, 1.02, -1.75, 0.005);
      for (const y of [0.4, 1.6]) fence.box(S.steel, 0.05, 0.05, 0.05, mid + s * 0.675, y, -1.75, 0.006);
    }
    const net = wireMesh(1.28, 1.7);
    net.position.set(mid, 1.02, -1.75);
    group.add(net);
  }
  group.add(fence.mesh());

  // Controller with its teach pendant ----------------------------------------------
  const box = new Model();
  const shell = surf(0xcfd3d2, 0, 0.42, 0.45);
  const [cx, cz] = [2.32, -1.15];
  box.box(S.black, 0.7, 0.1, 0.48, cx, 0.05, cz, 0.01).box(shell, 0.74, 1.2, 0.5, cx, 0.7, cz, 0.014).box(shell, 0.68, 1.1, 0.02, cx, 0.7, cz + 0.255, 0.008);
  for (let i = 0; i < 9; i++) box.box(S.black, 0.42, 0.012, 0.004, cx, 0.2 + i * 0.026, cz + 0.266, 0.001);
  box.box(S.black, 0.03, 0.14, 0.03, cx + 0.29, 0.72, cz + 0.275, 0.008).rod(S.steel, 0.012, 0.1, cx - 0.348, 1.1, cz + 0.26, 'y', 12).rod(S.steel, 0.012, 0.1, cx - 0.348, 0.34, cz + 0.26, 'y', 12);
  box.put(rod(0.055, 0.008, 32), S.yellow, cx + 0.2, 1.1, cz + 0.269, Z).put(rod(0.03, 0.03, 24), S.red, cx + 0.2, 1.1, cz + 0.285, Z).box(S.red, 0.022, 0.085, 0.022, cx + 0.2, 1.1, cz + 0.305, 0.005);
  box.box(tone(S.white, 0x31507f), 0.3, 0.05, 0.002, cx - 0.12, 1.16, cz + 0.266, 0.0005);
  for (const z of [0.07, -0.09]) box.put(turned([[0.04, 0], [0.04, 0.03], [0.03, 0.036], [0.03, 0.07], [0, 0.07]], 20), S.steel, cx - 0.37, 0.24, cz + 0.32 - 0.07 + z - 0.07, 0, 0, Z);
  // Pendant on its hook
  box.box(S.black, 0.26, 0.36, 0.05, cx - 0.12, 0.84, cz + 0.31, 0.02).box(S.charcoal, 0.2, 0.05, 0.05, cx - 0.12, 1.02, cz + 0.29, 0.01).box(S.yellow, 0.27, 0.03, 0.054, cx - 0.12, 0.98, cz + 0.31, 0.012);
  box.glow(new THREE.PlaneGeometry(0.2, 0.13), 0x6fa4ff, 0.9, cx - 0.12, 0.89, cz + 0.3365).put(rod(0.022, 0.02, 20), S.red, cx - 0.04, 0.75, cz + 0.34, Z);
  for (let i = 0; i < 8; i++) box.box(S.grey, 0.018, 0.012, 0.006, cx - 0.21 + (i % 4) * 0.032, 0.79 - Math.floor(i / 4) * 0.03, cz + 0.337, 0.002);
  box.hose(S.black, [[cx - 0.12, 0.66, cz + 0.31], [cx - 0.13, 0.52, cz + 0.36], [cx - 0.05, 0.4, cz + 0.38], [cx + 0.12, 0.42, cz + 0.36], [cx + 0.2, 0.52, cz + 0.27]], 0.012);
  group.add(box.mesh());
  const lamp = stackLight([0x17e884, 0xffa51f], 0.12);
  lamp.group.position.set(cx + 0.24, 1.3, cz);
  group.add(lamp.group);

  // Motion ---------------------------------------------------------------------
  const base = arm.position;
  const pos = new THREE.Vector3(0, HOVER, 0.95);
  const goal = pos.clone();
  const jaws = new Spring(1, 20); // 1 open, 0 closed
  const hands = { x: new Spring(0, 6.5), z: new Spring(0, 6.5), down: new Spring(0, 9), yaw: new Spring(0, 6) };
  let yaw = 0;
  let held = null;
  let direction = -1; // side to empty
  let leg = null;
  let manual = false;
  let press = null; // place the visitor clicked on
  let angles = solve(new THREE.Vector3(0.9, 1, 0.9));

  function attach(slot) {
    held = slot.item;
    slot.item = null;
    group.updateMatrixWorld(true);
    grip.attach(held);
    held.position.set(0, SEAT - GRIP, 0);
    held.rotation.x = held.rotation.z = 0;
  }
  function detach(slot) {
    group.updateMatrixWorld(true);
    group.attach(held);
    held.position.set(slot.x, SEAT, slot.z);
    held.rotation.x = held.rotation.z = 0;
    slot.item = held;
    held = null;
  }

  /** One move without a stop: up, around the base and down again, with round corners. */
  function route(slot, turn) {
    const polar = (x, z) => [Math.atan2(x - base.x, z - base.z), Math.hypot(x - base.x, z - base.z)];
    const top = Math.max(HOVER, pos.y);
    const up = 0.3 + (top - pos.y) * 0.75;
    const down = 0.4 + (top - GRIP) * 0.8;
    const over = 0.6 + Math.hypot(slot.x - pos.x, slot.z - pos.z) * 0.46;
    return {
      slot, top, up, down, over, t: 0, from: polar(pos.x, pos.z), to: polar(slot.x, slot.z), low: pos.y, y0: yaw, y1: turn,
      start: up * 0.45, time: up * 0.45 + over + down * 0.5,
    };
  }
  /** Fetch a part from the tray that is being emptied, or carry the held one across to the other tray. */
  function next() {
    const place = (side, full) => slots.find((s) => s.side === side && Boolean(s.item) === full);
    if (held) return route(place(-direction, false) ?? place(direction, false), 0.7 * direction);
    if (!place(direction, true)) direction *= -1;
    return route(place(direction, true), 0);
  }
  function auto(dt) {
    leg ??= next();
    const l = leg;
    l.t += dt;
    const h = smooth((l.t - l.start) / l.over);
    const a = lerp(l.from[0], l.to[0], h);
    const r = lerp(l.from[1], l.to[1], h);
    pos.set(base.x + Math.sin(a) * r, l.top - (l.top - l.low) * (1 - smooth(l.t / l.up)) - (l.top - GRIP) * smooth((l.t - l.time + l.down) / l.down), base.z + Math.cos(a) * r);
    yaw = lerp(l.y0, l.y1, h);
    if (l.t < l.time) return;
    if (!l.act) {
      l.act = held ? 'drop' : 'grab';
      if (held) detach(l.slot);
      jaws.target = l.act === 'grab' ? 0 : 1;
    }
    if (l.t < l.time + 0.26) return;
    if (l.act === 'grab') attach(l.slot);
    if (l.act === 'drop' && !slots.some((s) => s.side === direction && s.item)) direction *= -1;
    leg = null;
  }

  function drive(dt) {
    if (press) goal.set(press.x, 0, press.z);
    pos.x = hands.x.step(dt, goal.x);
    pos.z = hands.z.step(dt, goal.z);
    yaw = hands.yaw.step(dt, 0);
    const there = press && Math.hypot(press.x - pos.x, press.z - pos.z) < 0.02;
    pos.y = lerp(HOVER, GRIP, hands.down.step(dt, there ? 1 : 0));
    if (there && hands.down.value > 0.9) jaws.target = held ? 1 : 0;
    if (there && hands.down.value > 0.992) {
      const slot = press.slot;
      if (slot && !held && slot.item) attach(slot);
      else if (slot && held && !slot.item) detach(slot);
      jaws.target = held ? 0 : 1;
      press = null;
    }
  }

  const local = new THREE.Vector3();
  const glow = { hold: new THREE.Color(0.35, 2.6, 1.1), free: new THREE.Color(0.5, 0.9, 2.8) };
  function update(dt) {
    if (manual) drive(dt);
    else auto(dt);
    local.copy(pos).sub(base);
    angles = solve(local, yaw);
    waist.rotation.y = angles.q1;
    shoulder.rotation.z = angles.upper;
    elbow.rotation.z = angles.elbow;
    wrist.rotation.z = angles.wrist;
    tool.rotation.x = -angles.spin;
    const open = jaws.step(dt) * 0.03;
    for (const f of fingers) f.position.y = open;
    status.color.lerp(held ? glow.hold : glow.free, dt ? 1 - Math.exp(-9 * dt) : 1);
    lamp.set(0, manual ? 0 : 1.7);
    lamp.set(1, manual ? 1.9 : 0);
  }

  const wrap = (a) => ((((a + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
  const DEG = 180 / Math.PI;
  return {
    group,
    update,
    /** Six joint angles in degrees. */
    joints: () => [angles.q1, angles.upper - Math.PI / 2, angles.elbow, 0, angles.wrist, wrap(angles.spin)].map((a) => a * DEG),
    frame() {
      return readResponse(1, this.joints().map((a) => a * 100));
    },
    /** Plane the pointer moves over, in this group's space. */
    plane: new THREE.Plane(new THREE.Vector3(0, 1, 0), -(TOP + 0.1)),
    aim(p) {
      if (!press) goal.set(clamp(p.x, -1.72, 1.72), HOVER, clamp(p.z, 0.62, 1.4));
    },
    press() {
      if (!manual || press) return;
      const far = (s) => Math.hypot(s.x - goal.x, s.z - goal.z);
      const slot = slots.filter((s) => (held ? !s.item : s.item)).sort((a, b) => far(a) - far(b))[0];
      const near = slot && far(slot) < 0.27;
      press = near ? { x: slot.x, z: slot.z, slot } : null;
    },
    setManual(on) {
      manual = on;
      goal.copy(pos);
      hands.x.set(pos.x);
      hands.z.set(pos.z);
      hands.yaw.set(yaw);
      hands.down.set(clamp((HOVER - pos.y) / (HOVER - GRIP)));
      jaws.target = held ? 0 : 1;
      press = leg = null;
    },
    get manual() {
      return manual;
    },
    get holding() {
      return Boolean(held);
    },
    /** Parts in the blue and in the black tray. */
    get trays() {
      return [-1, 1].map((side) => slots.filter((s) => s.side === side && s.item).length);
    },
    /** Where the gripper is, and the part in it. */
    reach: () => ({ tool: grip.getWorldPosition(new THREE.Vector3()), part: held?.getWorldPosition(new THREE.Vector3()) }),
  };
}
