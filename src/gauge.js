// Experience as something to measure: a stack of gauge blocks on a granite plate, read by a digital height gauge.
import * as THREE from 'three';
import { Model, S, canvasTexture, plate, roundShape, seeded, smooth, surf, tone, turned } from './kit.js';
import { granite } from './things.js';
import { HALF, gaugeAt, reading } from './years.js';

const SANS = '"Archivo Variable", system-ui, sans-serif';
const STACK = -0.72; // the middle of the stack
const DEEP = { engineer: 1.1, intern: 1.32, freelance: 1.44, college: 1.56, leaf: 2.3 };
const REACH = 0.97; // from the beam to the tip

const BLUE = surf(0x2f5cf5, 0.5, 0.33, 0.12, 0.35);
const ORANGE = surf(0xf2661f, 0.5, 0.33, 0.12, 0.35);
const GREEN = surf(0x22a56a, 0.5, 0.33, 0.12, 0.35);
const BLOCK = surf(0xc3c9cd, 0.5, 0.34, 0.1, 0.45);
const LEAF = surf(0xe6b34a, 0.7, 0.3, 0.05, 0.35);

/** Words cut into a face and filled with paint: a dark edge above each letter, a light one below. */
function engraved(w, h, draw, { size = 420, cut = [] } = {}) {
  const map = canvasTexture(Math.round(w * size), Math.round(h * size), (c, cw, ch) => {
    const k = size;
    for (const [dy, style] of [[-0.004, 'rgb(0 0 0 / 0.5)'], [0.004, 'rgb(255 255 255 / 0.35)'], [0, null]]) {
      c.save();
      c.translate(0, dy * k);
      draw(c, k, style);
      c.restore();
    }
    // Between two plates there is nothing to print on.
    for (const y of cut) c.clearRect(0, ch - (y + 0.007) * k, cw, 0.014 * k);
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, transparent: true, depthWrite: false, roughness: 0.6, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.receiveShadow = true;
  return m;
}
const words = (c, k, text, x, y, size, { weight = 760, color, style, align = 'left', most = 9 }) => {
  if ('fontStretch' in c) c.fontStretch = 'expanded';
  c.font = `${weight} ${size * k}px ${SANS}`;
  const wide = c.measureText(text).width / k;
  if (wide > most) c.font = `${weight} ${(size * k * most) / wide}px ${SANS}`;
  c.textAlign = align;
  c.textBaseline = 'alphabetic';
  c.fillStyle = style ?? color;
  c.fillText(text, x * k, y * k);
};

/** The blocks. `last` is the newest plate, which comes down on its own. */
function blocks(stack) {
  const { steps: [job, beside, intern, leaf, college], month, plates } = stack;
  const group = new THREE.Group();
  const random = seeded(12);
  const shift = () => (random() - 0.5) * 0.007;
  const m = new Model();
  // Four years of college, with the first internship as a brass leaf in the middle.
  for (let i = 0; i < 4; i++) {
    const y = i + (i > 1 ? stack.leaf : 0);
    m.put(plate(roundShape(HALF.college * 2, DEEP.college, 0.03), 0.992, 0.016, 5), tone(BLOCK, [0xb4babf, 0xaab1b7, 0xb9bfc4, 0xafb6bb][i]), STACK, y + 0.5, 0, -Math.PI / 2);
  }
  for (const [from, n, half, deep, s] of [[intern.from, 2, HALF.intern, DEEP.intern, ORANGE], [job.from, plates - 1, HALF.engineer, DEEP.engineer, BLUE]]) {
    for (let i = 0; i < n; i++) {
      const c = s.color.clone().multiplyScalar(0.93 + random() * 0.14);
      const still = half === HALF.engineer && i === stack.beside; // it sits in its rim
      const [dx, dz] = [shift(), shift()].map((d) => (still ? 0 : d));
      m.put(plate(roundShape(half * 2, deep, 0.028), month - 0.005, 0.008, 4), { ...s, color: c }, STACK + dx, from + (i + 0.5) * month, dz, -Math.PI / 2);
    }
  }
  const shape = roundShape(HALF.leaf * 2, DEEP.leaf, 0.12);
  const hole = new THREE.Path();
  hole.absarc(HALF.leaf - 0.15, -DEEP.leaf / 2 + 0.15, 0.055, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  m.put(plate(shape, stack.leaf - 0.002, 0.004, 10), LEAF, STACK, leaf.from + stack.leaf / 2, 0, -Math.PI / 2);

  const last = new THREE.Group();
  const newest = new Model().put(plate(roundShape(HALF.engineer * 2, DEEP.engineer, 0.028), month - 0.005, 0.008, 4), { ...BLUE, color: new THREE.Color(0x4b76ff) }, 0, 0, 0, -Math.PI / 2);
  // The freelance month: a green rim, in one piece with the blue plate inside it. It comes down with the newest plate if it is that one.
  const ring = roundShape(HALF.freelance * 2, DEEP.freelance, 0.04);
  ring.holes.push(roundShape(HALF.engineer * 2 + 0.004, DEEP.engineer + 0.004, 0.03));
  const rim = plate(ring, month - 0.005, 0.008, 5);
  const print = engraved(HALF.freelance * 2, month, (c, k, style) => {
    const ink = { color: '#f2fff8', style };
    words(c, k, 'HAL', 0.1, month - 0.0105, 0.086, ink);
    words(c, k, 'NOV 2026', HALF.freelance * 2 - 0.1, month - 0.0105, 0.086, { ...ink, weight: 520, align: 'right' });
  }, { size: 640 });
  if (stack.beside === plates - 1) {
    newest.put(rim, GREEN, 0, 0, 0, -Math.PI / 2);
    print.position.z = DEEP.freelance / 2 + 0.0015;
    last.add(print);
  } else {
    m.put(rim, GREEN, STACK, beside.from + month / 2, 0, -Math.PI / 2);
    print.position.set(STACK, beside.from + month / 2, DEEP.freelance / 2 + 0.0015);
    group.add(print);
  }
  group.add(m.mesh());
  last.add(newest.mesh());
  last.position.set(STACK, stack.top - month / 2, 0);
  group.add(last);

  // Names on the fronts
  const face = (deep, y, h, m) => {
    m.position.set(STACK, y + h / 2, deep / 2 + 0.0015);
    group.add(m);
  };
  // The small lines fit on one plate each, the name of the company goes over two.
  const white = '#f1f5ff';
  const joints = Array.from({ length: plates }, (_, i) => i * month);
  const high = 8 * month;
  const line = (n) => high - n * month - 0.0105;
  if (plates > 8) {
    face(DEEP.engineer, job.from, high, engraved(HALF.engineer * 2, high, (c, k, style) => {
      words(c, k, 'SENSOVISION', 0.09, line(5) - 0.004, 0.203, { color: white, style, most: 1.28 });
      words(c, k, 'SOFTWARE ENGINEER', 0.094, line(3), 0.086, { color: white, style, weight: 680 });
      words(c, k, 'AI AND COMPUTER VISION', 0.094, line(2), 0.086, { color: white, style, weight: 520, most: 1.27 });
    }, { size: 640, cut: joints }));
  }
  face(DEEP.intern, intern.from, month, engraved(HALF.intern * 2, month, (c, k, style) => {
    const ink = { color: '#fff6ee', style };
    words(c, k, 'INTERN', 0.1, month - 0.0105, 0.086, ink);
    words(c, k, 'SEP TO NOV 2025', HALF.intern * 2 - 0.1, month - 0.0105, 0.086, { ...ink, weight: 520, align: 'right' });
  }, { size: 640 }));
  for (let i = 0; i < 4; i++) {
    face(DEEP.college, i + (i > 1 ? stack.leaf : 0), 1, engraved(HALF.college * 2, 1, (c, k, style) => {
      const ink = { color: '#1a1f26', style };
      words(c, k, `YEAR ${i + 1}`, HALF.college * 2 - 0.12, 0.86, 0.13, { ...ink, align: 'right' });
      if (i === 3) {
        words(c, k, 'B.TECH', 0.11, 0.34, 0.24, ink);
        words(c, k, 'AI AND MACHINE LEARNING', 0.118, 0.5, 0.094, { ...ink, weight: 640 });
      }
    }, { size: 380 }));
  }
  // ... and on the part of the leaf that sticks out in front
  const strip = (DEEP.leaf - DEEP.college) / 2;
  const name = engraved(HALF.leaf * 2, strip, (c, k, style) => {
    const ink = { color: '#2b1c05', style };
    words(c, k, 'TORC INFOTECH', 0.14, 0.165, 0.125, ink);
    words(c, k, 'KOCHI, MAY 2023', 0.144, 0.295, 0.088, { ...ink, weight: 620 });
  }, { size: 560 });
  name.rotation.x = -Math.PI / 2;
  name.position.set(STACK, leaf.to + 0.0012, DEEP.college / 2 + strip / 2);
  group.add(name);
  return { group, last };
}

// The display ----------------------------------------------------------------------------
const BARS = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
const [LW, LH] = [768, 288];
function display() {
  const canvas = document.createElement('canvas');
  canvas.width = LW;
  canvas.height = LH;
  const c = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  /** One seven-segment digit; bars that are off still show faintly, as on a real display. */
  const digit = (x, y, w, h, on) => {
    const t = h * 0.115;
    const half = h / 2;
    const bar = (points) => {
      c.beginPath();
      for (const [px, py] of points) c.lineTo(x + px + (h - py) * 0.09, y + py);
      c.fill();
    };
    const flat = (yy) => [[t * 0.62, yy], [t * 1.12, yy - t / 2], [w - t * 1.12, yy - t / 2], [w - t * 0.62, yy], [w - t * 1.12, yy + t / 2], [t * 1.12, yy + t / 2]];
    const tall = (xx, a, b) => [[xx, a + t * 0.12], [xx + t / 2, a + t * 0.62], [xx + t / 2, b - t * 0.62], [xx, b - t * 0.12], [xx - t / 2, b - t * 0.62], [xx - t / 2, a + t * 0.62]];
    const all = { a: flat(t / 2), g: flat(half), d: flat(h - t / 2), f: tall(t / 2, t / 2, half), b: tall(w - t / 2, t / 2, half), e: tall(t / 2, half, h - t / 2), c: tall(w - t / 2, half, h - t / 2) };
    for (const [name, points] of Object.entries(all)) {
      c.fillStyle = on.includes(name) ? '#11161a' : 'rgb(17 22 26 / 0.045)';
      bar(points);
    }
  };
  let shown = '';
  return {
    texture,
    draw(label, value, unit) {
      const key = `${label}|${value}|${unit}`;
      if (key === shown) return;
      shown = key;
      const g = c.createLinearGradient(0, 0, 0, LH);
      g.addColorStop(0, '#b9c6b4');
      g.addColorStop(1, '#a7b6a5');
      c.fillStyle = g;
      c.fillRect(0, 0, LW, LH);
      c.fillStyle = '#11161a';
      c.textBaseline = 'alphabetic';
      c.font = `680 37px ${SANS}`;
      if ('letterSpacing' in c) c.letterSpacing = '1px';
      c.textAlign = 'left';
      c.fillText(label, 30, 56);
      // Battery
      c.lineWidth = 4;
      c.strokeStyle = '#11161a';
      c.strokeRect(LW - 88, 31, 48, 24);
      c.fillRect(LW - 38, 38, 6, 10);
      for (let i = 0; i < 3; i++) c.fillRect(LW - 82 + i * 14, 37, 10, 12);
      const [w, h, step] = [82, 158, 106];
      const digits = value.replace('.', '').padStart(4);
      const point = value.includes('.') ? 4 - value.split('.')[1].length : 9;
      let x = 34;
      [...digits].forEach((d, i) => {
        digit(x, 92, w, h, BARS[d] ?? '');
        x += step;
        if (i + 1 !== point) return;
        c.fillStyle = '#11161a';
        c.beginPath();
        c.arc(x - 9, 92 + h - 9, 10.5, 0, 7);
        c.fill();
        x += 14;
      });
      c.fillStyle = '#11161a';
      c.font = `700 58px ${SANS}`;
      if ('letterSpacing' in c) c.letterSpacing = '0px';
      c.fillText(unit, x + 14, 92 + h - 2);
      texture.needsUpdate = true;
    },
  };
}

/** The height gauge. Its origin is on the plate, below the beam; `head` slides on the beam, with its tip at y = 0. */
function heightGauge(length) {
  const cast = surf(0x4d5660, 0.12, 0.42, 0.7);
  const still = new Model();
  const s = new THREE.Shape([[-0.5, 0], [0.76, 0], [0.76, 0.17], [0.58, 0.36], [-0.3, 0.36], [-0.5, 0.2]].map(([x, y]) => new THREE.Vector2(x, y)));
  still.put(plate(s, 1.26, 0.035, 2), cast, 0, 0.003, 0);
  still.box(surf(0x23272d, 0.05, 0.6, 0.5), 1.0, 0.075, 0.03, 0.12, 0.11, 0.628, 0.012);
  // Clamp that holds the beam
  still.box(cast, 0.62, 0.2, 0.44, 0.1, 0.45, -0.02, 0.03);
  for (const x of [-0.14, 0.34]) still.screw(x, 0.47, 0.2, 'z', 0.034, S.steel);
  still.box(S.steel, 0.3, length - 0.3, 0.14, 0.1, length / 2 + 0.15, -0.02, 0.008);
  still.box(S.black, 0.36, 0.08, 0.2, 0.1, length + 0.02, -0.02, 0.02);
  const group = new THREE.Group();
  group.add(still.mesh());

  const from = 0.55;
  const [w, h] = [0.284, length - from - 0.02];
  const scale = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({
    map: canvasTexture(256, 4096, (c, cw, ch) => {
      const k = ch / h;
      const across = cw / w;
      c.fillStyle = '#d9dcdd';
      c.fillRect(0, 0, cw, ch);
      c.fillStyle = '#14181d';
      for (let i = Math.ceil(from * 12); i < length * 12; i++) {
        const y = ch - (i / 12 - from) * k;
        const long = i % 12 ? (i % 6 ? (i % 3 ? 0.07 : 0.1) : 0.13) : 0.17;
        c.fillRect(cw - long * across, y - (i % 12 ? 3 : 4.5), long * across, i % 12 ? 6 : 9);
        if (i % 12 === 0) {
          c.save();
          c.translate(0.056 * across, y);
          c.scale(across / k, 1);
          words(c, k, String(i / 12), 0, 0.043, 0.13, { color: '#14181d', align: 'center' });
          c.restore();
        }
      }
    }),
    roughness: 0.4, metalness: 0.35,
  }));
  scale.position.set(0.1, from + h / 2, 0.0515);
  scale.receiveShadow = true;
  group.add(scale);

  // The measuring head -------------------------------------------------------------------
  const head = new THREE.Group();
  const m = new Model();
  const shell = surf(0x2a2f36, 0.05, 0.4, 0.45);
  const [x, y, z] = [0.1, 0.36, 0.03];
  m.put(plate(roundShape(1.06, 0.86, 0.07), 0.36, 0.022, 6), shell, x, y, z);
  m.put(plate(roundShape(0.98, 0.78, 0.05), 0.03, 0.008, 6), surf(0xc9ced1, 0.1, 0.4, 0.3), x, y, z + 0.182);
  m.put(plate(roundShape(0.9, 0.4, 0.035), 0.02, 0.006, 6), S.black, x, y + 0.155, z + 0.2);
  // Keys
  [[0xf3b61f, 'ZERO'], [0xe8eaea, 'HOLD'], [0xe8eaea, 'UNIT'], [0xe5402c, 'ON']].forEach(([color, text], i) => {
    const at = x - 0.33 + i * 0.22;
    m.put(plate(roundShape(0.13, 0.075, 0.036), 0.03, 0.008, 6), surf(color, 0, 0.42), at, y - 0.165, z + 0.205);
    const print = engraved(0.2, 0.06, (c, k, style) => words(c, k, text, 0.1, 0.044, 0.036, { color: '#1b2026', style: style && 'rgb(0 0 0 / 0)', align: 'center', weight: 700 }), { size: 900 });
    print.position.set(at, y - 0.255, z + 0.1985);
    head.add(print);
  });
  // Clamp screw on top, guide with its gib screws on the side
  m.put(turned([[0.026, 0], [0.026, 0.05], [0.06, 0.056], [0.066, 0.066], [0.066, 0.118], [0.06, 0.13], [0, 0.132]], 28), S.black, x + 0.3, y + 0.43, z);
  for (let i = 0; i < 22; i++) m.put(new THREE.BoxGeometry(0.008, 0.05, 0.01), S.charcoal, x + 0.3 + Math.cos((i / 22) * 6.283) * 0.066, y + 0.522, z + Math.sin((i / 22) * 6.283) * 0.066, 0, (-i / 22) * 6.283, 0);
  // Arm, clamp box and the hard metal tip that touches the blocks
  m.box(S.steel, 0.34, 0.15, 0.17, -0.5, 0.075, 0.12, 0.012);
  m.box(surf(0x6e767d, 0.9, 0.4, 0.3), 0.17, 0.23, 0.24, -0.6, 0.085, 0.12, 0.016);
  m.put(turned([[0.02, 0], [0.02, 0.03], [0.046, 0.036], [0.05, 0.044], [0.05, 0.082], [0.044, 0.09], [0, 0.092]], 24), S.black, -0.6, 0.2, 0.12);
  const tip = new THREE.Shape([[-REACH, 0], [-REACH, 0.01], [-REACH + 0.13, 0.075], [-0.5, 0.075], [-0.5, 0]].map(([a, b]) => new THREE.Vector2(a, b)));
  m.put(plate(tip, 0.13, 0.003, 1), surf(0x8d949a, 1, 0.24, 0.02, 0.35), 0, 0, 0.12);
  head.add(m.mesh());
  const screen = display();
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.832, 0.312), new THREE.MeshStandardMaterial({ map: screen.texture, emissiveMap: screen.texture, emissive: 0xffffff, emissiveIntensity: 0.42, roughness: 0.22, metalness: 0 }));
  lcd.position.set(x, y + 0.155, z + 0.2115);
  head.add(lcd);
  // Wheel that drives the head up and down
  const wheel = new Model();
  wheel.put(turned([[0.05, 0], [0.05, 0.05], [0.15, 0.056], [0.162, 0.066], [0.162, 0.112], [0.15, 0.122], [0.1, 0.122], [0.094, 0.112], [0, 0.112]], 40), S.black);
  for (let i = 0; i < 40; i++) wheel.put(new THREE.BoxGeometry(0.008, 0.044, 0.012), S.charcoal, Math.cos((i / 40) * 6.283) * 0.162, 0.089, Math.sin((i / 40) * 6.283) * 0.162, 0, (-i / 40) * 6.283, 0);
  wheel.put(turned([[0.02, 0], [0.02, 0.02], [0.028, 0.03], [0.03, 0.08], [0.022, 0.092], [0, 0.092]], 18), S.steel, 0.105, 0.118, 0);
  const drive = wheel.mesh();
  const axle = new THREE.Group();
  axle.rotation.z = -Math.PI / 2;
  axle.position.set(x + 0.52, y - 0.12, z);
  axle.add(drive);
  head.add(axle);
  group.add(head);
  return { group, head, drive, screen };
}

