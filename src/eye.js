import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TAU, canvasTexture, clamp, damp, flangeGeometry, lerp, offscreen, rbox, seeded, smooth } from './kit.js';

// The inspection camera: every part sits around the optical axis (z, the lens looks along +z).

/** Turned part from [radius, depth] pairs, with crisp edges between them. */
function turned(points, seg = 96) {
  const pieces = [];
  for (let i = 0; i + 1 < points.length; i++) {
    const [a, b] = [points[i], points[i + 1]];
    pieces.push(new THREE.LatheGeometry([new THREE.Vector2(...a), new THREE.Vector2(...b)], seg));
  }
  return mergeGeometries(pieces).rotateX(Math.PI / 2);
}
/** Ring with a small chamfer on every edge. */
const ring = (ri, ro, z0, z1, c = 0.01, seg = 96) =>
  turned([[ri + c, z0], [ro - c, z0], [ro, z0 + c], [ro, z1 - c], [ro - c, z1], [ri + c, z1], [ri, z1 - c], [ri, z0 + c], [ri + c, z0]], seg);

/** Grip ring with straight ribs. */
function grip(ri, ro, z0, z1, ribs) {
  const s = new THREE.Shape();
  const step = TAU / ribs;
  for (let i = 0; i < ribs; i++) {
    for (const [f, r] of [[0, ro - 0.022], [0.18, ro], [0.62, ro], [0.8, ro - 0.022]]) {
      const a = (i + f) * step;
      s[i || f ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
  }
  s.closePath();
  s.holes.push(new THREE.Path().absarc(0, 0, ri, 0, TAU, true));
  return new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false, curveSegments: 64 }).translate(0, 0, z0);
}

function roundedSquare(half, r, notch) {
  const s = new THREE.Shape();
  const corner = (cx, cy, a) => s.absarc(cx, cy, r, a, a + Math.PI / 2, false);
  const c = half - r;
  // Cooling grooves run along the housing, on all sides but the bottom.
  const grooves = (dx, dy, nx, ny) => {
    if (!notch) return;
    for (let i = -3; i <= 3; i++) {
      for (const [t, d] of [[-0.028, 0], [-0.028, notch], [0.028, notch], [0.028, 0]]) {
        const at = i * 0.125 + t;
        s.lineTo(dx * at + nx * (half - d), dy * at + ny * (half - d));
      }
    }
  };
  s.moveTo(-c, -half);
  s.lineTo(c, -half);
  corner(c, -c, -Math.PI / 2);
  grooves(0, 1, 1, 0);
  corner(c, c, 0);
  grooves(-1, 0, 0, 1);
  corner(-c, c, Math.PI / 2);
  grooves(0, -1, -1, 0);
  corner(-c, -c, Math.PI);
  return s;
}
function extruded(shape, z0, z1, bevel = 0.012, curve = 10) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: z1 - z0 - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: curve,
  });
  return g.translate(0, 0, z0 + bevel);
}

/** Glass element: two curved faces and a ground edge. */
function element(r, front, back, edge, z) {
  const cap = (bulge, side) => {
    const p = [];
    for (let i = 0; i <= 24; i++) {
      const x = (i / 24) * r;
      p.push(new THREE.Vector2(x, side * (edge / 2 + bulge * (1 - (x / r) ** 2))));
    }
    return new THREE.LatheGeometry(side < 0 ? p : p.reverse(), 72);
  };
  const rim = new THREE.LatheGeometry([new THREE.Vector2(r, -edge / 2), new THREE.Vector2(r, edge / 2)], 72);
  return mergeGeometries([cap(back, -1), rim, cap(front, 1)]).rotateX(Math.PI / 2).translate(0, 0, z);
}

/** Soft boxes around the camera, seen only in its reflections. */
function studio(renderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0.34, 0.355, 0.37);
  const panel = (w, h, x, y, z, power, tint = [1, 1, 1]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(...tint.map((v) => v * power)), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    scene.add(m);
  };
  panel(9, 5, 0, 8, 2, 5.5);
  panel(2.2, 9, -8, 1.5, 3.5, 7);
  panel(1.1, 9, 8, 1, 2, 8);
  panel(3, 3, 3.5, 3, 9, 3.2, [0.86, 0.93, 1.1]);
  panel(16, 16, 0, -8, 0, 0.1);
  panel(12, 3, 0, 2, -9, 2.4);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const texture = pmrem.fromScene(scene, 0.015).texture;
  pmrem.dispose();
  return texture;
}

