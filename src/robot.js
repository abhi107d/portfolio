// Robot cell: a six-axis arm solved with closed-form inverse kinematics. Its joint
// angles are packed into a real Modbus RTU frame (CRC included) for the read-out.
import * as THREE from 'three';
import { TAU, COLORS, mats, mesh, box, cyl, merge, part, rbox, rod, flangeGeometry, smooth, clamp, lerp, damp } from './kit.js';
import { readResponse } from './modbus.js';

const D1 = 0.72; // floor of the arm to the shoulder axis
const A1 = 0.17; // shoulder offset
const L1 = 1.12; // upper arm
const L2 = 1.06; // forearm
const D6 = 0.36; // wrist to tool face
const TOP = 0.74; // table height
const PART = 0.6; // scale of the parts
const GRIP = TOP + 0.05 + 0.18 * PART; // tool height when touching a part
const HOVER = TOP + 0.62;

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

/** A bar with round ends, like a cast robot link. */
function link(length, r1, r2, depth, color) {
  const a = Math.acos((r1 - r2) / length);
  const s = new THREE.Shape();
  s.absarc(0, 0, r1, a, TAU - a, false);
  s.absarc(length, 0, r2, -a, a, false);
  s.closePath();
  const bevel = 0.025;
  const g = new THREE.ExtrudeGeometry(s, { depth: depth - bevel * 2, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 28 });
  g.translate(0, 0, -depth / 2 + bevel);
  return part(g, color);
}
const hub = (r, w, color, x = 0, y = 0, z = 0) => part(rod(r, w, 40), color, x, y, z, Math.PI / 2, 0, 0);

