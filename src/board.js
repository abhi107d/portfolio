// Board inspection: a camera on an XY gantry photographs a circuit board tile by
// tile and compares every picture with the same view of a known good board.
import * as THREE from 'three';
import { COLORS, Model, S, TAU, canvasTexture, clamp, lerp, mats, mesh, plate, rbox, rod, roundShape, seeded, smooth, surf, tone, turned } from './kit.js';
import { bar, dragChain, foot, granite, panelScreen, stepper, visionCamera } from './things.js';
import { difference } from './vision.js';

const W = 3.2;
const D = 2.1;
const COLS = 4;
const ROWS = 3;
const TW = W / COLS;
const TD = D / ROWS;
const PX = 150; // tile picture width in pixels
const PY = Math.round((PX * TD) / TW);
const TABLE = 0.98;
const FACE = TABLE + 0.12;

// Components ----------------------------------------------------------------------
const TIN = surf(0xc3c8cb, 1, 0.34, 0.15, 0);
const GOLD = surf(0xd9b45c, 1, 0.3, 0.05, 0);
const EPOXY = surf(0x1b1d21, 0, 0.52, 0.55);

/** Leg of a chip: out, down and flat on its pad. */
const leg = (() => {
  const s = new THREE.Shape([[0, 0.05], [0.02, 0.05], [0.036, 0.012], [0.068, 0.012], [0.068, 0], [0.029, 0], [0.014, 0.038], [0, 0.038]].map(([x, y]) => new THREE.Vector2(x, y)));
  return new THREE.ExtrudeGeometry(s, { depth: 0.018, bevelEnabled: false }).translate(0, 0, -0.009);
})();
/** Solder that climbs up the end of a part. */
const fillet = (() => {
  const s = new THREE.Shape([[0, 0], [0.024, 0], [0.008, 0.008], [0, 0.026]].map(([x, y]) => new THREE.Vector2(x, y)));
  return new THREE.ExtrudeGeometry(s, { depth: 0.044, bevelEnabled: false }).translate(0, 0, -0.022);
})();

function chip(w, d, h, pins, sides = 4) {
  const m = new Model();
  m.box(EPOXY, w, h * 0.5, d, 0, 0.014 + h * 0.25, 0, 0.008).box(EPOXY, w - 0.012, h * 0.52, d - 0.012, 0, 0.014 + h * 0.74, 0, 0.01);
  m.put(rod(0.014, 0.002, 16), tone(EPOXY, 0x33373c), -w / 2 + 0.045, h + 0.0145, d / 2 - 0.045);
  for (let i = 0; i < pins; i++) {
    const t = ((i - (pins - 1) / 2) * (w - 0.05)) / pins;
    const s = ((i - (pins - 1) / 2) * (d - 0.05)) / pins;
    m.put(leg, TIN, t, 0, d / 2 - 0.006, 0, -Math.PI / 2, 0).put(leg, TIN, t, 0, -d / 2 + 0.006, 0, Math.PI / 2, 0);
    if (sides === 4) m.put(leg, TIN, w / 2 - 0.006, 0, s).put(leg, TIN, -w / 2 + 0.006, 0, s, 0, Math.PI, 0);
  }
  return m;
}
/** Small part with a soldered cap on both ends. */
function small(body, h, top) {
  const m = new Model().box(body, 0.062, h, 0.05, 0, h / 2 + 0.002, 0, 0.004);
  if (top) m.box(top, 0.05, 0.004, 0.047, 0, h + 0.003, 0, 0.001);
  for (const s of [-1, 1]) m.box(TIN, 0.017, h + 0.004, 0.053, s * 0.031, h / 2 + 0.002, 0, 0.004).put(fillet, TIN, s * 0.037, 0, 0, 0, s < 0 ? Math.PI : 0, 0);
  return m;
}

