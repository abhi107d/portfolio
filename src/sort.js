// Grain sorter: grains slide down a chute and fall past a line-scan camera. The picture
// grows line by line, vision.js finds each grain in it, and air nozzles blow out the bad ones.
import * as THREE from 'three';
import { TAU, COLORS, mats, mesh, box, cyl, merge, part, rbox, rod, clamp, seeded } from './kit.js';
import { crate } from './line.js';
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
const RESTING = 420;

export function createSort() {
  const group = new THREE.Group();
  const white = 0xeceeec;
  const metal = 0xc6cbce;
  const dark = 0x262b31;

  // Cabinet, cut open at the front and on the right -------------------------------------
  const shell = [];
  const slate = 0x323b45;
  shell.push(part(rbox(3.1, 2.42, 0.05), slate, 0, 2.05, -0.8));
  shell.push(part(rbox(3.14, 0.12, 1.66), white, 0, 3.32, 0.02));
  shell.push(part(rbox(0.06, 2.42, 1.62), slate, -1.54, 2.05, 0));
  shell.push(part(rbox(3.14, 0.09, 0.03), 0x2c55ff, 0, 3.32, 0.86));
  shell.push(part(rbox(0.03, 0.09, 1.66), 0x2c55ff, 1.58, 3.32, 0.02));
  for (const [x, z] of [[-1.5, -0.76], [1.5, -0.76], [-1.5, 0.76]]) {
    shell.push(part(rbox(0.1, 3.3, 0.1), white, x, 1.65, z));
    shell.push(part(rod(0.1, 0.03), dark, x, 0.015, z));
  }
  group.add(mesh(merge(shell), mats.tinted));

  // Hopper with the feeder tray under it -------------------------------------------------
  const funnel = new THREE.CylinderGeometry(0.72, 0.3, 0.62, 4, 1, true, Math.PI / 4);
  const sheet = new THREE.MeshStandardMaterial({ color: 0xc6cbce, metalness: 0.75, roughness: 0.36, side: THREE.DoubleSide });
  const hopper = mesh(funnel, sheet, -1.12, 3.78, 0);
  hopper.scale.z = 1.42;
  group.add(hopper);
  const heapTexture = (tones, seed) => {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const g = c.getContext('2d');
    const random = seeded(seed);
    g.fillStyle = tones[0];
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 5200; i++) {
      g.save();
      g.translate(random() * 512, random() * 512);
      g.rotate(random() * TAU);
      g.fillStyle = 'rgb(70 55 30 / 0.28)';
      g.beginPath();
      g.ellipse(1.5, 2, 9, 3.6, 0, 0, TAU);
      g.fill();
      g.fillStyle = tones[(random() * tones.length) | 0];
      g.beginPath();
      g.ellipse(0, 0, 8.5, 3.1, 0, 0, TAU);
      g.fill();
      g.restore();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.75 });
  };
  const cream = heapTexture(['#e9dfc4', '#f1e8cf', '#ded2b2', '#f6efdb'], 3);
  const mixed = heapTexture(['#7a522c', '#8a8a86', '#e9dfc4', '#5f3f22', '#a5784a'], 4);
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
    material.map.wrapS = material.map.wrapT = THREE.RepeatWrapping;
    const m = mesh(g, material, x, y, z);
    group.add(m);
    return m;
  };
  heap(0.94, 1.34, 0.2, cream, -1.12, 4.0, 0);
  const tray = mesh(
    merge([part(rbox(0.92, 0.03, 1.2, 0.01), metal, -1.03, 3.02, 0), part(rbox(0.92, 0.12, 0.03, 0.01), metal, -1.03, 3.07, 0.6), part(rbox(0.92, 0.12, 0.03, 0.01), metal, -1.03, 3.07, -0.6), part(rbox(0.3, 0.2, 0.5), 0xf3b61f, -1.1, 2.88, 0)]),
    mats.tinted,
  );
  group.add(tray, box(0.6, 0.3, 1.1, sheet, -1.12, 3.42, 0, 0.01));

  // Chute with one groove per lane -------------------------------------------------------
  const slope = new THREE.Group();
  const lanes = [part(rbox(0.03, run + 0.05, 1.16, 0.006), 0xd6dadd)];
  for (let i = 0; i <= NOZZLES; i++) lanes.push(part(rbox(0.026, run + 0.04, 0.007, 0.002), 0xaab1b6, 0.02, 0, laneZ(i - 0.5)));
  for (const z of [-0.6, 0.6]) lanes.push(part(rbox(0.12, run + 0.05, 0.03, 0.006), dark, 0.03, 0, z));
  slope.add(mesh(merge(lanes), mats.tintedMetal));
  slope.position.set((CHUTE.x0 + CHUTE.x1) / 2 - 0.045, (CHUTE.y0 + CHUTE.y1) / 2 - 0.02, 0);
  slope.rotation.z = Math.atan2(CHUTE.x1 - CHUTE.x0, -(CHUTE.y1 - CHUTE.y0));
  group.add(slope);

  // Cameras, light bars and the blue background ------------------------------------------
  const scanX = CHUTE.x1 + dir.x * exit * atScan.t;
  const glow = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  for (const [x, turn] of [[-1.12, 0], [1.16, Math.PI]]) {
    const cam = new THREE.Group();
    cam.add(mesh(merge([part(rbox(0.36, 0.26, 0.26, 0.03), dark, -0.12, 0, 0), part(rod(0.1, 0.2), 0x15181c, 0.15, 0, 0, 0, 0, Math.PI / 2), part(rod(0.112, 0.04), 0x2c55ff, 0.1, 0, 0, 0, 0, Math.PI / 2)]), mats.tinted));
    const lens = mesh(new THREE.CircleGeometry(0.08, 32), mats.glass, 0.252, 0, 0);
    lens.rotation.y = Math.PI / 2;
    cam.add(lens);
    cam.position.set(x, SCAN_Y, 0);
    cam.rotation.y = turn;
    group.add(cam, box(0.07, 0.07, 0.7, mats.alu, x + (turn ? 0.12 : -0.12), SCAN_Y, -0.45, 0));
    // The thin plane each camera looks through.
    const tip = x + (turn ? -0.26 : 0.26);
    const fan = new THREE.BufferGeometry();
    fan.setAttribute('position', new THREE.Float32BufferAttribute([tip, SCAN_Y, 0, scanX, SCAN_Y, -HALF, scanX, SCAN_Y, HALF], 3));
    group.add(new THREE.Mesh(fan, new THREE.MeshBasicMaterial({ color: 0x5b86ff, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false })));
    for (const y of [SCAN_Y + 0.2, SCAN_Y - 0.17]) {
      const lx = scanX + (turn ? 0.34 : -0.3);
      group.add(box(0.07, 0.07, 1.2, mats.dark, lx, y, 0, 0.01));
      const tube = mesh(new THREE.PlaneGeometry(1.12, 0.05), glow, lx + (turn ? -0.037 : 0.037), y, 0);
      tube.rotation.y = turn ? -Math.PI / 2 : Math.PI / 2;
      tube.castShadow = false;
      group.add(tube);
    }
  }
  const scanLine = mesh(new THREE.BoxGeometry(0.008, 0.008, HALF * 2), new THREE.MeshBasicMaterial({ color: 0x2c55ff, toneMapped: false }), scanX, SCAN_Y, 0);
  scanLine.castShadow = false;
  group.add(scanLine);

  // Nozzle bar, splitter and bins ----------------------------------------------------------
  const ejectX = CHUTE.x1 + dir.x * exit * atEject.t;
  const bar = [part(rbox(0.16, 0.12, 1.2, 0.01), dark, ejectX - 0.2, EJECT_Y, 0)];
  for (let n = 0; n < NOZZLES; n++) bar.push(part(rod(0.012, 0.07, 10), metal, ejectX - 0.09, EJECT_Y, laneZ(n), 0, 0, Math.PI / 2));
  group.add(mesh(merge(bar), mats.tinted), box(0.06, 0.06, 1.44, mats.alu, ejectX - 0.3, EJECT_Y, 0, 0));
  const lampGeometry = new THREE.BoxGeometry(0.05, 0.012, 0.026);
  const lamps = new THREE.InstancedMesh(lampGeometry, new THREE.MeshBasicMaterial({ toneMapped: false }), NOZZLES);
  const jets = new THREE.InstancedMesh(new THREE.ConeGeometry(0.05, 0.42, 12, 1, true).rotateZ(Math.PI / 2).translate(0.21, 0, 0), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }), NOZZLES);
  const m4 = new THREE.Matrix4();
  for (let n = 0; n < NOZZLES; n++) lamps.setMatrixAt(n, m4.makeTranslation(ejectX - 0.2, EJECT_Y + 0.064, laneZ(n)));
  lamps.frustumCulled = jets.frustumCulled = false;
  group.add(lamps, jets);
  const lit = Array(NOZZLES).fill(0);

  const plate = (w, h, x, y, tilt) => {
    const m = box(w, h, 1.24, sheet, x, y, 0, 0.004);
    m.rotation.z = tilt;
    group.add(m);
  };
  plate(0.022, 0.42, SPLIT_X, 0.8, 0);
  plate(0.02, 0.42, -0.1, 0.8, 0.12);
  plate(0.02, 0.62, 1.32, 0.95, -0.06);
  const bins = [
    { x: 0.27, w: 0.72, color: COLORS.blue, heap: cream },
    { x: 1.02, w: 0.68, color: COLORS.ng, heap: mixed },
  ].map((b) => {
    const c = crate(b.color, b.w, 1.3, 0.52);
    c.position.set(b.x, 0, 0);
    group.add(c);
    heap(b.w - 0.09, 1.2, 0.16, b.heap, b.x, 0.3, 0);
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
    screenTexture.needsUpdate = true;
  }
  const screenTexture = new THREE.CanvasTexture(view);
  screenTexture.colorSpace = THREE.SRGBColorSpace;
  const monitor = new THREE.Group();
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), new THREE.MeshBasicMaterial({ map: screenTexture, toneMapped: false }));
  screen.position.z = 0.037;
  monitor.add(box(0.88, 0.88, 0.07, mats.dark, 0, 0, 0, 0.03), screen);
  monitor.position.set(0.72, 4.0, 0.2);
  monitor.rotation.y = 0.42;
  group.add(monitor, box(0.08, 0.3, 0.08, mats.dark, 0.72, 3.5, 0.16, 0.01));

  // Grains --------------------------------------------------------------------------------
  const grainGeometry = new THREE.SphereGeometry(1, 9, 6);
  const grainMaterial = new THREE.MeshStandardMaterial({ roughness: 0.6 });
  const flying = new THREE.InstancedMesh(grainGeometry, grainMaterial, MOVING);
  const resting = new THREE.InstancedMesh(grainGeometry, grainMaterial, RESTING);
  flying.frustumCulled = resting.frustumCulled = false;
  resting.count = 0;
  group.add(flying, resting);
  const color = new THREE.Color();
  const tone = (g) => color.setRGB(...KINDS[g.kind].color.map((v) => (v / 255) * g.shade), THREE.SRGBColorSpace);
  const e = new THREE.Euler();
  const q = new THREE.Quaternion();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  const pose = (m, i, g, rx, ry, rz) => {
    const k = KINDS[g.kind];
    m.setMatrixAt(i, m4.compose(p.set(g.x, g.y, g.z), q.setFromEuler(e.set(rx, ry, rz)), s.set(k.wide * 1.12, k.long * 1.12, k.wide * 1.12)));
    m.setColorAt(i, tone(g));
  };
  flying.setColorAt(0, color);
  resting.setColorAt(0, color);
  let rested = 0;
  const random = seeded(9);
  /** Lay a landed grain on top of the heap in its bin. */
  function lay(g) {
    const b = bins[g.x > SPLIT_X ? 1 : 0];
    const [u, w] = [(random() - 0.5) * 1.8, (random() - 0.5) * 1.8];
    g.x = b.x + (u * (b.w - 0.12)) / 2;
    g.z = (w * 1.16) / 2;
    g.y = 0.31 + 0.16 * (1 - Math.min(1, u * u * 0.6 + w * w * 0.6));
    const i = rested++ % RESTING;
    resting.count = Math.min(rested, RESTING);
    pose(resting, i, g, Math.PI / 2 + (random() - 0.5) * 0.7, random() * TAU, 0);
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
    tray.position.x = dt ? Math.sin(clock * 110) * 0.006 : 0;

    let i = 0;
    for (const g of stream.grains) {
      if (i >= MOVING) break;
      if (g.state === 'tray') pose(flying, i++, g, 0, g.tilt * 2, Math.PI / 2);
      else pose(flying, i++, g, g.tilt, 0, (g.state === 'chute' ? slope.rotation.z : 0) + g.roll * (g.blown ? 1 : 0));
    }
    flying.count = i;
    flying.instanceMatrix.needsUpdate = flying.instanceColor.needsUpdate = true;

    for (let n = 0; n < NOZZLES; n++) {
      lit[n] = stream.valves[n] > 0 ? 1 : Math.max(0, lit[n] - dt * 5);
      lamps.setColorAt(n, color.setRGB(0.12 + lit[n] * 0.9, 0.14 + lit[n] * 0.12, 0.17 + lit[n] * 0.02));
      const k = lit[n] > 0.02 ? 0.5 + lit[n] * 0.5 : 0;
      jets.setMatrixAt(n, m4.makeScale(k, k * lit[n], k * lit[n]).setPosition(ejectX - 0.05, EJECT_Y, laneZ(n)));
    }
    lamps.instanceColor.needsUpdate = jets.instanceMatrix.needsUpdate = true;
    if (dt) draw();
    told += dt;
    if (told > 0.12) {
      told = 0;
      listeners.forEach((fn) => fn({ count: stream.count, last }));
    }
  }
  // Start with a full stream and some grain in the bins.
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
