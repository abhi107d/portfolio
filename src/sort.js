// Grain sorter: grains slide down a chute and fall past a line-scan camera. The picture
// grows line by line, vision.js finds each grain in it, and air nozzles blow out the bad ones.
import * as THREE from 'three';
import { TAU, COLORS, Model, S, canvasTexture, clamp, mesh, plate, rod, seeded, surf, tone, turned } from './kit.js';
import { bar, crate, foot, panelScreen, stackLight, visionCamera } from './things.js';
import { createStripReader, judgeGrain } from './vision.js';

export const PIXELS = 240; // camera pixels across the stream
const HALF = 0.56; // half the width of the stream
const PITCH = (2 * HALF) / PIXELS;
const ROW = 1 / 240; // seconds between two camera lines
const G = 2.2; // gravity of the slowed-down scene
export const NOZZLES = 24;
const SCAN_Y = 1.62;
const EJECT_Y = 1.3;
const BACK = [24, 58, 128];
const TRAY = { x0: -1.42, x1: -0.66, y: 3.05, speed: 0.46 };
const CHUTE = { x0: -0.64, y0: 2.98, x1: -0.16, y1: 1.96, v: 0.35, a: 1.9 };
const run = Math.hypot(CHUTE.x1 - CHUTE.x0, CHUTE.y1 - CHUTE.y0);
const dir = { x: (CHUTE.x1 - CHUTE.x0) / run, y: (CHUTE.y1 - CHUTE.y0) / run };
const exit = Math.sqrt(CHUTE.v ** 2 + 2 * CHUTE.a * run); // speed at the end of the chute
/** Time to fall from the end of the chute to height `y`, and the speed there. */
const fall = (y) => {
  const vy = -dir.y * exit;
  const speed = Math.sqrt(vy * vy + 2 * G * (CHUTE.y1 - y));
  return { t: (speed - vy) / G, speed };
};
const atScan = fall(SCAN_Y);
const atEject = fall(EJECT_Y);
const DELAY = atEject.t - atScan.t;
const SPLIT_X = 0.66;
/** One groove in the chute for every nozzle, so grains do not touch in the picture. */
const laneZ = (n) => -HALF + ((n + 0.5) / NOZZLES) * 2 * HALF;

export const KINDS = {
  good: { long: 0.043, wide: 0.0155, color: [240, 231, 206] },
  dark: { long: 0.042, wide: 0.0155, color: [122, 82, 44] },
  broken: { long: 0.019, wide: 0.0145, color: [238, 229, 204] },
  stone: { long: 0.026, wide: 0.021, color: [128, 128, 124] },
};
/** Picture area of a whole grain, in pixels. */
export const GRAIN_AREA = (Math.PI * KINDS.good.long * KINDS.good.wide) / (PITCH * atScan.speed * ROW);

/** Camera line at the scan height: every grain that crosses it leaves a run of pixels. */
export function scanRow(grains, row) {
  for (let x = 0; x < PIXELS; x++) row.set(BACK, x * 3);
  for (const g of grains) {
    const h = SCAN_Y - g.y;
    if (Math.abs(h) > 0.05) continue;
    // Cut the tilted ellipse with the line z = zc + s at height h.
    const k = KINDS[g.kind];
    const [c, s] = [Math.cos(g.tilt), Math.sin(g.tilt)];
    const A = (s / k.long) ** 2 + (c / k.wide) ** 2;
    const B = 2 * h * c * s * (1 / k.long ** 2 - 1 / k.wide ** 2);
    const C = h * h * ((c / k.long) ** 2 + (s / k.wide) ** 2) - 1;
    const D = B * B - 4 * A * C;
    if (D <= 0) continue;
    const mid = g.z - B / (2 * A);
    const half = Math.sqrt(D) / (2 * A);
    const x0 = Math.max(0, Math.ceil((mid - half + HALF) / PITCH - 0.5));
    const x1 = Math.min(PIXELS - 1, Math.floor((mid + half + HALF) / PITCH - 0.5));
    for (let x = x0; x <= x1; x++) {
      const round = 0.86 + 0.14 * Math.sqrt(Math.max(0, 1 - (((x + 0.5) * PITCH - HALF - mid) / half) ** 2));
      for (let i = 0; i < 3; i++) row[x * 3 + i] = clamp(k.color[i] * g.shade * round, 0, 255);
    }
  }
}