const KINDS = {
  cpu: () => chip(0.56, 0.56, 0.05, 14),
  flash: () => chip(0.34, 0.24, 0.045, 8, 2),
  soic: () => chip(0.2, 0.15, 0.04, 4, 2),
  resistor: () => small(S.white, 0.02, EPOXY),
  capacitor: () => small(surf(0xb08a5b, 0, 0.45, 0.2), 0.038),
  electrolytic: () => {
    const m = new Model().box(S.black, 0.185, 0.03, 0.185, 0, 0.015, 0, 0.012);
    m.put(turned([[0.086, 0], [0.086, 0.024], [0.079, 0.032], [0.086, 0.04], [0.086, 0.186], [0.08, 0.195], [0, 0.195]], 40), S.alu, 0, 0.026, 0);
    m.put(new THREE.CircleGeometry(0.078, 24, -0.9, 1.8), S.black, 0, 0.2216, 0, -Math.PI / 2);
    for (const s of [-1, 1]) m.box(TIN, 0.05, 0.012, 0.035, s * 0.1, 0.007, 0, 0.003);
    return m;
  },
  inductor: () => {
    const m = new Model().box(surf(0x4a4e52, 0.1, 0.62, 0.8), 0.25, 0.11, 0.25, 0, 0.057, 0, 0.022);
    m.put(turned([[0.1, 0], [0.1, 0.004], [0.09, 0.008], [0, 0.008]], 36), surf(0x5c6166, 0.15, 0.55, 0.8), 0, 0.111, 0);
    for (const s of [-1, 1]) m.box(TIN, 0.02, 0.05, 0.12, s * 0.125, 0.026, 0, 0.004);
    return m;
  },
  crystal: () => {
    const m = new Model().put(plate(roundShape(0.24, 0.1, 0.049), 0.012, 0.003), TIN, 0, 0.007, 0, Math.PI / 2);
    return m.put(plate(roundShape(0.216, 0.086, 0.042), 0.06, 0.01, 18), surf(0xc9cdcf, 1, 0.24, 0, 0.35), 0, 0.038, 0, Math.PI / 2);
  },
  led: () => small(S.white, 0.024).put(turned([[0.019, 0], [0.017, 0.006], [0.009, 0.011], [0, 0.0125]], 20), surf(0xffd65a, 0, 0.2, 0), 0, 0.025, 0),
  usb: () => {
    const m = new Model();
    const shell = roundShape(0.32, 0.12, 0.045);
    shell.holes.push(roundShape(0.29, 0.09, 0.034));
    m.put(plate(shell, 0.28, 0.003, 10), S.steel, 0, 0.066, 0).box(S.black, 0.29, 0.09, 0.02, 0, 0.066, -0.12, 0.004).box(S.black, 0.2, 0.026, 0.16, 0, 0.066, -0.02, 0.006);
    for (let i = 0; i < 8; i++) m.box(GOLD, 0.012, 0.003, 0.09, -0.077 + i * 0.022, 0.0805, 0.012, 0.001);
    for (const x of [-0.165, 0.165]) for (const z of [-0.08, 0.08]) m.box(TIN, 0.026, 0.03, 0.05, x, 0.014, z, 0.004);
    return m;
  },
  header: () => {
    const m = new Model();
    for (let i = 0; i < 10; i++) m.box(S.black, 0.076, 0.07, 0.16, -0.36 + i * 0.08, 0.036, 0, 0.012);
    const pin = new THREE.CylinderGeometry(0.004, 0.0125, 0.012, 4).rotateY(Math.PI / 4).translate(0, 0.2, 0);
    for (let i = 0; i < 10; i++) for (const z of [-0.04, 0.04]) m.put(new THREE.BoxGeometry(0.018, 0.17, 0.018), GOLD, -0.36 + i * 0.08, 0.11, z).put(pin, GOLD, -0.36 + i * 0.08, 0, z);
    return m;
  },
  terminal: () => {
    const green = surf(0x23804e, 0, 0.42, 0.3);
    const m = new Model();
    for (let i = 0; i < 4; i++) {
      const x = -0.21 + i * 0.14;
      m.box(green, 0.137, 0.2, 0.24, x, 0.1, 0, 0.01).box(S.hole, 0.08, 0.07, 0.004, x, 0.07, 0.1195, 0.001).box(TIN, 0.07, 0.012, 0.01, x, 0.075, 0.12, 0.002);
      m.put(rod(0.046, 0.004, 24), S.hole, x, 0.2, 0).put(turned([[0.04, 0], [0.04, 0.012], [0.036, 0.016], [0, 0.016]], 24), S.steel, x, 0.19, 0).box(S.hole, 0.064, 0.004, 0.01, x, 0.2055, 0, 0.001);
    }
    return m;
  },
};
const NAMES = { cpu: 'processor', flash: 'flash memory', soic: 'driver chip', resistor: 'resistor', capacitor: 'capacitor', electrolytic: 'electrolytic capacitor', inductor: 'inductor', crystal: 'crystal', led: 'LED', usb: 'USB connector', header: 'pin header', terminal: 'screw terminal' };
/** Printed on top: [lines, size of the print, height, colour]. */
const PRINT = {
  cpu: [['AC107', 'CV-32 CORE', '2652 KOCHI'], 0.4, 0.4, 0.0657, '#a9afb3'],
  flash: [['QF128', '2650'], 0.24, 0.13, 0.0607, '#a9afb3'],
  soic: [['TX485', '2649'], 0.15, 0.09, 0.0557, '#a9afb3'],
  inductor: [['100'], 0.12, 0.07, 0.1202, '#dfe3e4'],
  crystal: [['16.000'], 0.15, 0.05, 0.0685, '#4a4f53'],
};