export function createGauge({ environment, small, stack }) {
  const scene = new THREE.Scene();
  const dark = 0x0b0f15;
  scene.background = new THREE.Color(dark);
  scene.fog = new THREE.Fog(dark, 15, 30);
  scene.environment = environment;
  scene.environmentIntensity = 0.62;

  const slab = granite(7.6, 0.62, 3.9);
  slab.position.set(0.1, -0.31, 0);
  // A soft light on the wall behind, so the dark parts keep their outline.
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(34, 22), new THREE.MeshBasicMaterial({
    fog: false, depthWrite: false,
    map: canvasTexture(256, 256, (c) => {
      const g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
      g.addColorStop(0, '#27364d');
      g.addColorStop(0.45, '#16202e');
      g.addColorStop(1, '#0b0f15');
      c.fillStyle = g;
      c.fillRect(0, 0, 256, 256);
    }),
  }));
  wall.position.set(0.6, 3, -7);
  const { group, last } = blocks(stack);
  const tool = heightGauge(stack.top + 1.15);
  scene.add(slab, wall, group, tool.group);

  // A lamp on an arm: it goes up and down with the measurement.
  const key = new THREE.SpotLight(0xfff0dd, 3.6, 0, 0.36, 0.9, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  key.shadow.camera.near = 4;
  key.shadow.camera.far = 18;
  key.shadow.radius = 4;
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.012;
  const rim = new THREE.DirectionalLight(0x86a4ff, 1.5);
  rim.position.set(3.6, 8, -5.5);
  const soft = new THREE.DirectionalLight(0xe3ebff, 0.7);
  soft.position.set(3.2, 2.5, 8);
  scene.add(key, key.target, rim, soft);

  let turn = 0;
  let height = stack.top;
  return {
    scene,
    /** `k` from -1 (coming in) through 0 to the last step of the list; `middle` is the height in view. */
    update(k, middle) {
      const at = gaugeAt(k, stack);
      key.position.set(-3.9, middle + 5.2, 7.4);
      key.target.position.set(0, middle, 0);
      key.angle = 0.3 + 0.12 * smooth(k - stack.steps.length + 2);
      tool.group.position.x = STACK + at.x + REACH;
      tool.head.position.y = at.y;
      turn += (at.y - height) * 7;
      height = at.y;
      tool.drive.rotation.y = turn;
      last.position.y = stack.top - stack.month / 2 + (1 - at.land) * 1.5;
      last.rotation.set((1 - at.land) * 0.16, (1 - at.land) * 0.5, (1 - at.land) * -0.1);
      const step = stack.steps[at.step];
      tool.screen.draw(step.label, reading(step, at.y), step.unit);
    },
  };
}