/** The machine without its pictures: grains, camera line, decisions and valves. */
export function createStream({ rate = 115, seed = 5, onDecision = () => {}, onRow = () => {} } = {}) {
  const random = seeded(seed);
  const grains = [];
  const row = new Uint8Array(PIXELS * 3);
  const valves = new Float32Array(NOZZLES); // time each valve stays open
  const queue = [];
  const waiting = [];
  const lately = Array(NOZZLES).fill(-1);
  const count = { checked: 0, removed: 0, lost: 0, missed: 0 };
  let clock = 0;
  let line = 0;
  let feed = 0;

  const read = createStripReader({
    width: PIXELS,
    back: BACK,
    onObject(o) {
      const verdict = judgeGrain(o, GRAIN_AREA);
      if (verdict.reason === 'Dust') return;
      count.checked += Math.max(1, Math.round(o.area / GRAIN_AREA));
      if (!verdict.ok) {
        // The PLC gets the nozzle and the moment to open it.
        const nozzle = clamp(Math.floor((verdict.x / PIXELS) * NOZZLES), 0, NOZZLES - 1);
        const long = ((o.y1 - o.y0) * ROW) / 2;
        const at = (verdict.y + 0.5) * ROW + DELAY - long * 0.8 - 0.012;
        const side = (verdict.x / PIXELS) * NOZZLES - nozzle;
        const near = side < 0.22 ? nozzle - 1 : side > 0.78 ? nozzle + 1 : nozzle;
        for (const n of new Set([nozzle, clamp(near, 0, NOZZLES - 1)])) queue.push({ n, at, open: long * 1.6 + 0.024 });
        verdict.nozzle = nozzle + 1;
      }
      onDecision(o, verdict);
    },
  });

  function add(kind) {
    // The feeder spreads the grains: a lane takes the next one only when it is free again.
    let lane = Math.floor(random() * NOZZLES);
    for (let i = 0; i < NOZZLES && clock - lately[lane] < 0.15; i++) lane = (lane + 7) % NOZZLES;
    lately[lane] = clock;
    grains.push({
      kind, state: 'tray', shade: 0.95 + random() * 0.07, tilt: (random() - 0.5) * 0.5, spin: 0, roll: random() * TAU,
      x: TRAY.x0, y: TRAY.y + random() * 0.03, z: laneZ(lane) + (random() - 0.5) * 0.005, vx: 0, vy: 0, vz: 0, blown: false,
      speed: 0.97 + random() * 0.06,
    });
  }

  function step() {
    clock += ROW;
    feed += rate * ROW;
    while (feed >= 1) {
      feed--;
      const r = random();
      add(waiting.length && r < 0.4 ? waiting.pop() : r > 0.985 ? 'dark' : r > 0.975 ? 'broken' : r > 0.97 ? 'stone' : 'good');
    }
    for (let i = queue.length - 1; i >= 0; i--) {
      if (clock < queue[i].at) continue;
      valves[queue[i].n] = Math.max(valves[queue[i].n], queue[i].open);
      queue.splice(i, 1);
    }
    for (const g of grains) {
      if (g.state === 'tray') {
        g.x += TRAY.speed * g.speed * ROW;
        if (g.x > TRAY.x1) Object.assign(g, { state: 'chute', s: 0, v: CHUTE.v });
      } else if (g.state === 'chute') {
        g.v += CHUTE.a * ROW;
        g.s += g.v * ROW;
        g.x = CHUTE.x0 + dir.x * g.s;
        g.y = CHUTE.y0 + dir.y * g.s;
        if (g.s >= run) Object.assign(g, { state: 'fall', vx: dir.x * exit * (0.98 + random() * 0.04), vy: dir.y * exit });
      } else if (g.state === 'fall') {
        g.vy -= G * ROW;
        g.x += g.vx * ROW;
        g.y += g.vy * ROW;
        g.z += g.vz * ROW;
        g.roll += g.spin * ROW;
        if (!g.blown && Math.abs(g.y - EJECT_Y) < 0.02) {
          const n = Math.floor(((g.z + HALF) / (2 * HALF)) * NOZZLES);
          if (valves[n] > 0) {
            g.blown = true;
            g.vx += 2.2 + random() * 0.5;
            g.vz = (random() - 0.5) * 0.3;
            g.spin = 14;
            count.removed++;
            if (g.kind === 'good') count.lost++;
          }
        }
        if (g.x > 1.24) {
          g.x = 1.24;
          g.vx = -0.15 * Math.abs(g.vx);
        }
        if (g.y < 0.5) {
          g.state = 'landed';
          if (g.kind !== 'good' && !g.blown) count.missed++;
        }
      }
    }
    for (let n = 0; n < NOZZLES; n++) valves[n] = Math.max(0, valves[n] - ROW);
    scanRow(grains, row);
    onRow(row, line++);
    read(row);
  }
  return {
    grains, valves, count, step,
    /** Mix a handful of bad grains into the feed. */
    drop: (kind, n = 14) => waiting.push(...Array(n).fill(kind)),
    /** Take away landed grains, handing each to `fn`. */
    collect(fn) {
      for (let i = grains.length - 1; i >= 0; i--) {
        if (grains[i].state !== 'landed') continue;
        fn(grains[i]);
        grains[i] = grains.at(-1);
        grains.pop();
      }
    },
  };
}

const MOVING = 620;
const RESTING = 1500;