const LAYOUT = [
  ['cpu', -0.28, -0.1], ['flash', 0.42, -0.2], ['crystal', -0.26, 0.42], ['header', -0.35, -0.86], ['usb', 1.42, 0.42, Math.PI / 2], ['terminal', -1.42, 0.2, -Math.PI / 2],
  ['electrolytic', -1.02, 0.6], ['electrolytic', -0.8, 0.6], ['inductor', -0.92, 0.18], ['inductor', 0.98, -0.72], ['soic', -0.98, -0.28], ['soic', 0.98, -0.28], ['soic', 0.62, 0.42], ['soic', 0.62, 0.72],
  ['electrolytic', 0.62, -0.72], ['led', 1.42, -0.86], ['led', 1.42, -0.74], ['led', 1.42, -0.62],
  ...[-0.52, -0.38, -0.02, 0.12].map((x) => ['capacitor', x, 0.24 + 0.05]),
  ...[0, 1, 2].map((i) => ['resistor', -0.68, -0.3 + i * 0.13, Math.PI / 2]),
  ...[0.12, 0.26, 0.4, 0.54].map((x) => ['resistor', x, -0.48]),
  ...[0.88, 1.0, 1.12].map((x) => ['resistor', x, 0.02, Math.PI / 2]),
  ...[-1.3, -1.16, -1.02].map((x) => ['capacitor', x, -0.62, Math.PI / 2]),
  ...[0.0, 0.14, 0.28].map((x, i) => [i % 2 ? 'resistor' : 'capacitor', x, 0.62]),
  ['resistor', 0.92, 0.42, Math.PI / 2], ['resistor', 1.04, 0.42, Math.PI / 2], ['capacitor', 0.92, 0.72, Math.PI / 2], ['capacitor', -0.5, 0.72], ['resistor', -0.36, 0.72],
];

// Bare board ------------------------------------------------------------------------
/** The same drawing in three inks: colour, [-, roughness, metal] and height. */
const INKS = {
  color: { mask: '#0e4438', trace: '#176050', pad: '#c9cdcf', gold: '#d8b45a', hole: '#06120f', silk: '#e4ebe7' },
  metal: { mask: '#004c00', trace: '#004c00', pad: '#0062ff', gold: '#0054ff', hole: '#00e600', silk: '#00a000' },
  height: { mask: '#707070', trace: '#909090', pad: '#a8a8a8', gold: '#989898', hole: '#000000', silk: '#a0a0a0' },
};
function drawBoard(ink) {
  const texture = canvasTexture(2048, 1344, (c, w, h) => {
    const r = seeded(11);
    const u = w / W; // pixels per unit
    const sx = (x) => (x + W / 2) * u;
    const sy = (z) => (z + D / 2) * u;
    c.fillStyle = ink.mask;
    c.fillRect(0, 0, w, h);
    c.lineCap = c.lineJoin = 'round';
    const via = (x, y, k = 1) => {
      c.fillStyle = ink.gold;
      c.beginPath();
      c.arc(x, y, 7.5 * k, 0, TAU);
      c.fill();
      c.fillStyle = ink.hole;
      c.beginPath();
      c.arc(x, y, 3.4 * k, 0, TAU);
      c.fill();
    };
    // Tracks run straight and turn by 45 degrees, side by side in small buses.
    for (const [, x, z] of LAYOUT) {
      for (let k = 0; k < 2; k++) {
        const wide = r() < 0.2;
        const lanes = wide ? 1 : 1 + ((r() * 4) | 0);
        const [ox, oy] = [sx(x) + (r() - 0.5) * 60, sy(z) + (r() - 0.5) * 60];
        const flat = r() < 0.5;
        const [a, b] = [(r() - 0.5) * 420, (r() - 0.5) * 420];
        const turn = (r() < 0.5 ? -1 : 1) * (26 + r() * 30);
        for (let n = 0; n < lanes; n++) {
          const o = n * 13;
          let [px, py] = flat ? [ox, oy + o] : [ox + o, oy];
          c.strokeStyle = ink.trace;
          c.lineWidth = wide ? 15 : 5;
          c.beginPath();
          c.moveTo(px, py);
          if (flat) px += a;
          else py += a;
          c.lineTo(px, py);
          px += Math.abs(turn) * (flat ? Math.sign(a) : Math.sign(turn));
          py += Math.abs(turn) * (flat ? Math.sign(turn) : Math.sign(a));
          c.lineTo(px, py);
          if (flat) py += b * 0.6;
          else px += b * 0.6;
          c.lineTo(px, py);
          c.stroke();
          via(px, py);
        }
      }
    }
    const size = { cpu: [0.7, 0.7], flash: [0.36, 0.4], soic: [0.22, 0.31], electrolytic: [0.27, 0.22], inductor: [0.3, 0.28], crystal: [0.28, 0.13], usb: [0.37, 0.31], header: [0.84, 0.2], terminal: [0.6, 0.28] };
    const pins = { cpu: 14, flash: 8, soic: 4 };
    const letter = { cpu: 'U', flash: 'U', soic: 'U', resistor: 'R', capacitor: 'C', electrolytic: 'C', inductor: 'L', crystal: 'Y', led: 'D', usb: 'J', header: 'J', terminal: 'J' };
    const seen = {};
    for (const [kind, x, z, turn = 0] of LAYOUT) {
      const [a, b] = size[kind] ?? [0.15, 0.085];
      c.save();
      c.translate(sx(x), sy(z));
      c.rotate(-turn);
      const [pw, ph] = [a * u, b * u];
      c.fillStyle = ink.pad;
      if (pins[kind]) {
        const [bw, bd] = kind === 'cpu' ? [0.56, 0.56] : kind === 'flash' ? [0.34, 0.24] : [0.2, 0.15];
        for (let i = 0; i < pins[kind]; i++) {
          const t = (((i - (pins[kind] - 1) / 2) * (bw - 0.05)) / pins[kind]) * u;
          for (const s of [-1, 1]) {
            c.fillRect(t - 8, s * (bd / 2 + 0.04) * u - 19, 16, 38);
            if (kind === 'cpu') c.fillRect(s * (bd / 2 + 0.04) * u - 19, t - 8, 38, 16);
          }
        }
      } else if (kind === 'header' || kind === 'terminal') {
        const [n, step] = kind === 'header' ? [10, 0.08] : [4, 0.14];
        for (let i = 0; i < n; i++) for (const s of kind === 'header' ? [-0.04, 0.04] : [0]) via((i - (n - 1) / 2) * step * u, s * u, kind === 'header' ? 1.9 : 3);
      } else for (const s of [-1, 1]) c.fillRect(s * (pw / 2 - 11 - pw * 0.1) - pw * 0.14, -ph / 2 + 6, pw * 0.28, ph - 12);
      c.strokeStyle = ink.silk;
      c.lineWidth = 3;
      c.strokeRect(-pw / 2 - 5, -ph / 2 - 5, pw + 10, ph + 10);
      c.restore();
      seen[letter[kind]] = (seen[letter[kind]] ?? 0) + 1;
      c.fillStyle = ink.silk;
      c.font = '700 21px "Archivo Variable", sans-serif';
      const tall = Math.abs(turn) > 1 ? pw : ph;
      c.textAlign = 'center';
      c.fillText(letter[kind] + seen[letter[kind]], sx(x), sy(z) - tall / 2 - 13);
    }
    // Mounting holes and the marks the camera uses to find the position
    for (const x of [-1.5, 1.5]) for (const z of [-0.95, 0.95]) {
      c.fillStyle = ink.gold;
      c.beginPath();
      c.arc(sx(x), sy(z), 38, 0, TAU);
      c.fill();
      c.fillStyle = ink.hole;
      c.beginPath();
      c.arc(sx(x), sy(z), 21, 0, TAU);
      c.fill();
    }
    for (const [x, z] of [[-1.25, -0.95], [1.25, 0.95]]) {
      c.fillStyle = ink.hole;
      c.beginPath();
      c.arc(sx(x), sy(z), 26, 0, TAU);
      c.fill();
      c.fillStyle = ink.gold;
      c.beginPath();
      c.arc(sx(x), sy(z), 11, 0, TAU);
      c.fill();
    }
    c.fillStyle = ink.silk;
    c.textAlign = 'left';
    c.font = '700 44px "Archivo Variable", sans-serif';
    c.fillText('AC-107D', sx(-1.32), sy(0.98));
    c.font = '600 24px "Archivo Variable", sans-serif';
    c.fillText('REV C', sx(-0.98), sy(0.98));
    c.fillRect(sx(0.98), sy(-1.0), 190, 62);
    c.fillStyle = ink.hole;
    for (let i = 0, x = 8; i < 34 && x < 180; i++) {
      const bw = 2 + ((r() * 3) | 0) * 1.5;
      c.fillRect(sx(0.98) + x, sy(-1.0) + 8, bw, 46);
      x += bw + 2 + ((r() * 3) | 0);
    }
  });
  if (ink !== INKS.color) texture.colorSpace = THREE.NoColorSpace;
  return texture;
}