export function createRobot() {
  const group = new THREE.Group();
  const O = COLORS.orange;
  const K = 0x23282e;

  // Arm ----------------------------------------------------------------------
  const arm = new THREE.Group();
  arm.position.set(0, 0.34, -0.25);
  group.add(arm, box(0.86, 0.34, 0.86, mats.dark, 0, 0.17, -0.25, 0.03));
  arm.add(mesh(merge([part(rod(0.36, 0.09, 48), K, 0, 0.045, 0), part(rod(0.31, 0.2, 48, 0.27), O, 0, 0.19, 0)]), mats.tinted));
  const waist = new THREE.Group();
  waist.add(mesh(merge([
    part(rod(0.29, 0.13, 48), K, 0, 0.35, 0),
    part(rbox(0.52, 0.36, 0.46, 0.1), O, 0.03, 0.55, 0),
    hub(0.24, 0.5, O, A1, D1, 0),
    part(rod(0.11, 0.34, 32), K, -0.17, 0.82, 0),
  ]), mats.tinted));
  arm.add(waist);
  const shoulder = new THREE.Group();
  shoulder.position.set(A1, D1, 0);
  shoulder.add(mesh(merge([link(L1, 0.21, 0.16, 0.24, O), hub(0.15, 0.56, K), hub(0.17, 0.3, O, L1)]), mats.tinted));
  waist.add(shoulder);
  const elbow = new THREE.Group();
  elbow.position.x = L1;
  elbow.add(mesh(merge([
    hub(0.115, 0.4, K),
    part(rbox(0.36, 0.3, 0.27, 0.08), O, 0.03, 0.04, 0),
    part(rod(0.115, 0.72, 36, 0.09), O, 0.52, 0.04, 0, 0, 0, -Math.PI / 2),
    part(rod(0.105, 0.05, 36), K, 0.9, 0.03, 0, 0, 0, -Math.PI / 2),
    link(0.16, 0.09, 0.085, 0.22, O).translate(L2 - 0.16, 0, 0),
  ]), mats.tinted));
  shoulder.add(elbow);
  const wrist = new THREE.Group();
  wrist.position.x = L2;
  wrist.add(mesh(merge([hub(0.075, 0.27, K), part(rod(0.07, 0.15, 32), O, 0.1, 0, 0, 0, 0, -Math.PI / 2)]), mats.tinted));
  elbow.add(wrist);
  const tool = new THREE.Group();
  tool.add(mesh(merge([
    part(rod(0.075, 0.03, 32), 0xb9bfc3, 0.19, 0, 0, 0, 0, -Math.PI / 2),
    part(rod(0.045, 0.08, 24), K, 0.24, 0, 0, 0, 0, -Math.PI / 2),
    part(rod(0.11, 0.06, 40), K, D6 - 0.05, 0, 0, 0, 0, -Math.PI / 2),
    part(rod(0.1, 0.02, 40), COLORS.blue, D6 - 0.01, 0, 0, 0, 0, -Math.PI / 2),
  ]), mats.tinted));
  wrist.add(tool);
  const grip = new THREE.Object3D();
  grip.position.x = D6;
  grip.rotation.z = Math.PI / 2; // the held part stays level
  tool.add(grip);

  // Table, trays, parts --------------------------------------------------------
  group.add(box(4.3, 0.09, 1.25, mats.paint, 0, TOP - 0.045, 1.02, 0.02));
  const legs = [];
  for (const x of [-1.95, 1.95]) for (const z of [0.5, 1.54]) legs.push(part(rbox(0.1, TOP - 0.09, 0.1), 0xc6cbce, x, (TOP - 0.09) / 2, z));
  group.add(mesh(merge(legs), mats.tintedMetal));
  const slots = [];
  for (const side of [-1, 1]) {
    const cx = side * 1.2;
    group.add(box(1.42, 0.05, 0.94, side < 0 ? mats.blue : mats.dark, cx, TOP + 0.025, 1.0, 0.02));
    for (let j = 0; j < 2; j++) {
      for (let i = 0; i < 3; i++) {
        const s = { side, x: cx + (i - 1) * 0.455, z: 1.0 + (j - 0.5) * 0.44, item: null };
        const nest = mesh(new THREE.RingGeometry(0.17, 0.215, 48), new THREE.MeshStandardMaterial({ color: side < 0 ? 0x1c3bbd : 0x3a424b, roughness: 0.7 }), s.x, TOP + 0.052, s.z);
        nest.rotation.x = -Math.PI / 2;
        nest.castShadow = false;
        group.add(nest);
        slots.push(s);
      }
    }
  }
  const flange = flangeGeometry();
  for (const s of slots) {
    if (s.side > 0) continue;
    const m = mesh(flange, mats.steel, s.x, TOP + 0.05, s.z);
    m.scale.setScalar(PART);
    m.rotation.y = Math.random() * TAU;
    group.add(m);
    s.item = m;
  }

  // Safety fence and controller -------------------------------------------------
  const fence = [];
  for (let i = 0; i <= 4; i++) fence.push(part(rbox(0.07, 1.9, 0.07), COLORS.yellow, -2.9 + i * 1.45, 0.95, -1.75));
  for (const y of [0.12, 1.86]) fence.push(part(rbox(5.8, 0.05, 0.05), COLORS.yellow, 0, y, -1.75));
  group.add(mesh(merge(fence), mats.tinted));
  const wires = [];
  for (let i = 0; i <= 58; i++) wires.push(-2.9 + i * 0.1, 0.12, -1.75, -2.9 + i * 0.1, 1.86, -1.75);
  for (let i = 0; i <= 17; i++) wires.push(-2.9, 0.14 + i * 0.1, -1.75, 2.9, 0.14 + i * 0.1, -1.75);
  const net = new THREE.BufferGeometry();
  net.setAttribute('position', new THREE.Float32BufferAttribute(wires, 3));
  group.add(new THREE.LineSegments(net, new THREE.LineBasicMaterial({ color: 0x3b434b, transparent: true, opacity: 0.4 })));
  const cabinet = box(0.72, 1.3, 0.5, mats.paint, 2.3, 0.65, -1.15, 0.03);
  const lampMaterial = new THREE.MeshBasicMaterial({ color: 0x2bdc88, toneMapped: false });
  group.add(cabinet, box(0.4, 0.26, 0.02, mats.glass, 2.3, 1.02, -0.895, 0.01), cyl(0.035, 0.03, lampMaterial, 2.05, 1.32, -1.0));

  // Motion ---------------------------------------------------------------------
  const pos = new THREE.Vector3(0, HOVER, 0.95);
  const goal = pos.clone();
  let yaw = 0;
  let held = null;
  let direction = -1; // side to empty
  let plan = [];
  let leg = null;
  let manual = false;
  let press = 0;
  let pressing = false;
  let angles = solve(new THREE.Vector3(0.9, 1, 0.9));

  function attach(slot) {
    held = slot.item;
    slot.item = null;
    group.updateMatrixWorld(true);
    grip.attach(held);
    held.position.set(0, -0.18 * PART, 0);
    held.rotation.x = held.rotation.z = 0;
  }
  function detach(slot) {
    group.updateMatrixWorld(true);
    group.attach(held);
    held.position.set(slot.x, TOP + 0.05, slot.z);
    held.rotation.x = held.rotation.z = 0;
    slot.item = held;
    held = null;
  }
  const at = (s, y) => new THREE.Vector3(s.x, y, s.z);

  function nextJob() {
    if (held) {
      const free = slots.find((s) => !s.item);
      return [{ to: at(free, HOVER) }, { to: at(free, GRIP) }, { act: () => detach(free) }, { to: at(free, HOVER) }];
    }
    let from = slots.filter((s) => s.side === direction && s.item)[0];
    if (!from) {
      direction *= -1;
      from = slots.filter((s) => s.side === direction && s.item)[0];
    }
    const to = slots.find((s) => s.side === -direction && !s.item);
    return [
      { to: at(from, HOVER) }, { to: at(from, GRIP) }, { act: () => attach(from) }, { to: at(from, HOVER) },
      { to: at(to, HOVER), turn: 0.7 * direction }, { to: at(to, GRIP) }, { act: () => detach(to) }, { to: at(to, HOVER) },
    ];
  }

  function auto(dt) {
    while (!leg) {
      if (!plan.length) plan = nextJob();
      const step = plan.shift();
      if (step.act) {
        step.act();
        leg = { from: pos.clone(), to: pos.clone(), t: 0, time: 0.16, y0: yaw, y1: yaw };
        break;
      }
      const flat = Math.hypot(step.to.x - pos.x, step.to.z - pos.z);
      const d = pos.distanceTo(step.to);
      if (d < 0.01) continue;
      leg = { from: pos.clone(), to: step.to, t: 0, time: 0.28 + d * (flat > 0.1 ? 0.42 : 0.62), arc: flat > 1.2, y0: yaw, y1: step.turn ?? (flat > 0.1 ? 0 : yaw) };
    }
    leg.t += dt / leg.time;
    const k = smooth(leg.t);
    if (leg.arc) {
      // Swing around the base instead of cutting through it.
      const f = leg.from;
      const g = leg.to;
      const base = arm.position;
      const a0 = Math.atan2(f.x - base.x, f.z - base.z);
      const a1 = Math.atan2(g.x - base.x, g.z - base.z);
      const r0 = Math.hypot(f.x - base.x, f.z - base.z);
      const r1 = Math.hypot(g.x - base.x, g.z - base.z);
      const a = lerp(a0, a1, k);
      const r = lerp(r0, r1, k);
      pos.set(base.x + Math.sin(a) * r, lerp(f.y, g.y, k) + Math.sin(k * Math.PI) * 0.14, base.z + Math.cos(a) * r);
    } else pos.lerpVectors(leg.from, leg.to, k);
    yaw = lerp(leg.y0, leg.y1, k);
    if (leg.t >= 1) leg = null;
  }

  function drive(dt) {
    if (pressing) {
      press = Math.min(1, press + dt * 3.4);
      if (press >= 1) {
        pressing = false;
        const near = slots
          .filter((s) => (held ? !s.item : s.item))
          .sort((a, b) => Math.hypot(a.x - pos.x, a.z - pos.z) - Math.hypot(b.x - pos.x, b.z - pos.z))[0];
        if (near && Math.hypot(near.x - pos.x, near.z - pos.z) < 0.27) held ? detach(near) : attach(near);
      }
    } else press = Math.max(0, press - dt * 2.8);
    pos.x = damp(pos.x, goal.x, 8, dt);
    pos.z = damp(pos.z, goal.z, 8, dt);
    pos.y = damp(pos.y, lerp(HOVER, GRIP, smooth(press)), 16, dt);
    yaw = damp(yaw, 0, 5, dt);
  }

  const local = new THREE.Vector3();
  function update(dt) {
    if (manual) drive(dt);
    else auto(dt);
    local.copy(pos).sub(arm.position);
    angles = solve(local, yaw);
    waist.rotation.y = angles.q1;
    shoulder.rotation.z = angles.upper;
    elbow.rotation.z = angles.elbow;
    wrist.rotation.z = angles.wrist;
    tool.rotation.x = -angles.spin;
    lampMaterial.color.setHex(manual ? 0xffb020 : 0x2bdc88);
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
      const x = clamp(p.x, -1.72, 1.72);
      const z = clamp(p.z, 0.62, 1.4);
      goal.set(x, HOVER, z);
    },
    press() {
      if (manual) pressing = true;
    },
    setManual(on) {
      manual = on;
      goal.copy(pos);
      press = 0;
      pressing = false;
      plan = [];
      leg = null;
    },
    get manual() {
      return manual;
    },
    get holding() {
      return Boolean(held);
    },
  };
}