const FONT = '"Archivo Variable", sans-serif';
const printed = [];
/** Canvas texture that is drawn again once the page font has loaded. */
function lettering(w, h, draw) {
  const t = canvasTexture(w, h, draw);
  printed.push(() => {
    const c = t.image.getContext('2d');
    c.reset();
    draw(c, w, h);
    t.needsUpdate = true;
  });
  return t;
}
/** Words set around a circle, as engraved on a lens front. */
const engraved = (words) =>
  lettering(1024, 1024, (c) => {
    c.fillStyle = '#e8ecee';
    c.font = `600 50px ${FONT}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.translate(512, 512);
    words.forEach(([text, at]) => {
      const widths = [...text].map((ch) => c.measureText(ch).width + 6);
      let a = at - widths.reduce((s, w) => s + w, 0) / 2 / 440;
      [...text].forEach((ch, i) => {
        a += widths[i] / 2 / 440;
        c.save();
        c.rotate(a);
        c.fillText(ch, 0, -440);
        c.restore();
        a += widths[i] / 2 / 440;
      });
    });
  });
/** A scale printed around a barrel. */
const scale = (marks, repeat) =>
  lettering(2048, 128, (c, w, h) => {
    c.fillStyle = '#e8ecee';
    c.font = `600 54px ${FONT}`;
    c.textAlign = 'center';
    const step = w / (marks.length * repeat);
    for (let i = 0; i < marks.length * repeat; i++) {
      c.fillText(marks[i % marks.length], (i + 0.5) * step, 62);
      c.fillRect((i + 0.5) * step - 2, 84, 4, h - 84);
    }
  });

/** The parts, front to back: how far each moves out, and where its label is attached. */
export const PARTS = [
  { name: 'light', out: 1.75, tag: [0, 1.02, 1.35] },
  { name: 'front', out: 1.38 },
  { name: 'barrel', out: 0.98, tag: [0, -0.56, 0.95] },
  { name: 'middle', out: 0.72 },
  { name: 'iris', out: 0.55, tag: [0, 0.56, 0.56] },
  { name: 'mount', out: 0.12 },
  { name: 'plate', out: -0.3 },
  { name: 'sensor', out: -0.62, tag: [0, -0.5, -0.3] },
  { name: 'board', out: -1.05, tag: [0, 0.5, -0.66] },
  { name: 'shell', out: -1.75 },
  { name: 'back', out: -2.25 },
];

const F_MIN = 1.4;
const F_MAX = 16;
/** Slider position (0 closed, 1 open) to f-number and back to the radius of the hole. */
export const fStop = (open) => F_MAX * (F_MIN / F_MAX) ** open;
const hole = (f) => 0.33 * (F_MIN / f) ** 0.8;

export function createEye({ renderer, small }) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xd5dbdd);
  scene.environment = studio(renderer);

  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(-3.5, 6, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 16 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.012;
  key.shadow.radius = 4;
  scene.add(key);
  const edge = new THREE.DirectionalLight(0xbfd2ff, 0);
  edge.position.set(5, 2.5, -4);
  scene.add(edge);

  const std = (color, metalness, roughness, more) => new THREE.MeshStandardMaterial({ color, metalness, roughness, ...more });
  const black = std(0x1b1e22, 0.55, 0.42);
  const rubber = std(0x15171a, 0.1, 0.62);
  const satin = std(0xcfd4d7, 0.88, 0.36);
  const steel = std(0xb8bec2, 1, 0.24);
  const gold = std(0xd9a94a, 1, 0.3);
  const red = std(0xd9230f, 0.35, 0.36);
  const chip = std(0x16181b, 0.1, 0.5);
  const pcb = std(0x0d3b2c, 0.1, 0.48);
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x8fa6d8, metalness: 0.1, roughness: 0.03, transparent: true, opacity: 0.3, envMapIntensity: 2.4,
    iridescence: 1, iridescenceIOR: 1.9, iridescenceThicknessMaximum: 260, iridescenceThicknessMinimum: 260, depthWrite: false,
  });

  const body = new THREE.Group();
  scene.add(body);
  const parts = Object.fromEntries(
    PARTS.map((p) => {
      const g = new THREE.Group();
      g.name = p.name;
      body.add(g);
      return [p.name, g];
    }),
  );
  const put = (where, geometry, material, shadow = true) => {
    const m = new THREE.Mesh(geometry, material);
    m.castShadow = m.receiveShadow = shadow;
    parts[where].add(m);
    return m;
  };
  const screw = new THREE.CylinderGeometry(0.042, 0.042, 0.03, 24).rotateX(Math.PI / 2);
  const socket = new THREE.CircleGeometry(0.022, 6);
  const screws = (where, half, z, side = 1) => {
    for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      put(where, screw, steel).position.set(x * half, y * half, z);
      const s = put(where, socket, chip, false);
      s.position.set(x * half, y * half, z + side * 0.0155);
      if (side < 0) s.rotation.y = Math.PI;
    }
  };

  // Ring light ---------------------------------------------------------------------------
  put('light', turned([[0.62, 1.2], [1.0, 1.2], [1.03, 1.23], [1.03, 1.5], [1.01, 1.52], [0.985, 1.52], [0.985, 1.47], [0.655, 1.47], [0.655, 1.52], [0.63, 1.52], [0.62, 1.51], [0.62, 1.2]]), black);
  for (const z of [1.27, 1.315, 1.36]) put('light', ring(0.99, 1.045, z, z + 0.022, 0.004), black);
  const leds = [];
  for (const [r, n] of [[0.705, 34], [0.785, 38], [0.865, 42], [0.94, 46]]) for (let i = 0; i < n; i++) leds.push([r, ((i + (n % 4) / 4) / n) * TAU]);
  const reflector = std(0xaeb8c0, 0.1, 0.5, { emissive: 0xeaf1ff });
  put('light', new THREE.RingGeometry(0.655, 0.985, 96).translate(0, 0, 1.4715), reflector, false);
  const dome = std(0xffffff, 0, 0.25, { emissive: 0xf2f6ff });
  const lamps = new THREE.InstancedMesh(new THREE.SphereGeometry(0.024, 14, 8, 0, TAU, 0, Math.PI / 2).rotateX(Math.PI / 2), dome, leds.length);
  const m4 = new THREE.Matrix4();
  leds.forEach(([r, a], i) => lamps.setMatrixAt(i, m4.makeTranslation(Math.cos(a) * r, Math.sin(a) * r, 1.472)));
  parts.light.add(lamps);
  const plug = new THREE.Group();
  for (const [r, h, y, m] of [[0.085, 0.1, 0.05, black], [0.065, 0.13, 0.16, steel], [0.045, 0.16, 0.29, rubber]]) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28), m);
    c.position.y = y;
    c.castShadow = true;
    plug.add(c);
  }
  plug.position.set(Math.cos(-0.5) * 1.02, Math.sin(-0.5) * 1.02, 1.34);
  plug.rotation.z = -0.5 - Math.PI / 2;
  parts.light.add(plug);

  // Lens ---------------------------------------------------------------------------------
  put('barrel', turned([[0.43, 0.62], [0.485, 0.62], [0.5, 0.635], [0.5, 1.29], [0.55, 1.31], [0.56, 1.32], [0.56, 1.44], [0.55, 1.45], [0.525, 1.45], [0.5, 1.415], [0.385, 1.395], [0.385, 1.3], [0.43, 1.28], [0.43, 0.62]]), black);
  for (let i = 0; i < 3; i++) put('barrel', turned([[0.385 + i * 0.008, 1.396 - i * 0.02], [0.375, 1.386 - i * 0.02]]), black, false);
  put('barrel', grip(0.45, 0.545, 0.72, 0.99, 56), rubber);
  put('barrel', ring(0.49, 0.512, 1.235, 1.262, 0.004), red);
  const print = (map) => std(0xffffff, 0, 0.6, { map, transparent: true, depthWrite: false });
  const wrap = (r, z0, z1) => new THREE.CylinderGeometry(r, r, z1 - z0, 96, 1, true).rotateX(Math.PI / 2).translate(0, 0, (z0 + z1) / 2);
  put('barrel', wrap(0.502, 1.03, 1.2), print(scale(['0.2', '0.3', '0.5', '1', '2', '∞'], 2)), false);
  put('barrel', new THREE.RingGeometry(0.38, 0.5, 96).translate(0, 0, 1.417), print(engraved([['25 mm  1:1.4', 0], ['C-MOUNT', Math.PI]])), false).scale.setScalar(1);
  put('front', element(0.375, 0.07, 0.015, 0.05, 1.32), glass, false);
  put('front', ring(0.372, 0.39, 1.285, 1.345, 0.005), black);
  put('middle', element(0.35, 0.02, 0.06, 0.05, 0.86), glass, false);
  put('middle', ring(0.348, 0.41, 0.82, 0.9, 0.006), satin);

  // Aperture: each blade swings on its own pin, as in a real lens.
  put('iris', ring(0.37, 0.485, 0.505, 0.535, 0.006), black);
  put('iris', ring(0.455, 0.49, 0.535, 0.6, 0.006), satin);
  const PIN = 0.445;
  const BLADES = 9;
  const RI = 0.345;
  const leaf = new THREE.Shape();
  leaf.absarc(0, 0, 0.5, -0.12, 2.35, false);
  leaf.absarc(0, 0, RI, 2.35, -0.12, true);
  const leafGeometry = new THREE.ExtrudeGeometry(leaf, { depth: 0.002, bevelEnabled: false, curveSegments: 40 }).translate(-PIN, 0, 0);
  const leafMaterial = std(0x8d959c, 0.8, 0.42, { side: THREE.DoubleSide });
  const blades = Array.from({ length: BLADES }, (_, i) => {
    const a = (i / BLADES) * TAU;
    const pin = new THREE.Group();
    pin.position.set(Math.cos(a) * PIN, Math.sin(a) * PIN, 0.542 + i * 0.0035);
    const b = new THREE.Mesh(leafGeometry, leafMaterial);
    b.receiveShadow = true;
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.05 - i * 0.003, 16).rotateX(Math.PI / 2), steel);
    pin.add(b, head);
    pin.userData.a = a;
    parts.iris.add(pin);
    return pin;
  });
  function setHole(r) {
    // The inner edge of a blade is a circle; swinging it by `turn` brings it `RI - r` closer to the axis.
    const turn = 2 * Math.asin(clamp((RI - r) / (2 * PIN), 0, 1));
    for (const b of blades) b.rotation.z = b.userData.a + turn;
  }

  put('mount', turned([[0.3, -0.08], [0.33, -0.08], [0.335, 0.03], [0.48, 0.03], [0.5, 0.05], [0.5, 0.3], [0.49, 0.31], [0.47, 0.32], [0.47, 0.5], [0.35, 0.5], [0.3, 0.3], [0.3, -0.08]]), black);
  for (let i = 0; i < 6; i++) put('mount', ring(0.325, 0.345, -0.078 + i * 0.017, -0.07 + i * 0.017, 0.003), steel);
  put('mount', grip(0.46, 0.53, 0.33, 0.47, 48), rubber);
  put('mount', wrap(0.502, 0.1, 0.27), print(scale(['16', '11', '8', '5.6', '4', '2.8', '2', '1.4'], 2)), false);
  put('mount', element(0.28, 0.05, 0.03, 0.05, 0.2), glass, false);

  // Housing, sensor and electronics --------------------------------------------------------
  const face = roundedSquare(0.62, 0.1);
  face.holes.push(new THREE.Path().absarc(0, 0, 0.35, 0, TAU, true));
  put('plate', extruded(face, -0.2, 0, 0.014, 36), satin);
  put('plate', ring(0.35, 0.44, -0.03, 0.028, 0.008), steel);
  screws('plate', 0.49, 0.008);

  const board = roundedSquare(0.5, 0.05);
  for (const x of [-0.42, 0.42]) for (const y of [-0.42, 0.42]) board.holes.push(new THREE.Path().absarc(x, y, 0.03, 0, TAU, true));
  const sheet = (where, z) => {
    put(where, new THREE.ExtrudeGeometry(board, { depth: 0.035, bevelEnabled: false }).translate(0, 0, z), pcb);
    for (const x of [-0.42, 0.42]) for (const y of [-0.42, 0.42]) put(where, new THREE.RingGeometry(0.031, 0.055, 24).translate(x, y, z + 0.0355), gold, false);
  };
  const solid = (where, w, h, d, x, y, z, material, r = 0.006) => put(where, rbox(w, h, d, r).translate(x, y, z), material);
  const random = seeded(11);
  /** Small components, scattered on a grid but kept off the big ones. */
  function litter(where, z, side, taken) {
    const spots = [];
    for (let x = -0.44; x < 0.45; x += 0.052) {
      for (let y = -0.44; y < 0.45; y += 0.045) {
        if (taken.some(([cx, cy, w, h]) => Math.abs(x - cx) < w / 2 + 0.035 && Math.abs(y - cy) < h / 2 + 0.03)) continue;
        if (Math.abs(x) > 0.34 && Math.abs(y) > 0.34) continue;
        if (random() < 0.5) spots.push([x, y, random()]);
      }
    }
    const tones = [0x9b7b52, 0x1d2024, 0x8d8f91, 0x33363a].map((c) => new THREE.Color(c));
    const many = new THREE.InstancedMesh(new THREE.BoxGeometry(0.03, 0.016, 0.014), std(0xffffff, 0.1, 0.5), spots.length);
    const ends = new THREE.InstancedMesh(new THREE.BoxGeometry(0.038, 0.0165, 0.011), steel, spots.length);
    const q = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 0, 1);
    spots.forEach(([x, y, k], i) => {
      m4.compose(new THREE.Vector3(x, y, z + side * 0.007), q.setFromAxisAngle(up, k > 0.7 ? Math.PI / 2 : 0), new THREE.Vector3(1, 1, 1));
      many.setMatrixAt(i, m4);
      many.setColorAt(i, tones[(k * 40) % 4 | 0]);
      ends.setMatrixAt(i, m4);
    });
    parts[where].add(many, ends);
  }

  sheet('sensor', -0.36);
  solid('sensor', 0.6, 0.5, 0.05, 0, 0, -0.3, std(0x2b2e33, 0.1, 0.55));
  const die = new THREE.MeshPhysicalMaterial({ color: 0x3a4a86, metalness: 1, roughness: 0.16, iridescence: 1, iridescenceIOR: 2.1, iridescenceThicknessMaximum: 380, iridescenceThicknessMinimum: 380 });
  put('sensor', new THREE.PlaneGeometry(0.44, 0.33).translate(0, 0, -0.2742), die);
  const pads = new THREE.InstancedMesh(new THREE.BoxGeometry(0.012, 0.035, 0.006), gold, 72);
  for (let i = 0; i < 72; i++) {
    const side = i < 36 ? 1 : -1;
    pads.setMatrixAt(i, m4.makeTranslation(((i % 36) - 17.5) * 0.0148, side * 0.262, -0.323));
  }
  parts.sensor.add(pads);
  litter('sensor', -0.325, 1, [[0, 0, 0.62, 0.58]]);
  for (const x of [-0.42, 0.42]) for (const y of [-0.42, 0.42]) put('sensor', new THREE.CylinderGeometry(0.036, 0.036, 0.26, 6).rotateX(Math.PI / 2).translate(x, y, -0.49), gold);

  sheet('board', -0.7);
  solid('board', 0.4, 0.4, 0.05, -0.05, 0.06, -0.64, chip);
  for (let i = 0; i < 9; i++) solid('board', 0.4, 0.016, 0.1, -0.05, -0.12 + i * 0.045, -0.57, satin, 0.003);
  for (const y of [0.17, -0.05]) solid('board', 0.13, 0.17, 0.03, 0.29, y, -0.65, chip);
  solid('board', 0.5, 0.075, 0.075, 0, -0.32, -0.63, std(0xe9e6da, 0, 0.5));
  litter('board', -0.665, 1, [[-0.05, 0.06, 0.42, 0.42], [0.29, 0.06, 0.15, 0.42], [0, -0.32, 0.52, 0.1]]);

  const tube = roundedSquare(0.62, 0.1, 0.045);
  tube.holes.push(new THREE.Path(roundedSquare(0.53, 0.05).getPoints(8).reverse()));
  put('shell', extruded(tube, -1.42, -0.2, 0.008, 8), satin);
  const badge = lettering(1024, 256, (c) => {
    c.fillStyle = '#22272d';
    c.font = `700 84px ${FONT}`;
    if ('fontStretch' in c) c.fontStretch = 'expanded';
    c.fillText('GLOBAL SHUTTER', 20, 110);
    c.font = `500 58px ${FONT}`;
    c.fillText('Trigger in · 24 V', 20, 200);
  });

  put('back', extruded(roundedSquare(0.62, 0.1), -1.6, -1.42, 0.014, 10), satin);
  put('back', new THREE.PlaneGeometry(0.6, 0.15).rotateY(Math.PI).translate(0.12, 0.38, -1.602), print(badge), false);
  screws('back', 0.51, -1.605, -1);
  const socketOut = (x, y, r) => {
    put('back', ring(r * 0.72, r, -1.74, -1.59, 0.008, 48), steel).position.set(x, y, 0);
    put('back', new THREE.CircleGeometry(r * 0.73, 32).rotateY(Math.PI).translate(x, y, -1.62), chip, false);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      const p = i ? r * 0.44 : 0;
      put('back', new THREE.CylinderGeometry(0.011, 0.011, 0.06, 10).rotateX(Math.PI / 2).translate(x + Math.cos(a) * p, y + Math.sin(a) * p, -1.65), gold, false);
    }
  };
  socketOut(-0.24, -0.1, 0.17);
  socketOut(0.24, -0.1, 0.13);

  // The light that reaches one point of the sensor.
  const beam = new THREE.Mesh(
    turned([[0.001, -0.27], [0.28, 0.2], [0.33, 0.56], [0.35, 0.86], [0.37, 1.35], [0.37, 5]], 64),
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      uniforms: { uGlow: { value: 0 } },
      vertexShader: `varying vec3 vN, vV; varying float vZ;
        void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -p.xyz; vZ = position.z; gl_Position = projectionMatrix * p; }`,
      fragmentShader: `varying vec3 vN, vV; varying float vZ; uniform float uGlow;
        void main() { float f = abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vec3(0.55, 0.72, 1.0) * f * f * uGlow * smoothstep(5.4, 3.2, vZ), 1.0); }`,
    }),
  );
  beam.frustumCulled = false;
  body.add(beam);

  // The name, standing behind the camera ---------------------------------------------------
  const TEXT = 'ABHISHEK C';
  let ratio = 7;
  const map = lettering(4096, 640, (c, w, h) => {
    c.fillStyle = '#fff';
    c.textBaseline = 'alphabetic';
    c.font = `800 400px ${FONT}`;
    if ('fontStretch' in c) c.fontStretch = 'expanded';
    if ('letterSpacing' in c) c.letterSpacing = '-8px';
    const a = c.measureText(TEXT);
    const wide = a.actualBoundingBoxLeft + a.actualBoundingBoxRight;
    const tall = a.actualBoundingBoxAscent + a.actualBoundingBoxDescent;
    ratio = wide / tall;
    c.setTransform(w / wide, 0, 0, h / tall, 0, 0);
    c.fillText(TEXT, a.actualBoundingBoxLeft, a.actualBoundingBoxAscent);
  });
  const name = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map, color: 0x141a22, transparent: true, toneMapped: false }));
  name.renderOrder = -1;
  scene.add(name);
  const BACK = 2.6;

  // What the sensor sees: a part in focus and one behind it --------------------------------
  function photograph(front, back) {
    const set = new THREE.Scene();
    set.environment = scene.environment;
    set.environmentIntensity = 0.75;
    const metal = std(0xc9ced2, 0.85, 0.34);
    const sun = new THREE.DirectionalLight(0xffffff, 1.6);
    sun.position.set(-2, 3, 3);
    set.add(sun);
    const g = flangeGeometry({}).rotateX(Math.PI / 2);
    const near = new THREE.Mesh(g, metal);
    near.position.set(-0.13, -0.05, 0);
    near.rotation.set(-0.35, 0.3, 0.2);
    const far = new THREE.Group();
    for (const [x, y, z, r] of [[0.55, 0.3, -1.3, 0.6], [-0.85, 0.55, -1.9, -0.4], [0.5, -0.75, -1.6, 1.2]]) {
      const m = new THREE.Mesh(g, metal);
      m.position.set(x, y, z);
      m.rotation.set(-0.3, 0.35, r);
      far.add(m);
    }
    set.add(near, far);
    const lens = new THREE.PerspectiveCamera(26, 4 / 3, 0.1, 20);
    lens.position.set(0, 0, 2.15);
    const w = 480;
    const h = 360;
    const target = new THREE.WebGLRenderTarget(w, h, { samples: 4 });
    const bytes = new Uint8Array(w * h * 4);
    const clear = renderer.getClearAlpha();
    for (const [canvas, show, hide, alpha] of [[back, far, near, 1], [front, near, far, 0]]) {
      show.visible = true;
      hide.visible = false;
      offscreen(renderer, set, target, () => {
        renderer.setClearColor(0x1a2027, alpha);
        renderer.clear();
        renderer.render(set, lens);
      });
      renderer.readRenderTargetPixels(target, 0, 0, w, h, bytes);
      canvas.width = w;
      canvas.height = h;
      const c = canvas.getContext('2d');
      const image = c.createImageData(w, h);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const from = ((h - 1 - y) * w + x) * 4;
          const to = (y * w + x) * 4;
          for (let k = 0; k < 3; k++) image.data[to + k] = 255 * (bytes[from + k] / 255) ** (1 / 2.2);
          image.data[to + 3] = bytes[from + 3];
        }
      }
      c.putImageData(image, 0, 0);
    }
    renderer.setClearColor(0x000000, clear);
    target.dispose();
  }

  let time = 0;
  let look = { x: 0, y: 0 };
  let open = 0.62;
  let shown = open;
  let click = 9;
  return {
    scene, name, photograph, parts,
    body,
    get open() {
      return open;
    },
    set open(v) {
      open = v;
    },
    fontReady() {
      printed.forEach((again) => again());
    },
    /** Close the shutter once and flash the ring light. */
    snap() {
      click = 0;
    },
    /** Fill the top of the screen with the name, just under `top` pixels. */
    fitName({ distance, fov, aspect, top, height, margin, high, shift }) {
      const half = Math.tan((fov * Math.PI) / 360) * (distance + BACK);
      const wide = 2 * half * aspect * (1 - 2 * margin);
      const tall = Math.min(wide / ratio, half * 0.9);
      name.scale.set(wide, tall, 1);
      name.position.set(-2 * shift * half * aspect, half * (1 - (2 * top) / height - 2 * high) - tall / 2, -BACK);
    },
    /** `apart` 0..1 pulls the parts out; `tight` 0..1 closes the aperture for the cut to the next scene. */
    update(dt, { yaw, pitch, apart, dark, aim, follow, tight = 0 }) {
      time += dt;
      click += dt;
      const want = aim ?? { x: 0, y: 0 };
      look.x = damp(look.x, want.x, 5, dt);
      look.y = damp(look.y, want.y, 5, dt);
      body.rotation.order = 'YXZ';
      body.rotation.set(pitch - look.y * 0.2 * follow, yaw + look.x * 0.42 * follow, 0);
      body.position.y = Math.sin(time * 0.9) * 0.025 * follow;
      PARTS.forEach((p, i) => {
        // The outer parts leave first.
        const order = 0.3 * (1 - Math.abs(p.out) / 2.3);
        const k = smooth(clamp((apart - order) / (1 - 0.3)));
        parts[p.name].position.z = p.out * k;
      });
      shown = damp(shown, open, 9, dt || 1);
      const shut = click < 0.42 ? Math.sin((click / 0.42) * Math.PI) : 0;
      setHole(hole(fStop(shown)) * (1 - Math.max(tight, shut)));
      const flash = click < 0.7 ? Math.exp(-click * 7) * 3 : 0;
      dome.emissiveIntensity = lerp(0.9, 2.2, dark) + flash * 2;
      reflector.emissiveIntensity = lerp(0.02, 0.3, dark) + flash;
      scene.environmentIntensity = lerp(1.02, 0.5, dark);
      key.intensity = lerp(2.0, 0.9, dark);
      edge.intensity = 3 * dark;
      const wide = hole(fStop(shown)) / 0.33;
      beam.scale.set(wide, wide, 1);
      beam.position.z = parts.sensor.position.z * 0.999;
      beam.scale.z = lerp(1, 1.35, apart);
      beam.material.uniforms.uGlow.value = 0.34 * dark * smooth((apart - 0.7) / 0.3) * lerp(0.7, 1.2, shown);
      beam.visible = beam.material.uniforms.uGlow.value > 0.002;
    },
    /** Where the label of a part is attached, in the scene. */
    anchor(p, out) {
      return parts[p.name].localToWorld(out.set(...p.tag));
    },
  };
}