/** Four sheets folded into a funnel. `low` and `high` are [width, depth] at its two ends. */
function funnel(m, surface, low, high, h, x, y, z) {
  for (const s of [-1, 1]) {
    for (const k of [0, 1]) {
      const lean = (high[1 - k] - low[1 - k]) / 2;
      const up = Math.hypot(h, lean);
      const a = Math.atan2(lean, h);
      const [u, v] = [low[k] / 2, high[k] / 2];
      const g = plate(new THREE.Shape([[-u, 0], [u, 0], [v, up], [-v, up]].map((p) => new THREE.Vector2(...p))), 0.012, 0.002, 2);
      if (k) m.put(g.rotateY(Math.PI / 2), surface, x + (s * low[0]) / 2, y, z, 0, 0, -s * a);
      else m.put(g, surface, x, y, z + (s * low[1]) / 2, s * a);
    }
  }
}

export function createSort() {
  const group = new THREE.Group();
  const scanX = CHUTE.x1 + dir.x * exit * atScan.t;
  const ejectX = CHUTE.x1 + dir.x * exit * atEject.t;
  const shell = surf(0xd0d5d4, 0, 0.42, 0.35);
  const inner = surf(0x39424b, 0, 0.5, 0.3);

  // Cabinet, left open at the front and on the right --------------------------------------
  const body = new Model();
  for (const [x, z] of [[-1.51, -0.79], [1.51, -0.79], [-1.51, 0.77]]) {
    body.box(shell, 0.1, 3.16, 0.1, x, 1.68, z, 0.01);
    foot(body, x, z, 0.1);
  }
  foot(body, 1.51, 0.77, 0.1);
  body.box(shell, 2.92, 0.1, 0.1, 0, 0.15, -0.79, 0.01).box(shell, 3.12, 0.1, 0.1, 0, 0.15, 0.77, 0.01);
  for (const x of [-1.51, 1.51]) body.box(shell, 0.1, 0.1, 1.46, x, 0.15, -0.01, 0.01);
  body.box(inner, 2.92, 2.3, 0.02, 0, 2.08, -0.79, 0.004).box(shell, 2.94, 3.0, 0.02, 0, 1.68, -0.825, 0.004).box(shell, 2.92, 0.72, 0.02, 0, 0.56, -0.79, 0.004);
  body.box(shell, 0.02, 3.0, 1.46, -1.545, 1.68, -0.01, 0.004).box(inner, 0.02, 2.96, 1.46, -1.47, 1.7, -0.01, 0.004);
  body.box(S.black, 3.12, 0.02, 1.66, 0, 3.265, -0.01, 0.004).box(shell, 3.26, 0.11, 1.8, 0, 3.33, -0.01, 0.016);
  body.box(S.blue, 3.262, 0.036, 1.802, 0, 3.33, -0.01, 0.002);
  for (const [x, z] of [[-1.5, 0.78], [1.5, 0.78], [1.5, -0.8]]) body.put(turned([[0.05, 0], [0.05, 0.012], [0.03, 0.02], [0, 0.02]], 24), S.black, x, 3.385, z);
  // Lower left: the closed cabinet with the computer in it
  body.box(shell, 1.16, 0.86, 1.36, -0.88, 0.66, -0.04, 0.012).box(shell, 1.08, 0.78, 0.02, -0.88, 0.66, 0.648, 0.006).box(S.black, 1.18, 0.02, 1.38, -0.88, 1.1, -0.04, 0.005);
  for (let i = 0; i < 9; i++) {
    body.box(S.black, 0.36, 0.012, 0.004, -0.62, 0.4 + i * 0.026, 0.659, 0.001);
    body.box(S.black, 0.004, 0.012, 0.5, -0.299, 0.4 + i * 0.026, 0.2, 0.001);
  }
  body.box(S.black, 0.03, 0.14, 0.03, -0.42, 0.78, 0.67, 0.008).box(S.yellow, 0.09, 0.09, 0.003, -1.2, 0.88, 0.6595, 0.001);

  // Electrics and air on the back wall --------------------------------------------------------
  const wall = -0.78;
  const duct = tone(S.grey, 0x7d858b);
  const trunk = (w, h, x, y) => {
    body.box(duct, w, h, 0.075, x, y, wall + 0.0375, 0.005);
    const n = Math.round(Math.max(w, h) / 0.045);
    for (let i = 0; i < n; i++) {
      const t = ((i + 0.5) / n - 0.5) * Math.max(w, h);
      if (w > h) body.put(new THREE.PlaneGeometry(0.014, h * 0.6), S.hole, x + t, y, wall + 0.076);
      else body.put(new THREE.PlaneGeometry(w * 0.6, 0.014), S.hole, x, y + t, wall + 0.076);
    }
  };
  trunk(1.3, 0.08, 0.76, 3.1);
  trunk(1.3, 0.08, 0.76, 2.6);
  trunk(0.08, 1.02, 0.07, 2.63);
  trunk(1.3, 0.08, 0.76, 2.16);
  body.box(S.steel, 1.22, 0.036, 0.012, 0.76, 2.85, wall + 0.01, 0.003).box(S.steel, 1.22, 0.036, 0.012, 0.76, 2.38, wall + 0.01, 0.003);
  let at = 0.2;
  [[0.13, 0x2a3036], [0.17, 0x2a3036], [0.075, 0xb9bfc2], [0.075, 0xb9bfc2], [0.075, 0xb9bfc2], [0.075, 0xb9bfc2], [0.12, 0x2f4a74], [0.09, 0x2a3036], [0.09, 0xc9cccb]].forEach(([w, color], i) => {
    const x = at + w / 2;
    body.box(surf(color, 0, 0.45, 0.4), w - 0.006, 0.27, 0.16, x, 2.85, wall + 0.09, 0.006).box(S.black, w * 0.7, 0.07, 0.01, x, 2.765, wall + 0.172, 0.002);
    for (let k = 0; k < 4; k++) if ((i * 3 + k) % 5) body.glow(new THREE.PlaneGeometry(0.012, 0.009), k === 3 && i === 1 ? 0xffa526 : 0x2dff96, 1.8, x - w * 0.24, 2.95 - k * 0.022, wall + 0.1712);
    at += w;
  });
  for (let i = 0; i < 9; i++) body.box(S.white, 0.052, 0.17, 0.13, 0.22 + i * 0.056, 2.38, wall + 0.075, 0.005).box(i === 4 ? S.red : S.black, 0.022, 0.042, 0.03, 0.22 + i * 0.056, 2.395, wall + 0.15, 0.004);
  for (let i = 0; i < 20; i++) body.box([S.grey, S.grey, S.blue, S.grey, tone(S.yellow, 0x8fae2c)][i % 5], 0.021, 0.12, 0.09, 0.84 + i * 0.0225, 2.38, wall + 0.055, 0.003);
  // Filter and pressure regulator with its gauge
  const air = [1.16, 1.86];
  body.box(S.black, 0.24, 0.11, 0.11, air[0], air[1], wall + 0.1, 0.012).rod(S.charcoal, 0.042, 0.09, air[0] - 0.055, air[1] + 0.09, wall + 0.1, 'y', 24);
  body.pane(new THREE.CapsuleGeometry(0.043, 0.11, 6, 20), air[0] + 0.06, air[1] - 0.11, wall + 0.1);
  body.put(turned([[0.062, 0], [0.062, 0.028], [0.056, 0.032], [0.053, 0.026], [0, 0.026]], 36), S.chrome, air[0] - 0.055, air[1], wall + 0.155, Math.PI / 2);
  body.put(new THREE.CircleGeometry(0.053, 30), S.white, air[0] - 0.055, air[1], wall + 0.1815).box(S.red, 0.006, 0.05, 0.002, air[0] - 0.04, air[1] + 0.012, wall + 0.183, 0.0005);
  const tube = surf(0x2a63d4, 0, 0.32);
  body.hose(tube, [[air[0] - 0.12, air[1], wall + 0.1], [0.86, 1.84, -0.64], [0.55, 1.6, -0.68], [0.1, 1.36, -0.72], [ejectX - 0.16, EJECT_Y, -0.68], [ejectX - 0.16, EJECT_Y, -0.6]], 0.018);
  body.hose(S.black, [[0.07, 2.12, wall + 0.06], [0.06, 1.8, -0.7], [-0.02, 1.5, -0.66], [ejectX - 0.27, EJECT_Y + 0.05, -0.6]], 0.02);
  body.hose(tube, [[air[0] + 0.12, air[1], wall + 0.1], [1.4, 1.85, -0.7], [1.43, 1.5, -0.7], [1.43, 0.3, -0.72]], 0.018);
  group.add(body.mesh());
  const signal = stackLight([0x17e884, 0xffa51f], 0.13);
  signal.group.position.set(1.36, 3.385, -0.55);
  signal.set(0, 1.7);
  signal.set(1, 0);
  group.add(signal.group);

  // Hopper, and the vibrating feeder under it ---------------------------------------------
  const steel = surf(0xd3d7da, 0.62, 0.36, 0.1, 0.5);
  const hopper = new Model();
  funnel(hopper, steel, [0.5, 1.12], [1.08, 1.5], 0.5, -1.12, 3.54, 0);
  funnel(hopper, steel, [0.5, 1.12], [0.5, 1.12], 0.36, -1.12, 3.18, 0);
  hopper.box(steel, 0.66, 0.014, 1.28, -1.12, 3.392, 0, 0.003);
  for (const k of [-1, 1]) {
    hopper.box(steel, 1.18, 0.012, 0.05, -1.12, 4.045, k * 0.77, 0.003).box(steel, 0.05, 0.012, 1.58, -1.12 + k * 0.565, 4.045, 0, 0.003);
    for (const x of [-0.3, 0.3]) for (const z of [-0.62, 0.62]) if (k > 0) hopper.screw(-1.12 + x, 3.399, z, 'y', 0.016, S.steel);
  }
  group.add(hopper.mesh());
  const base = new Model();
  bar(base, 0.08, 1.5, -1.05, 2.6, -0.02, 'z');
  base.box(tone(S.blue, 0x35557f), 0.56, 0.08, 0.66, -1.05, 2.68, 0, 0.014).box(S.charcoal, 0.2, 0.16, 0.24, -1.05, 2.8, 0, 0.012).rod(S.copper, 0.085, 0.09, -1.05, 2.9, 0, 'y', 28).rod(S.steel, 0.04, 0.12, -1.05, 2.93, 0, 'y', 20);
  for (const x of [-0.22, 0.22]) for (const z of [-0.24, 0.24]) base.put(new THREE.BoxGeometry(0.014, 0.32, 0.1), S.black, -1.05 + x, 2.86, z, 0, 0, 0.16).screw(-1.05 + x + 0.03, 2.74, z, 'x', 0.014, S.steel);
  group.add(base.mesh());
  const trough = new Model();
  trough.box(steel, 0.8, 0.014, 1.2, -1.05, TRAY.y - 0.022, 0, 0.003).box(S.charcoal, 0.56, 0.03, 0.62, -1.05, TRAY.y - 0.045, 0, 0.006).box(steel, 0.012, 0.13, 1.2, -1.444, TRAY.y + 0.035, 0, 0.003);
  for (const z of [-0.6, 0.6]) trough.box(steel, 0.8, 0.13, 0.012, -1.05, TRAY.y + 0.035, z, 0.003).box(steel, 0.8, 0.012, 0.04, -1.05, TRAY.y + 0.1, z * 1.03, 0.003);
  const tray = trough.mesh();
  group.add(tray);

  // Chute with one groove per lane -------------------------------------------------------
  const slope = new THREE.Group();
  const slide = new Model();
  slide.box(steel, 0.016, run + 0.05, 1.18, 0.006, 0, 0, 0.003).box(S.charcoal, 0.03, run * 0.8, 1.0, -0.018, 0, 0, 0.004);
  for (let i = 0; i <= NOZZLES; i++) slide.box(steel, 0.03, run + 0.04, 0.007, 0.022, 0, laneZ(i - 0.5), 0.002);
  for (const z of [-0.6, 0.6]) {
    slide.box(S.charcoal, 0.09, run + 0.06, 0.022, 0.014, 0, z, 0.005);
    for (const y of [-0.42, 0, 0.42]) slide.screw(0.014, y, z + Math.sign(z) * 0.011, z > 0 ? 'z' : '-z', 0.014, S.steel);
  }
  bar(slide, 0.08, 1.44, -0.08, 0.06, -0.06, 'z');
  slope.add(slide.mesh());
  slope.position.set((CHUTE.x0 + CHUTE.x1) / 2 - 0.045, (CHUTE.y0 + CHUTE.y1) / 2 - 0.02, 0);
  slope.rotation.z = Math.atan2(CHUTE.x1 - CHUTE.x0, -(CHUTE.y1 - CHUTE.y0));
  group.add(slope);

  // Cameras, light bars and the blue plates behind the falling grain ------------------------
  const optics = new Model();
  const away = 0.93;
  const over = 0.16; // the cameras look down a little, past the other side's plate
  const camera = visionCamera({ accent: 0x2c55ff }).scale(0.8);
  const lean = Math.atan2(over, away);
  for (const k of [-1, 1]) {
    const [x, y] = [scanX + k * away, SCAN_Y + over];
    optics.add(camera, x, y, 0, 0, 0, k * (lean - Math.PI / 2));
    bar(optics, 0.08, 0.98, x + k * 0.33, y - 0.115, -0.3, 'z');
    optics.box(S.charcoal, 0.2, 0.02, 0.16, x + k * 0.33, y - 0.066, 0, 0.004);
    for (const h of [0.21, -0.2]) {
      const lx = scanX + k * 0.33;
      bar(optics, 0.062, 1.42, lx, SCAN_Y + h, -0.06, 'z', S.charcoal);
      optics.box(S.alu, 0.05, 0.05, 1.2, lx - k * 0.05, SCAN_Y + h, 0, 0.006).glow(new THREE.BoxGeometry(0.004, 0.034, 1.16), 0xf4f7ff, 3.4, lx - k * 0.076, SCAN_Y + h, 0);
    }
    optics.box(S.black, 0.02, 0.12, 1.24, scanX + k * 0.4, SCAN_Y - 0.075, 0, 0.004).glow(new THREE.BoxGeometry(0.004, 0.1, 1.2), 0x1c4596, 1.5, scanX + k * 0.388, SCAN_Y - 0.075, 0);
    // The thin plane each camera looks through.
    const fan = new THREE.BufferGeometry();
    fan.setAttribute('position', new THREE.Float32BufferAttribute([x, y, 0, scanX, SCAN_Y, -HALF, scanX, SCAN_Y, HALF], 3));
    fan.setAttribute('color', new THREE.Float32BufferAttribute([0.16, 0.3, 1, 0.03, 0.07, 0.3, 0.03, 0.07, 0.3], 3));
    group.add(new THREE.Mesh(fan, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })));
  }
  const scanLine = mesh(new THREE.BoxGeometry(0.005, 0.005, HALF * 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 0.75, 4), transparent: true, opacity: 0.85 }), scanX, SCAN_Y, 0);
  scanLine.castShadow = false;
  group.add(scanLine);

  // Row of air valves with their nozzles ---------------------------------------------------
  const vx = ejectX - 0.16;
  optics.box(S.alu, 0.09, 0.09, 1.24, vx, EJECT_Y, 0, 0.006).box(S.charcoal, 0.03, 0.12, 1.2, vx - 0.2, EJECT_Y - 0.01, 0, 0.005);
  bar(optics, 0.08, 1.46, vx - 0.16, EJECT_Y - 0.1, -0.03, 'z');
  const nozzle = turned([[0.014, 0], [0.014, 0.02], [0.0095, 0.024], [0.0095, 0.05], [0.005, 0.06], [0, 0.06]], 12);
  for (let n = 0; n < NOZZLES; n++) {
    const z = laneZ(n);
    optics.put(nozzle, S.brass, vx + 0.045, EJECT_Y, z, 0, 0, -Math.PI / 2);
    optics.box(S.black, 0.11, 0.064, 0.038, vx - 0.102, EJECT_Y + 0.012, z, 0.004).box(S.steel, 0.02, 0.05, 0.03, vx - 0.166, EJECT_Y + 0.012, z, 0.003).screw(vx, EJECT_Y + 0.045, z, 'y', 0.007, S.steel);
  }
  group.add(optics.mesh());
  const lamps = new THREE.InstancedMesh(new THREE.BoxGeometry(0.034, 0.006, 0.02), new THREE.MeshBasicMaterial(), NOZZLES);
  const cone = new THREE.ConeGeometry(0.06, 0.5, 14, 6, true).rotateZ(Math.PI / 2).translate(0.25, 0, 0);
  const fade = new Float32Array(cone.attributes.position.count * 3);
  for (let i = 0; i < fade.length; i++) fade[i] = (1 - cone.attributes.position.getX((i / 3) | 0) / 0.5) ** 1.6 * [0.75, 0.9, 1][i % 3];
  cone.setAttribute('color', new THREE.BufferAttribute(fade, 3));
  const jets = new THREE.InstancedMesh(cone, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }), NOZZLES);
  const m4 = new THREE.Matrix4();
  for (let n = 0; n < NOZZLES; n++) lamps.setMatrixAt(n, m4.makeTranslation(vx - 0.09, EJECT_Y + 0.0465, laneZ(n)));
  lamps.frustumCulled = jets.frustumCulled = false;
  group.add(lamps, jets);
  const lit = Array(NOZZLES).fill(0);

  // Sheets that part the good stream from the bad one, and the crates ---------------------------
  const guides = new Model();
  const sheet = (h, x, y, tilt) => guides.put(new THREE.BoxGeometry(0.012, h, 1.28), steel, x, y, 0, 0, 0, tilt);
  sheet(0.4, SPLIT_X, 0.79, 0);
  guides.rod(steel, 0.012, 1.28, SPLIT_X, 0.99, 0, 'z', 14);
  sheet(0.46, -0.1, 0.8, 0.12);
  sheet(0.34, 1.35, 0.77, -0.06);
  guides.box(steel, 1.5, 0.52, 0.012, 0.6, 0.85, -0.645, 0.003);
  for (const x of [SPLIT_X, 1.36, -0.13]) guides.box(S.charcoal, 0.05, 0.05, 0.14, x, 0.72, -0.71, 0.006);
  group.add(guides.mesh());

  const heapMaterial = (tones, seed) => {
    const t = canvasTexture(512, 512, (g) => {
      const random = seeded(seed);
      g.fillStyle = '#6b5a38';
      g.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 6400; i++) {
        g.save();
        g.translate(random() * 512, random() * 512);
        g.rotate(random() * TAU);
        g.fillStyle = 'rgb(50 38 18 / 0.4)';
        g.beginPath();
        g.ellipse(1.5, 2.2, 10, 4.4, 0, 0, TAU);
        g.fill();
        g.fillStyle = tones[(random() * tones.length) | 0];
        g.beginPath();
        g.ellipse(0, 0, 9, 3.4, 0, 0, TAU);
        g.fill();
        g.restore();
      }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 1.5, roughness: 0.7 });
  };
  const cream = heapMaterial(['#d9cda9', '#e2d6b6', '#cdbf98', '#e8dfc4'], 3);
  const mixed = heapMaterial(['#6d4826', '#7c7c78', '#d9cda9', '#533619', '#95683d'], 4);
  const heap = (w, d, h, material, x, y, z) => {
    const g = new THREE.SphereGeometry(1, 40, 14, 0, TAU, 0, Math.PI / 2);
    // Square the footprint so the heap fills its box.
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [a, b] = [p.getX(i), p.getZ(i)];
      const k = Math.hypot(a, b) / Math.max(Math.abs(a), Math.abs(b), 1e-6);
      p.setXYZ(i, (a * k * w) / 2, (1 - Math.hypot(a, b) ** 2) * h, (b * k * d) / 2);
    }
    g.computeVertexNormals();
    const uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) * 1.1, p.getZ(i) * 1.1);
    group.add(mesh(g, material, x, y, z));
  };
  heap(0.96, 1.4, 0.24, cream, -1.12, 3.9, 0);
  const FILL = 0.3;
  const RISE = 0.15;
  const bins = [
    { x: 0.27, w: 0.72, color: COLORS.blue, heap: cream },
    { x: 1.02, w: 0.68, color: COLORS.ng, heap: mixed },
  ].map((b) => {
    const c = crate(b.color, b.w, 1.3, 0.52);
    c.position.set(b.x, 0, 0);
    group.add(c);
    heap(b.w - 0.09, 1.2, RISE, b.heap, b.x, FILL, 0);
    return b;
  });

  // The picture as it scrolls past: newest line at the top --------------------------------
  const ROWS = PIXELS;
  const view = document.createElement('canvas');
  view.width = view.height = PIXELS * 2;
  const g2 = view.getContext('2d', { willReadFrequently: true });
  const strip = document.createElement('canvas');
  strip.width = PIXELS;
  strip.height = ROWS;
  const stripContext = strip.getContext('2d', { willReadFrequently: true });
  const film = stripContext.createImageData(PIXELS, ROWS);
  for (let i = 0; i < film.data.length; i += 4) film.data.set([...BACK, 255], i);
  let lines = 0;
  const boxes = [];
  const listeners = [];
  let last = null;

  const stream = createStream({
    onRow(row, line) {
      lines = line + 1;
      const d = film.data;
      const from = (line % ROWS) * PIXELS * 4;
      for (let x = 0; x < PIXELS; x++) {
        d[from + x * 4] = row[x * 3];
        d[from + x * 4 + 1] = row[x * 3 + 1];
        d[from + x * 4 + 2] = row[x * 3 + 2];
      }
    },
    onDecision(o, verdict) {
      if (!verdict.ok) {
        boxes.push(o);
        last = verdict;
      }
    },
  });

  function draw() {
    stripContext.putImageData(film, 0, 0);
    const head = lines % ROWS;
    // Row `lines - 1` is the newest. Draw the ring upside down in two pieces.
    g2.save();
    g2.scale(2, -2);
    g2.imageSmoothingEnabled = false;
    if (head) g2.drawImage(strip, 0, 0, PIXELS, head, 0, -head, PIXELS, head);
    if (head < ROWS) g2.drawImage(strip, 0, head, PIXELS, ROWS - head, 0, -ROWS, PIXELS, ROWS - head);
    g2.restore();
    g2.lineWidth = 3;
    g2.strokeStyle = '#ff4a33';
    for (let i = boxes.length - 1; i >= 0; i--) {
      const o = boxes[i];
      const y = (lines - 1 - o.y1) * 2;
      if (y > PIXELS * 2) {
        boxes.splice(i, 1);
        continue;
      }
      g2.strokeRect(o.x0 * 2 - 5, y - 5, (o.x1 - o.x0 + 1) * 2 + 10, (o.y1 - o.y0 + 1) * 2 + 10);
    }
    screen.texture.needsUpdate = true;
  }
  const screen = panelScreen(view, 0.46);
  screen.group.position.set(0.12, 3.78, -0.1);
  screen.group.rotation.set(0, 0.42, 0);
  const arm = new Model().put(turned([[0.1, 0], [0.1, 0.012], [0.04, 0.026], [0.034, 0.05]], 28), S.charcoal, 0.03, 3.385, -0.3).rod(S.charcoal, 0.03, 0.4, 0.03, 3.6, -0.3, 'y', 20);
  group.add(screen.group, arm.mesh());

  // Grains --------------------------------------------------------------------------------
  const grainGeometry = new THREE.OctahedronGeometry(1, 1);
  {
    // Blunter than an egg.
    const p = grainGeometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = Math.min(0.999, Math.abs(p.getY(i)));
      const k = (1 - y ** 2.7) ** (1 / 2.7) / Math.sqrt(1 - y * y);
      p.setX(i, p.getX(i) * k);
      p.setZ(i, p.getZ(i) * k);
    }
  }
  const grainMaterial = new THREE.MeshStandardMaterial({ roughness: 0.46 });
  const flying = new THREE.InstancedMesh(grainGeometry, grainMaterial, MOVING);
  const resting = new THREE.InstancedMesh(grainGeometry, grainMaterial, RESTING);
  flying.castShadow = flying.receiveShadow = resting.castShadow = resting.receiveShadow = true;
  flying.frustumCulled = resting.frustumCulled = false;
  resting.count = 0;
  group.add(flying, resting);
  const color = new THREE.Color();
  const dye = (g) => color.setRGB(...KINDS[g.kind].color.map((v) => (v / 255) * g.shade), THREE.SRGBColorSpace);
  const e = new THREE.Euler();
  const q = new THREE.Quaternion();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  const pose = (m, i, g, x, y, z, rx, ry, rz) => {
    const k = KINDS[g.kind];
    m.setMatrixAt(i, m4.compose(p.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), s.set(k.wide * 1.12, k.long * 1.12, k.wide * 1.12)));
    m.setColorAt(i, dye(g));
  };
  flying.setColorAt(0, color);
  resting.setColorAt(0, color);
  let rested = 0;
  const random = seeded(9);
  /** Lay a landed grain on top of the heap in its bin. */
  function lay(g) {
    const b = bins[g.x > SPLIT_X ? 1 : 0];
    const [u, w] = [(random() - 0.5) * 1.92, (random() - 0.5) * 1.92];
    const i = rested++ % RESTING;
    resting.count = Math.min(rested, RESTING);
    const far = Math.max(Math.abs(u), Math.abs(w));
    pose(resting, i, g, b.x + (u * (b.w - 0.12)) / 2, FILL + 0.012 + RISE * (1 - far * far) + random() * 0.022, (w * 1.16) / 2, Math.PI / 2 + (random() - 0.5) * 0.8, random() * TAU, 0);
    resting.instanceMatrix.needsUpdate = resting.instanceColor.needsUpdate = true;
  }

  let owed = 0;
  let clock = 0;
  let told = 0;
  function update(dt) {
    owed = Math.min(owed + dt, 0.1);
    clock += dt;
    while (owed >= ROW) {
      owed -= ROW;
      stream.step();
    }
    stream.collect(lay);
    tray.position.x = dt ? Math.sin(clock * 110) * 0.0035 : 0;

    // The machine runs in fixed steps; carry each grain on by the time that is left over.
    let i = 0;
    for (const g of stream.grains) {
      if (i >= MOVING) break;
      if (g.state === 'tray') pose(flying, i++, g, g.x + TRAY.speed * g.speed * owed, g.y - 0.006, g.z, 0, g.tilt * 2, Math.PI / 2);
      else if (g.state === 'chute') pose(flying, i++, g, g.x + dir.x * g.v * owed, g.y + dir.y * g.v * owed, g.z, g.tilt, 0, slope.rotation.z);
      else pose(flying, i++, g, g.x + g.vx * owed, g.y + g.vy * owed, g.z + g.vz * owed, g.tilt, 0, g.blown ? g.roll : 0);
    }
    flying.count = i;
    flying.instanceMatrix.needsUpdate = flying.instanceColor.needsUpdate = true;

    for (let n = 0; n < NOZZLES; n++) {
      lit[n] = stream.valves[n] > 0 ? 1 : Math.max(0, lit[n] - dt * 5);
      lamps.setColorAt(n, color.setRGB(0.05 + lit[n] * 3, 0.09 + lit[n] * 0.5, 0.06 + lit[n] * 0.05));
      const k = lit[n] > 0.02 ? 0.5 + lit[n] * 0.5 : 0;
      jets.setMatrixAt(n, m4.makeScale(k, k * lit[n], k * lit[n]).setPosition(vx + 0.1, EJECT_Y, laneZ(n)));
    }
    lamps.instanceColor.needsUpdate = jets.instanceMatrix.needsUpdate = true;
    if (dt) draw();
    told += dt;
    if (told > 0.12) {
      told = 0;
      listeners.forEach((fn) => fn({ count: stream.count, last }));
    }
  }
  // Start with grain in both crates and a full stream.
  for (let i = 0; i < RESTING; i++) {
    const bad = i % 5 === 0 || i % 5 === 2;
    const kind = bad ? ['dark', 'stone', 'dark', 'broken', 'good'][(random() * 5) | 0] : 'good';
    lay({ kind, shade: 0.9 + random() * 0.1, x: bad ? 1 : 0 });
  }
  for (let i = 0; i < 1000; i++) {
    stream.step();
    if (i % 20 === 0) stream.collect(lay);
  }
  boxes.length = 0;
  Object.assign(stream.count, { checked: 0, removed: 0, lost: 0, missed: 0 });
  update(0);
  draw();

  return { group, update, view, drop: stream.drop, onCount: (fn) => listeners.push(fn) };
}