export function createBoard({ renderer }) {
  const group = new THREE.Group();
  const texture = drawBoard(INKS.color);
  const metal = drawBoard(INKS.metal);

  // Machine bed: a steel frame with a granite plate -------------------------------
  const bed = new Model();
  for (const x of [-2.12, 2.12]) {
    for (const z of [-1.35, 1.35]) {
      bar(bed, 0.11, 0.6, x, 0.4, z);
      foot(bed, x, z, 0.1);
    }
    bar(bed, 0.1, 2.56, x, 0.76, 0, 'z');
    bar(bed, 0.1, 2.56, x, 0.2, 0, 'z');
  }
  for (const z of [-1.35, 1.35]) for (const y of [0.2, 0.76]) bar(bed, 0.1, 4.1, 0, y, z, 'x');
  const shell = surf(0xc6cbca, 0, 0.42, 0.45);
  bed.box(shell, 1.7, 0.44, 1.9, -0.95, 0.48, 0.1, 0.012).box(shell, 1.62, 0.36, 0.02, -0.95, 0.48, 1.058, 0.006).box(S.charcoal, 0.9, 0.36, 1.5, 0.95, 0.44, 0.1, 0.01);
  for (let i = 0; i < 10; i++) bed.box(S.black, 0.5, 0.012, 0.004, -0.6, 0.38 + i * 0.024, 1.069, 0.001).box(S.black, 0.7, 0.014, 0.004, 0.95, 0.34 + i * 0.026, 0.852, 0.001);
  bed.rod(S.steel, 0.012, 0.12, -1.5, 0.48, 1.085, 'y', 12).glow(rod(0.012, 0.006, 14), 0x2bff9a, 2.4, -1.3, 0.58, 1.07, Math.PI / 2).glow(rod(0.007, 0.004, 12), 0x5aa0ff, 2.4, 0.66, 0.56, 0.852, Math.PI / 2);
  group.add(bed.mesh());
  const slab = granite(4.7, 0.16, 3.1);
  slab.position.y = TABLE - 0.08;
  group.add(slab);

  // Holder that clamps the board on its long sides ------------------------------------
  const holder = new Model();
  holder.box(S.charcoal, 3.46, 0.02, 2.4, 0, TABLE + 0.01, 0, 0.005);
  for (const s of [-1, 1]) {
    holder.box(S.alu, 3.44, 0.09, 0.1, 0, TABLE + 0.065, s * 1.1, 0.008).box(S.black, 3.44, 0.022, 0.05, 0, TABLE + 0.121, s * 1.115, 0.005);
    for (const x of [-1.45, -0.5, 0.5, 1.45]) {
      holder.box(S.black, 0.09, 0.022, 0.17, x, FACE + 0.016, s * 1.09, 0.006).put(turned([[0.034, 0], [0.034, 0.02], [0.03, 0.026], [0, 0.026]], 24), S.steel, x, FACE + 0.027, s * 1.125);
      holder.put(new THREE.CylinderGeometry(0.015, 0.015, 0.002, 6), S.hole, x, FACE + 0.054, s * 1.125);
    }
    holder.box(S.alu, 0.07, 0.07, 0.5, s * 1.645, TABLE + 0.055, 0.5, 0.008);
  }
  group.add(holder.mesh());

  const pcb = new THREE.Group();
  pcb.position.y = FACE;
  group.add(pcb);
  pcb.add(mesh(rbox(W, 0.05, D, 0.004), new THREE.MeshStandardMaterial({ color: 0x4d6a45, roughness: 0.6 }), 0, -0.026, 0));
  const face = mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshPhysicalMaterial({ map: texture, roughnessMap: metal, metalnessMap: metal, metalness: 1, bumpMap: drawBoard(INKS.height), bumpScale: 1.4, clearcoat: 0.35, clearcoatRoughness: 0.22 }), 0, 0.001, 0);
  face.rotation.x = -Math.PI / 2;
  face.castShadow = false;
  pcb.add(face);

  // The camera's own scene: the same board under even light, no machine in the way.
  const shot = new THREE.Scene();
  shot.background = new THREE.Color(0x0e4438);
  shot.add(new THREE.HemisphereLight(0xffffff, 0x9aa4ad, 2.3));
  for (const s of [-1, 1]) {
    const l = new THREE.DirectionalLight(0xffffff, 0.8);
    l.position.set(s * 2, 3, s);
    shot.add(l);
  }
  const even = new THREE.MeshLambertMaterial({ vertexColors: true });
  const flatFace = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshLambertMaterial({ map: texture }));
  flatFace.rotation.x = -Math.PI / 2;
  shot.add(flatFace);

  // All parts of one kind are drawn together.
  const components = LAYOUT.map(([kind, x, z, turn = 0], id) => ({ id, kind, name: NAMES[kind], x, z, turn, present: true, lift: 0 }));
  const sets = Object.keys(KINDS).map((kind) => {
    const list = components.filter((c) => c.kind === kind);
    const geometry = KINDS[kind]().geometry;
    const real = new THREE.InstancedMesh(geometry, mats.surface, list.length);
    real.castShadow = real.receiveShadow = true;
    pcb.add(real);
    const twin = new THREE.InstancedMesh(geometry, even, list.length);
    shot.add(twin);
    const all = [real];
    if (PRINT[kind]) {
      const [lines, w, d, y, ink] = PRINT[kind];
      const print = canvasTexture(256, Math.round((256 * d) / w), (c, cw, ch) => {
        c.fillStyle = ink;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        const row = ch / lines.length;
        lines.forEach((text, i) => {
          c.font = `${i ? 500 : 700} ${Math.min(row * 0.62, (cw * 1.5) / text.length)}px "Archivo Variable", sans-serif`;
          c.fillText(text, cw / 2, (i + 0.5) * row);
        });
      });
      const plane = new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2).translate(0, y, 0);
      const label = new THREE.InstancedMesh(plane, new THREE.MeshStandardMaterial({ map: print, transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }), list.length);
      label.receiveShadow = true;
      pcb.add(label);
      all.push(label);
    }
    if (kind === 'led') {
      const lens = new THREE.InstancedMesh(turned([[0.02, 0], [0.018, 0.0062], [0.0095, 0.0114], [0, 0.013]], 18).translate(0, 0.025, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 2.4, 1.0) }), list.length);
      pcb.add(lens);
      all.push(lens);
    }
    list.forEach((c, i) => Object.assign(c, { slot: i, set: all, twin }));
    real.userData.list = list;
    return real;
  });
  const dummy = new THREE.Object3D();
  function put(c) {
    dummy.position.set(c.x, smooth(c.lift) * 0.62, c.z);
    dummy.rotation.y = c.turn;
    dummy.scale.setScalar(Math.max(0.0001, 1 - smooth(c.lift * 1.6 - 0.6)));
    dummy.updateMatrix();
    for (const m of c.set) {
      m.setMatrixAt(c.slot, dummy.matrix);
      m.instanceMatrix.needsUpdate = true;
    }
  }
  /** What the camera sees changes at once. */
  function show(c) {
    dummy.position.set(c.x, 0, c.z);
    dummy.rotation.y = c.turn;
    dummy.scale.setScalar(c.present ? 1 : 0.0001);
    dummy.updateMatrix();
    c.twin.setMatrixAt(c.slot, dummy.matrix);
    c.twin.instanceMatrix.needsUpdate = true;
  }
  for (const c of components) {
    put(c);
    show(c);
  }

  // Gantry -----------------------------------------------------------------------
  const RAIL = 1.72;
  const BEAM = RAIL + 0.235;
  const rails = new Model();
  for (const x of [-2.05, 2.05]) {
    for (const z of [-1.3, 1.3]) {
      rails.box(S.alu, 0.2, 0.62, 0.2, x, TABLE + 0.31, z, 0.01).box(S.alu, 0.3, 0.03, 0.28, x, TABLE + 0.015, z, 0.006);
      for (const d of [-0.12, 0.12]) rails.screw(x + d, TABLE + 0.03, z, 'y', 0.014);
    }
    rails.box(S.alu, 0.22, 0.12, 2.95, x, RAIL - 0.06, 0, 0.01).box(S.steel, 0.075, 0.055, 2.86, x, RAIL + 0.0275, 0, 0.01);
    for (let i = -7; i <= 7; i++) rails.put(rod(0.013, 0.002, 12), S.hole, x, RAIL + 0.0555, i * 0.19);
    for (const z of [-1.42, 1.42]) rails.box(S.black, 0.12, 0.1, 0.04, x, RAIL + 0.05, z, 0.01);
  }
  // Spindle with its motor on the left, tray for the cable chain on the right
  rails.rod(surf(0xb4b9bd, 1, 0.35, 0.8, 0), 0.02, 2.6, -2.25, RAIL - 0.05, 0, 'z', 16);
  for (const z of [-1.32, 1.32]) rails.box(S.charcoal, 0.12, 0.12, 0.08, -2.24, RAIL - 0.05, z, 0.01);
  rails.add(stepper(0.18, 0.24), -2.25, RAIL - 0.05, -1.46, Math.PI / 2, 0, 0);
  rails.box(S.alu, 0.13, 0.012, 1.9, 2.27, RAIL - 0.1, 0.35, 0.004).box(S.charcoal, 0.05, 0.04, 0.05, 2.17, RAIL - 0.1, 0.9, 0.006).box(S.charcoal, 0.05, 0.04, 0.05, 2.17, RAIL - 0.1, -0.3, 0.006);
  group.add(rails.mesh());
  const alongZ = new THREE.Group();
  alongZ.position.set(2.27, RAIL - 0.072, 0);
  alongZ.rotation.y = -Math.PI / 2;
  const chainZ = dragChain(Math.PI * 0.085 + 1.0, { r: 0.085, width: 0.09, from: 0 });
  alongZ.add(chainZ);
  group.add(alongZ);

  const bridge = new THREE.Group();
  const span = new Model();
  bar(span, 0.2, 4.24, 0, BEAM, 0, 'x');
  for (const y of [-0.066, 0.066]) span.box(S.steel, 3.9, 0.044, 0.034, 0, BEAM + y, 0.115, 0.008);
  span.box(S.rubber, 3.9, 0.034, 0.006, 0, BEAM, 0.112, 0.002).box(S.blue, 3.9, 0.07, 0.012, 0, BEAM + 0.01, -0.106, 0.004);
  for (const x of [-2.05, 2.05]) {
    span.box(S.steel, 0.17, 0.065, 0.34, x, RAIL + 0.09, 0, 0.012).box(S.charcoal, 0.24, 0.024, 0.38, x, RAIL + 0.13, 0, 0.006);
    for (const z of [-0.13, 0.13]) span.screw(x + Math.sign(x) * 0.08, RAIL + 0.142, z, 'y', 0.013, S.steel);
    span.box(S.charcoal, 0.14, 0.22, 0.09, Math.sign(x) * 1.98, BEAM, 0.145, 0.012);
  }
  span.add(stepper(0.17, 0.2), -1.98, BEAM, 0.19, Math.PI / 2, 0, 0).box(S.alu, 1.9, 0.01, 0.1, 0.7, BEAM + 0.106, -0.02, 0.003);
  span.box(S.charcoal, 0.16, 0.03, 0.12, 2.2, BEAM - 0.13, 0, 0.006).box(S.charcoal, 0.03, 0.2, 0.1, 2.27, BEAM - 0.2, 0, 0.006);
  bridge.add(span.mesh());
  const chainX = dragChain(Math.PI * 0.075 + 1.36, { r: 0.075, width: 0.08, from: 0 });
  chainX.position.set(0, BEAM + 0.134, -0.02);
  bridge.add(chainX);

  const carriage = new THREE.Group();
  const head = new Model();
  head.box(S.charcoal, 0.34, 0.32, 0.028, 0, BEAM, 0.166, 0.01).box(S.alu, 0.18, 0.44, 0.04, 0, BEAM + 0.01, 0.2, 0.008);
  for (const x of [-0.11, 0.11]) for (const y of [-0.066, 0.066]) head.box(S.steel, 0.09, 0.07, 0.034, x, BEAM + y, 0.142, 0.006).screw(x * 1.25, BEAM + y * 1.8, 0.18, 'z', 0.011, S.steel);
  head.box(S.charcoal, 0.07, 0.25, 0.02, 0.12, BEAM + 0.17, 0.12, 0.006).box(S.charcoal, 0.1, 0.02, 0.16, 0.1, BEAM + 0.292, 0.05, 0.004);
  const lens = [RAIL - 0.15, 0.3];
  head.add(visionCamera({ accent: 0x2c55ff, cable: false }).scale(0.62), 0, lens[0], lens[1]);
  head.box(S.charcoal, 0.12, 0.06, 0.05, 0, lens[0] + 0.27, 0.23, 0.006).screw(-0.04, lens[0] + 0.3, 0.232, 'y', 0.008, S.steel);
  head.hose(S.black, [[-0.037, lens[0] + 0.42, 0.275], [-0.037, lens[0] + 0.5, 0.26], [0.0, lens[0] + 0.56, 0.18], [0.07, lens[0] + 0.57, 0.08]], 0.011);
  // Ring light: a housing with a glowing edge
  head.put(turned([[0.105, 0], [0.2, 0], [0.206, 0.006], [0.206, 0.012]], 56), S.black, 0, RAIL - 0.23, lens[1]);
  head.put(turned([[0.206, 0.034], [0.206, 0.062], [0.198, 0.07], [0.112, 0.07], [0.105, 0.062], [0.105, 0]], 56), S.charcoal, 0, RAIL - 0.23, lens[1]);
  for (const x of [-0.15, 0.15]) head.rod(S.steel, 0.009, 0.3, x, RAIL - 0.02, lens[1] - 0.06, 'y', 12).box(S.charcoal, 0.05, 0.03, 0.1, x, RAIL + 0.12, lens[1] - 0.09, 0.006);
  carriage.add(head.mesh());
  const lit = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const band = new THREE.Mesh(turned([[0.203, 0.012], [0.203, 0.034]], 56), lit);
  band.position.set(0, RAIL - 0.23, lens[1]);
  carriage.add(band);
  bridge.add(carriage);
  group.add(bridge);
  // The camera hangs 0.3 in front of the bridge.
  const place = (x, z) => {
    carriage.position.x = x;
    bridge.position.z = z - 0.3;
    chainX.set(x + 0.1);
    chainZ.set(z - 0.3);
  };

  // Light on the board while a picture is taken
  const pool = canvasTexture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 6, 64, 64, 64);
    g.addColorStop(0, 'rgb(255 255 255)');
    g.addColorStop(0.45, 'rgb(150 150 150)');
    g.addColorStop(1, 'rgb(0 0 0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const flash = new THREE.Mesh(new THREE.PlaneGeometry(TW * 1.9, TD * 2.1), new THREE.MeshBasicMaterial({ map: pool, transparent: true, opacity: 0, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending }));
  flash.rotation.x = -Math.PI / 2;
  flash.position.y = FACE + 0.02;
  group.add(flash);

  const outline = (w, d, t) => {
    const s = new THREE.Shape().moveTo(-w / 2, -d / 2).lineTo(w / 2, -d / 2).lineTo(w / 2, d / 2).lineTo(-w / 2, d / 2).closePath();
    s.holes.push(new THREE.Path().moveTo(-w / 2 + t, -d / 2 + t).lineTo(-w / 2 + t, d / 2 - t).lineTo(w / 2 - t, d / 2 - t).lineTo(w / 2 - t, -d / 2 + t).closePath());
    return new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2);
  };
  const marks = new THREE.Group();
  marks.position.y = FACE + 0.012;
  group.add(marks);
  const red = new THREE.MeshBasicMaterial({ color: new THREE.Color(COLORS.ng).multiplyScalar(1.6), transparent: true });

  // Inspection --------------------------------------------------------------------
  const eye = new THREE.OrthographicCamera(-TW / 2, TW / 2, TD / 2, -TD / 2, 0.1, 6);
  eye.up.set(0, 0, -1);
  const target = new THREE.WebGLRenderTarget(PX, PY, { samples: 4 });
  const tiles = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const col = r % 2 ? COLS - 1 - c : c;
      tiles.push({ col, row: r, x: (col + 0.5) * TW - W / 2, z: (r + 0.5) * TD - D / 2, golden: null, found: [], mark: [] });
    }
  }
  function photograph(tile) {
    const pixels = new Uint8Array(PX * PY * 4);
    eye.position.set(tile.x, 3, tile.z);
    eye.lookAt(tile.x, 0, tile.z);
    const keep = renderer.getRenderTarget();
    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.render(shot, eye);
    renderer.readRenderTargetPixels(target, 0, 0, PX, PY, pixels);
    renderer.setRenderTarget(keep);
    return pixels;
  }
  for (const t of tiles) t.golden = photograph(t);

  const view = document.createElement('canvas');
  view.width = COLS * PX;
  view.height = ROWS * PY;
  const g = view.getContext('2d');
  g.fillStyle = '#10141b';
  g.fillRect(0, 0, view.width, view.height);
  const gamma = Uint8Array.from({ length: 256 }, (_, v) => Math.round(255 * Math.pow(v / 255, 1 / 2.2)));
  function draw(tile, pixels) {
    const im = g.createImageData(PX, PY);
    for (let y = 0; y < PY; y++) {
      for (let x = 0; x < PX; x++) {
        const from = ((PY - 1 - y) * PX + x) * 4;
        const to = (y * PX + x) * 4;
        for (let k = 0; k < 3; k++) im.data[to + k] = gamma[pixels[from + k]];
        im.data[to + 3] = 255;
      }
    }
    const ox = tile.col * PX;
    const oy = tile.row * PY;
    g.putImageData(im, ox, oy);
    g.strokeStyle = 'rgba(255,255,255,0.28)';
    g.lineWidth = 1;
    g.strokeRect(ox + 0.5, oy + 0.5, PX - 1, PY - 1);
    g.strokeStyle = '#ff5a40';
    g.lineWidth = 3;
    for (const f of tile.found) g.strokeRect(ox + f.x0 - 5, oy + (PY - 1 - f.y1) - 5, f.x1 - f.x0 + 10, f.y1 - f.y0 + 10);
    screen.texture.needsUpdate = true;
  }
  // Screen behind the machine, showing the picture as it grows
  const screen = panelScreen(view, 1.3, (1.3 * view.height) / view.width);
  screen.group.position.set(1.15, 2.78, -1.7);
  screen.group.rotation.set(-0.04, -0.16, 0);
  const stand = new Model();
  stand.rod(S.charcoal, 0.045, 2.75, 1.1, 1.375, -1.98, 'y', 24).put(turned([[0.26, 0], [0.26, 0.014], [0.06, 0.03], [0.05, 0.06]], 40), S.charcoal, 1.1, 0, -1.98);
  group.add(screen.group, stand.mesh());

  function markDefects(tile) {
    for (const m of tile.mark) {
      m.geometry.dispose();
      marks.remove(m);
    }
    tile.mark = tile.found.map((f) => {
      const w = ((f.x1 - f.x0 + 1) / PX) * TW + 0.08;
      const d = ((f.y1 - f.y0 + 1) / PY) * TD + 0.08;
      const m = new THREE.Mesh(outline(w, d, 0.025), red);
      m.position.set(tile.x - TW / 2 + (((f.x0 + f.x1) / 2 + 0.5) / PX) * TW, 0, tile.z + TD / 2 - (((f.y0 + f.y1) / 2 + 0.5) / PY) * TD);
      marks.add(m);
      return m;
    });
  }

  const listeners = [];
  const HOLD = 0.26;
  let index = 0;
  let t = 0;
  let from = { x: tiles[0].x, z: tiles[0].z };
  let move = 0.01;
  let taken = false;
  let time = 0;
  let shine = 0;
  place(from.x, from.z);

  function update(dt) {
    time += dt;
    t += dt;
    const tile = tiles[index];
    const k = smooth(t / move);
    place(lerp(from.x, tile.x, k), lerp(from.z, tile.z, k));
    if (t >= move && !taken) {
      taken = true;
      const pixels = photograph(tile);
      tile.found = difference(tile.golden, pixels, PX, PY, { threshold: 70, minArea: 18 });
      draw(tile, pixels);
      markDefects(tile);
      flash.position.set(tile.x, FACE + 0.02, tile.z);
      shine = 1;
      const missing = components.filter((c) => !c.present).length;
      listeners.forEach((fn) => fn({ index, tiles: tiles.length, found: tiles.reduce((a, b) => a + (b.found.length ? 1 : 0), 0), missing, done: index === tiles.length - 1 }));
    }
    if (t >= move + HOLD) {
      from = { x: tile.x, z: tile.z };
      index = (index + 1) % tiles.length;
      move = 0.42 + Math.hypot(tiles[index].x - from.x, tiles[index].z - from.z) * 0.3;
      t = 0;
      taken = false;
    }
    shine *= Math.exp(-7 * dt);
    flash.material.opacity = shine * 0.55;
    flash.visible = shine > 0.01;
    lit.color.setRGB(1.5 + shine * 5, 1.55 + shine * 5, 1.7 + shine * 5);
    red.opacity = 0.7 + 0.3 * Math.sin(time * 7);
    for (const c of components) {
      const want = c.present ? 0 : 1;
      if (c.lift === want) continue;
      c.lift = clamp(c.lift + (want ? 1.9 : -1.9) * dt);
      put(c);
    }
  }

  return {
    group,
    update,
    view,
    components,
    onTile: (fn) => listeners.push(fn),
    toggle(c) {
      c.present = !c.present;
      show(c);
      return c;
    },
    restore() {
      for (const c of components) if (!c.present) this.toggle(c);
    },
    pick(raycaster) {
      const hit = raycaster.intersectObjects(sets, false).find((h) => h.object.userData.list[h.instanceId].present);
      return hit ? hit.object.userData.list[hit.instanceId] : null;
    },
  };
}
