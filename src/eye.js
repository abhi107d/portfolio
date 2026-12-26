import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Model, S, TAU, canvasTexture, clamp, damp, lerp, machinedFlange, mats, mesh, offscreen, plate, roundShape, seeded, smooth, surf, turned } from './kit.js';
import { BACK_GLASS, BLACK, F_MIN, band, createLens, extruded, holeAt } from './lens.js';
import { surround } from './light.js';
import { seen } from './picture.js';

// The VizBot smart camera: blue housing, black front, and either a large lens or a window with lamps behind it.
// Every part sits around the optical axis (z, the lens looks along +z); the front plate ends at z = 0.

/** Rectangle around the axis with its corners cut off at 45 degrees. */
function cutCorners(w, h, c, path = new THREE.Shape()) {
  [[-w + c, -h], [w - c, -h], [w, -h + c], [w, h - c], [w - c, h], [-w + c, h], [-w, h - c], [-w, -h + c]].forEach(([x, y], i) => path[i ? 'lineTo' : 'moveTo'](x, y));
  path.closePath();
  return path;
}
/** Body through outlines with cut corners, each [half width, half height, corner, z], with flat faces between them. */
function facets(levels) {
  const pos = [];
  const at = ([w, h, c, z]) => cutCorners(w, h, c).getPoints().slice(0, 8).map((p) => [p.x, p.y, z]);
  for (let i = 1; i < levels.length; i++) {
    const [a, b] = [at(levels[i - 1]), at(levels[i])];
    for (let k = 0; k < 8; k++) {
      const n = (k + 1) % 8;
      pos.push(...a[k], ...a[n], ...b[n], ...a[k], ...b[n], ...b[k]);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

// Housing: half its width, top and bottom, and the grooved panel let into both sides.
const WIDE = 0.62;
const [LOW, TOP] = [-1.05, 0.765];
const PANEL = { low: -0.985, top: 0.7, front: -0.2, back: -0.89, deep: 0.024 };
/** Outline of the housing seen from the front, from `y0` up. */
function housing(y0, panel) {
  const s = new THREE.Shape();
  const r = 0.06;
  const w = WIDE - r;
  s.moveTo(-w, y0);
  s.lineTo(w, y0);
  s.absarc(w, y0 + r, r, -Math.PI / 2, 0);
  const inner = WIDE - PANEL.deep;
  if (panel) for (const [x, y] of [[WIDE, PANEL.low], [inner, PANEL.low], [inner, PANEL.top], [WIDE, PANEL.top]]) s.lineTo(x, y);
  s.absarc(w, TOP - r, r, 0, Math.PI / 2);
  s.absarc(-w, TOP - r, r, Math.PI / 2, Math.PI);
  if (panel) for (const [x, y] of [[-WIDE, PANEL.top], [-inner, PANEL.top], [-inner, PANEL.low], [-WIDE, PANEL.low]]) s.lineTo(x, y);
  s.absarc(-w, y0 + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
/** Side panel with its two groups of grooves, for the right (1) or the left side (-1). */
function sidePanel(side) {
  const u = (z) => -side * z;
  const s = new THREE.Shape();
  s.moveTo(u(PANEL.front), PANEL.low);
  s.lineTo(u(PANEL.back), PANEL.low);
  s.lineTo(u(PANEL.back), PANEL.top);
  s.lineTo(u(PANEL.front), PANEL.top);
  s.closePath();
  [0.13, 0.2, 0.265, 0.205, 0.135].forEach((l, i) => {
    const x = u(-0.41 - i * 0.105);
    const r = 0.019;
    for (const [y0, y1] of [[0.664 - l, 0.664], [-0.952, -0.952 + l]]) {
      const p = new THREE.Path();
      p.absarc(x, y1 - r, r, 0, Math.PI, false);
      p.absarc(x, y0 + r, r, Math.PI, TAU, false);
      p.closePath();
      s.holes.push(p);
    }
  });
  return new THREE.ExtrudeGeometry(s, { depth: PANEL.deep - 0.012, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelOffset: 0, bevelSegments: 2, curveSegments: 6 });
}
/** A dark photo studio with a few soft boxes, seen only in reflections. */
function studio(renderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0.05, 0.058, 0.07);
  const panel = (w, h, x, y, z, power, tint = [1, 1, 1]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(...tint.map((v) => v * power)), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    scene.add(m);
  };
  panel(9, 4.4, -1, 8, 2.5, 5.2, [1, 0.97, 0.93]);
  panel(2, 9, -8, 1.5, 3.5, 6, [1, 0.96, 0.9]);
  panel(1.2, 9, 8, 1.5, 1.5, 7, [0.7, 0.84, 1.2]);
  panel(2.6, 2.6, 3.6, 3.4, 9, 3.4, [0.86, 0.93, 1.1]);
  panel(7, 9, -5, 1, 9, 0.3, [0.9, 0.95, 1.1]);
  panel(14, 2.2, 0, 3.2, -9, 2.6, [0.6, 0.76, 1.2]);
  panel(18, 18, 0, -8, 0, 0.09);
  return surround(renderer, scene, { blur: 0.012 });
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
/** Copper traces, through-holes and the printed names of the parts on a circuit board. */
const traces = (seed, tall = 1) =>
  lettering(1024, Math.round(1024 * tall), (c, w, h) => {
    const r = seeded(seed);
    c.lineCap = c.lineJoin = 'round';
    for (let i = 0; i < 74 * tall; i++) {
      const [x, y] = [60 + r() * (w - 120), 60 + r() * (h - 120)];
      const bundle = r() < 0.4 ? 4 : 1;
      const [dx, dy] = r() < 0.5 ? [1, 0] : [0, 1];
      const [a, b, d] = [60 + r() * 170, 30 + r() * 70, r() < 0.5 ? 1 : -1];
      c.strokeStyle = 'rgb(66 150 110 / 0.55)';
      c.lineWidth = bundle > 1 ? 5 : 7;
      for (let k = 0; k < bundle; k++) {
        const [ox, oy] = [x + dy * k * 13, y + dx * k * 13];
        c.beginPath();
        c.moveTo(ox, oy);
        c.lineTo(ox + dx * a, oy + dy * a);
        c.lineTo(ox + dx * a + b, oy + dy * a + d * b);
        c.lineTo(ox + dx * (a + 90) + b, oy + dy * (a + 90) + d * b);
        c.stroke();
        c.fillStyle = '#c9a24c';
        c.beginPath();
        c.arc(ox, oy, 8, 0, TAU);
        c.fill();
        c.fillStyle = '#07130f';
        c.beginPath();
        c.arc(ox, oy, 3.6, 0, TAU);
        c.fill();
      }
    }
    c.fillStyle = 'rgb(238 243 240 / 0.85)';
    c.font = `600 24px ${FONT}`;
    for (let i = 0; i < 34; i++) c.fillText(`${'RCUL'[(r() * 4) | 0]}${1 + ((r() * 60) | 0)}`, 50 + r() * (w - 130), 60 + r() * (h - 110));
  });

/** The parts, front to back, and how far each moves when the camera comes apart. */
export const PARTS = [
  { name: 'lens', out: 1.25 },
  { name: 'screws', out: 0.68 },
  { name: 'plate', out: 0.4 },
  { name: 'filter', out: -0.08 },
  { name: 'sensor', out: -0.42 },
  { name: 'board', out: -1.0 },
  { name: 'shell', out: -1.85 },
];
/** What the labels name, and the point on a part where each line ends. */
export const TAGS = [
  { name: 'lens', on: 'lens', at: [0, -0.52, 1.25] },
  { name: 'iris', on: 'lens', at: [0.24, 0.3, 0.76] },
  { name: 'sensor', on: 'sensor', at: [0, -0.43, -0.38] },
  { name: 'board', on: 'board', at: [0, 0.63, -0.585], upright: [-0.6, 0.34, -0.585] }, // clear of the housing on a phone
  { name: 'plugs', on: 'shell', at: [0.25, -1.3, -0.42] },
];

const F_MAX = 16;
/** Slider position (0 closed, 1 open) to f-number. */
export const fStop = (open) => F_MAX * (F_MIN / F_MAX) ** open;

const NIGHT = 0x0c1017;
const BLUE = surf(0x0b93e4, 0, 0.36, 0.2); // painted
const NICKEL = surf(0xd8d3c8, 1, 0.22, 0.02, 0.15);
const GOLD = surf(0xd9a94a, 1, 0.3, 0.05);
const CHIP = surf(0x17191c, 0, 0.48, 0.18);
const MASK = surf(0x0b3a2a, 0, 0.32, 0.1);

export function createEye({ renderer, small }) {
  const scene = new THREE.Scene();
  scene.background = seen(NIGHT);
  scene.environment = studio(renderer);

  const key = new THREE.DirectionalLight(0xfff4e6, 2);
  key.position.set(-3.5, 6, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 16 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.012;
  key.shadow.radius = 9;
  const edge = new THREE.DirectionalLight(0x9fc0ff, 3);
  edge.position.set(5, 2.5, -4);
  const fill = new THREE.DirectionalLight(0xe6f0ff, 0.9);
  fill.position.set(5, 1.5, 4);
  scene.add(key, edge, fill);

  // A pool of light on the wall far behind the camera.
  const wall = new THREE.Mesh(
    new THREE.PlaneGeometry(44, 26),
    new THREE.ShaderMaterial({
      depthWrite: false,
      uniforms: { uPower: { value: 1 }, uEdge: { value: seen(NIGHT) }, uMid: { value: new THREE.Color(0x2f3d4f) } },
      vertexShader: 'varying vec2 vAt; void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vAt; uniform vec3 uEdge, uMid; uniform float uPower; void main() { float r = length(vAt * vec2(0.72, 1.0)) / 3.6; gl_FragColor = vec4(mix(uEdge, uMid, min(1.0, uPower * exp(-r * r))), 1.0); }',
    }),
  );
  wall.position.z = -6;
  wall.renderOrder = -2;
  scene.add(wall);

  const body = new THREE.Group();
  scene.add(body);
  const stack = new THREE.Group(); // the parts along the axis; the camera turns about its middle
  body.add(stack);
  const names = [...PARTS.map((p) => p.name), 'window'];
  const SENSOR = -0.339; // where the picture forms: 17.5 mm behind the seat of the lens
  const parts = Object.fromEntries(
    names.map((name) => {
      const g = new THREE.Group();
      g.name = name;
      stack.add(g);
      return [name, g];
    }),
  );
  const models = Object.fromEntries(names.map((name) => [name, new Model()]));
  /** A turned piece on the optical axis, or beside it at x, y. */
  const lathe = (where, profile, surface, seg = 96, x = 0, y = 0) => models[where].put(turned(profile, seg), surface, x, y, 0, Math.PI / 2);
  /** Glass, print and lamps keep a material of their own. */
  const extra = (where, geometry, material) => {
    const m = mesh(geometry, material);
    m.castShadow = m.receiveShadow = false;
    parts[where].add(m);
    return m;
  };
  const std = (color, metalness, roughness, more) => new THREE.MeshStandardMaterial({ color, metalness, roughness, ...more });
  const print = (map) => std(0xffffff, 0, 0.6, { map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const lens = createLens({ lettering, font: FONT, small });
  parts.lens.add(lens.group);

  // Front plates: a flange with four small screws, and on it a raised block with cut corners ------
  const flange = (where, open) => {
    const s = roundShape(WIDE * 2, 1.55, 0.05);
    s.holes.push(open());
    models[where].put(extruded(s, -0.13, -0.075, 0.007, 40), BLACK);
  };
  const corners = (where) => {
    for (const x of [-0.553, 0.553]) {
      for (const y of [-0.708, 0.708]) {
        lathe(where, [[0, -0.33], [0.012, -0.33], [0.019, -0.318], [0.019, -0.076]], S.steel, 14, x, y).screw(x, y, -0.076, 'z', 0.036, S.screw);
        for (let i = 0; i < 9; i++) lathe(where, [[0.019, -0.318 + i * 0.018], [0.023, -0.311 + i * 0.018], [0.019, -0.304 + i * 0.018]], S.steel, 14, x, y);
      }
    }
  };
  corners('screws');
  corners('window');
  const round = (r) => () => new THREE.Path().absarc(0, 0, r, 0, TAU, true);
  flange('plate', round(0.34));
  const FRONT = surf(0x1d2024, 0.35, 0.4, 0.3);
  const top = cutCorners(0.54, 0.695, 0.132);
  top.holes.push(round(0.34)());
  models.plate.put(facets([[0.585, 0.74, 0.15, -0.08], [0.54, 0.695, 0.132, 0]]), FRONT).put(new THREE.ShapeGeometry(top, 48), FRONT);
  // Ring with the thread that holds the lens
  lathe('plate', band(0.264, 0.4, -0.12, 0.028, 0.008), S.steel);
  for (let i = 0; i < 4; i++) lathe('plate', [[0.264, 0.012 - i * 0.03], [0.254, 0.002 - i * 0.03], [0.264, -0.008 - i * 0.03]], S.steel);
  lathe('plate', band(0.264, 0.35, -0.16, -0.12, 0.006), BLACK);
  for (const x of [-0.41, 0.41]) for (const y of [-0.625, 0.625]) lathe('plate', [[0.075, 0.0005], [0.075, 0.001], [0, 0.001]], S.hole, 28, x, y).screw(x, y, -0.02, 'z', 0.06, S.screw);

  // Window front: glass, lamps on a black board, and a small lens in the middle ------------------
  flange('window', () => cutCorners(0.46, 0.64, 0.09, new THREE.Path()));
  models.window.put(facets([[0.585, 0.74, 0.15, -0.08], [0.525, 0.68, 0.125, 0.03], [0.472, 0.652, 0.1, 0.03], [0.455, 0.635, 0.09, 0.012], [0.455, 0.635, 0.09, -0.11]]), FRONT);
  models.window.box(surf(0x0e1013, 0, 0.4, 0.15), 0.98, 1.4, 0.02, 0, 0, -0.11, 0.003);
  const spots = [];
  for (const s of [-1, 1]) {
    for (const x of [-0.31, -0.06]) for (const y of [0.33, 0.49]) spots.push([x, y * s]);
    for (const y of [0.25, 0.395, 0.54]) spots.push([0.2, y * s]);
  }
  const chips = [];
  for (const [x, y] of spots) {
    models.window.box(surf(0xf2f1ea, 0, 0.4, 0.05), 0.076, 0.076, 0.026, x, y, -0.088, 0.004);
    chips.push(new THREE.CylinderGeometry(0.029, 0.029, 0.008, 20).rotateX(Math.PI / 2).translate(x, y, -0.073));
  }
  const phosphor = std(0xf3dc84, 0, 0.45, { emissive: 0xfff0d2 });
  extra('window', mergeGeometries(chips), phosphor);
  const marks = lettering(700, 1000, (c) => {
    c.fillStyle = c.strokeStyle = 'rgb(230 235 238 / 0.8)';
    c.lineWidth = 3;
    c.font = `600 17px ${FONT}`;
    spots.forEach(([x, y], i) => {
      const [px, py] = [350 + x * 714, 500 - y * 714];
      c.beginPath();
      c.moveTo(px - 38, py - 14);
      c.lineTo(px - 38, py - 34);
      c.lineTo(px - 16, py - 34);
      c.stroke();
      c.fillText(`D${i + 1}`, px + 34, py + 6);
      c.fillText('+', px - 4, py - 38);
    });
  });
  const shine = print(marks);
  extra('window', new THREE.PlaneGeometry(0.98, 1.4).translate(0, 0, -0.0995), shine);
  const HOLD = surf(0x3b4147, 0, 0.34, 0.2);
  models.window.put(plate(roundShape(0.5, 0.45, 0.05), 0.05, 0.008), HOLD, 0, 0, -0.072).box(HOLD, 0.94, 0.17, 0.034, 0, 0, -0.08, 0.006);
  lathe('window', [[0.165, -0.05], [0.165, -0.034], [0.158, -0.028], [0.06, -0.03], [0.045, -0.044], [0.036, -0.044], [0, -0.044]], surf(0x5c6268, 0.2, 0.42, 0.2, 0.3), 64);
  models.window.pane(new THREE.SphereGeometry(0.05, 28, 8, 0, TAU, 0, 0.8), 0, 0, -0.079, Math.PI / 2);
  lathe('window', band(0.03, 0.052, -0.064, -0.045, 0.004), S.steel, 32, 0.345, 0);
  models.window.pane(new THREE.SphereGeometry(0.034, 20, 8, 0, TAU, 0, 1.2), 0.345, 0, -0.074, Math.PI / 2);
  extra('window', new THREE.ShapeGeometry(cutCorners(0.456, 0.636, 0.09)).translate(0, 0, -0.012), new THREE.MeshPhysicalMaterial({ color: 0x0a0e14, roughness: 0.04, transparent: true, opacity: 0.16, envMapIntensity: 1.7, depthWrite: false }));

  // Housing, sensor and electronics --------------------------------------------------------
  /** Bare circuit board with plated holes in its corners. Its face is at z. */
  const sheet = (where, w, h, x, y, z, seed, mask = MASK) => {
    const s = roundShape(w, h, 0.04);
    const [a, b] = [w / 2 - 0.065, h / 2 - 0.065];
    for (const i of [-a, a]) for (const k of [-b, b]) s.holes.push(new THREE.Path().absarc(i, k, 0.028, 0, TAU, true));
    models[where].put(new THREE.ExtrudeGeometry(s, { depth: 0.032, bevelEnabled: false }), mask, x, y, z - 0.032);
    for (const i of [-a, a]) for (const k of [-b, b]) models[where].put(new THREE.RingGeometry(0.029, 0.05, 24), GOLD, x + i, y + k, z + 0.0006);
    extra(where, new THREE.PlaneGeometry(w - 0.05, h - 0.05).translate(x, y, z + 0.0003), print(traces(seed, h / w))).receiveShadow = true;
  };
  const block = (where, w, h, d, x, y, z, surface, r = 0.006) => models[where].box(surface, w, h, d, x, y, z, r);
  const random = seeded(11);
  /** Small components, scattered over a board of half size `a` by `b` but kept off the big ones. */
  function litter(where, a, b, x0, y0, z, taken) {
    const tones = [0x9b7b52, 0x1d2024, 0x8d8f91, 0x33363a].map((c) => surf(c, 0, 0.5, 0.1));
    for (let x = -a; x < a; x += 0.052) {
      for (let y = -b; y < b; y += 0.045) {
        if (taken.some(([cx, cy, w, h]) => Math.abs(x - cx) < w / 2 + 0.03 && Math.abs(y - cy) < h / 2 + 0.025)) continue;
        if (Math.abs(x) > a - 0.09 && Math.abs(y) > b - 0.09) continue;
        if (random() > 0.5) continue;
        const k = random();
        const turn = k > 0.7 ? Math.PI / 2 : 0;
        models[where].put(new THREE.BoxGeometry(0.026, 0.016, 0.014), tones[(k * 40) % 4 | 0], x0 + x, y0 + y, z + 0.007, 0, 0, turn).put(new THREE.BoxGeometry(0.038, 0.0165, 0.011), S.steel, x0 + x, y0 + y, z + 0.0056, 0, 0, turn);
      }
    }
  }

  // Glass that keeps infrared light out, in a small frame
  const frame = roundShape(0.5, 0.44, 0.03);
  frame.holes.push(new THREE.Path(roundShape(0.36, 0.3, 0.015).getPoints(6).reverse()));
  models.filter.put(extruded(frame, -0.27, -0.23, 0.006, 6), BLACK);
  extra('filter', new THREE.BoxGeometry(0.37, 0.31, 0.012).translate(0, 0, -0.25), new THREE.MeshPhysicalMaterial({
    color: 0x7fd0d8, metalness: 0, roughness: 0.03, transparent: true, opacity: 0.3, envMapIntensity: 1.8, depthWrite: false,
    iridescence: 1, iridescenceIOR: 2, iridescenceThicknessMaximum: 420, iridescenceThicknessMinimum: 420,
  }));

  // Sensor on its own small board
  sheet('sensor', 0.86, 0.86, 0, 0, -0.38, 5);
  block('sensor', 0.44, 0.38, 0.036, 0, 0, -0.362, surf(0x2b2e33, 0, 0.5, 0.2));
  block('sensor', 0.36, 0.29, 0.004, 0, 0, -0.343, surf(0x0c0d10, 0, 0.25, 0.05), 0.001);
  const die = new THREE.MeshPhysicalMaterial({ color: 0x4a5fb0, metalness: 1, roughness: 0.14, iridescence: 1, iridescenceIOR: 2.1, iridescenceThicknessMaximum: 380, iridescenceThicknessMinimum: 380 });
  extra('sensor', new THREE.PlaneGeometry(0.31, 0.235).translate(0, 0, SENSOR), die).receiveShadow = true;
  for (let i = 0; i < 56; i++) models.sensor.put(new THREE.BoxGeometry(0.007, 0.03, 0.006), GOLD, ((i % 28) - 13.5) * 0.0148, (i < 28 ? 1 : -1) * 0.2, -0.377);
  litter('sensor', 0.4, 0.4, 0, 0, -0.38, [[0, 0, 0.46, 0.46]]);
  for (const x of [-0.365, 0.365]) for (const y of [-0.365, 0.365]) models.sensor.put(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 6), GOLD, x, y, -0.472, Math.PI / 2).screw(x, y, -0.379, 'z', 0.026, S.steel);
  block('sensor', 0.4, 0.08, 0.05, 0, -0.3, -0.437, S.black);

  // Carrier board with a compute module: processor under its lid, memory, storage, radio
  const DROP = -0.12;
  sheet('board', 1.04, 1.5, 0, DROP, -0.585, 9);
  block('board', 0.62, 0.09, 0.07, 0, DROP - 0.66, -0.55, surf(0xe9e6da, 0, 0.5, 0.2));
  block('board', 0.57, 0.035, 0.004, 0, DROP - 0.66, -0.5145, S.hole, 0.001);
  for (let i = 0; i < 30; i++) models.board.put(new THREE.BoxGeometry(0.007, 0.014, 0.006), GOLD, (i - 14.5) * 0.0185, DROP - 0.66, -0.513);
  for (const y of [-0.3, 0.42]) block('board', 0.5, 0.05, 0.05, 0, y, -0.56, S.black, 0.004);
  sheet('board', 0.8, 1.06, 0, 0.06, -0.5, 17, surf(0x0f4a34, 0, 0.32, 0.1));
  block('board', 0.38, 0.38, 0.05, -0.08, 0.1, -0.475, surf(0xc9cdd0, 1, 0.32, 0.05, 0.35), 0.01);
  block('board', 0.3, 0.2, 0.028, 0.03, 0.42, -0.486, CHIP, 0.004);
  block('board', 0.2, 0.24, 0.026, 0.25, 0.02, -0.487, CHIP, 0.004);
  block('board', 0.22, 0.22, 0.045, -0.23, -0.3, -0.4775, surf(0xd6d9db, 1, 0.26, 0.02, 0.1), 0.006);
  block('board', 0.24, 0.24, 0.026, 0.13, -0.27, -0.487, CHIP, 0.004);
  for (const [x, y] of [[0.32, 0.25], [0.32, -0.42], [0.22, -0.42]]) block('board', 0.07, 0.07, 0.045, x, y, -0.4775, surf(0x5c6064, 0.3, 0.5, 0.2), 0.008);
  litter('board', 0.36, 0.49, 0, 0.06, -0.5, [[-0.08, 0.04, 0.4, 0.4], [0.03, 0.36, 0.32, 0.22], [0.25, -0.04, 0.22, 0.26], [-0.23, -0.36, 0.24, 0.24], [0.13, -0.33, 0.26, 0.26], [0.32, 0.19, 0.09, 0.09], [0.27, -0.48, 0.18, 0.09]]);
  litter('board', 0.48, 0.71, 0, DROP, -0.585, [[0, 0.18, 0.84, 1.1], [0, -0.66, 0.66, 0.13]]);

  // Housing: a painted shell that is open in front, with a chin below the front plate
  const inside = (y0) => {
    const [w, a, b, r] = [WIDE - 0.075, y0 + 0.08, TOP - 0.07, 0.04];
    const p = new THREE.Path();
    p.absarc(w - r, b - r, r, 0, Math.PI / 2, false);
    p.absarc(-w + r, b - r, r, Math.PI / 2, Math.PI, false);
    p.absarc(-w + r, a + r, r, Math.PI, Math.PI * 1.5, false);
    p.absarc(w - r, a + r, r, Math.PI * 1.5, TAU, false);
    p.closePath();
    return p;
  };
  const tube = (y0, z0, z1, panel) => {
    const s = housing(y0, panel);
    s.holes.push(inside(Math.max(y0, -0.95)));
    models.shell.put(new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false, curveSegments: 8 }), BLUE, 0, 0, z0);
  };
  tube(LOW, -0.895, -0.19, true);
  tube(-0.775, -0.19, -0.13, false);
  models.shell.put(new THREE.ExtrudeGeometry(housing(LOW), { depth: 0.02, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelOffset: -0.035, bevelSegments: 4, curveSegments: 8 }), BLUE, 0, 0, -0.915);
  models.shell.put(new THREE.PlaneGeometry(1.1, 1.66), surf(0x2a2e33, 0, 0.6, 0.4), 0, -0.13, -0.858).box(surf(0xb9bec2, 1, 0.4, 0.2, 0.3), 0.5, 0.5, 0.09, -0.08, 0.1, -0.815, 0.01);
  for (const x of [-0.47, 0.47]) for (const y of [-0.8, 0.56]) models.shell.rod(S.steel, 0.04, 0.2, x, y, -0.76, 'z', 20);
  // Rubber seal in the front edge
  const seal = roundShape(1.17, 1.45, 0.05);
  seal.holes.push(new THREE.Path(roundShape(1.13, 1.41, 0.04).getPoints(6).reverse()));
  models.shell.put(new THREE.ExtrudeGeometry(seal, { depth: 0.012, bevelEnabled: false }), S.rubber, 0, -0.005, -0.134);
  const chin = new THREE.Shape();
  [[-WIDE, -0.3], [-WIDE, -0.185], [-0.5, -0.05], [0.5, -0.05], [WIDE, -0.185], [WIDE, -0.3]].forEach(([x, y], i) => chin[i ? 'lineTo' : 'moveTo'](x, y));
  chin.closePath();
  models.shell.put(new THREE.ExtrudeGeometry(chin, { depth: 0.234, bevelEnabled: true, bevelThickness: 0.016, bevelSize: 0.016, bevelOffset: -0.016, bevelSegments: 3 }), BLUE, 0, -0.8, 0, Math.PI / 2);

  const qr = (c, x, y, size) => {
    const r = seeded(77);
    const n = 25;
    const k = size / n;
    c.fillStyle = '#fff';
    c.fillRect(x - k, y - k, size + 2 * k, size + 2 * k);
    c.fillStyle = '#17120e';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (r() < 0.5) c.fillRect(x + i * k, y + j * k, k + 0.5, k + 0.5);
    for (const [i, j] of [[0, 0], [n - 7, 0], [0, n - 7]]) {
      for (const [d, tone] of [[-1, '#fff'], [0, '#17120e'], [1, '#fff'], [2, '#17120e']]) {
        c.fillStyle = tone;
        c.fillRect(x + (i + d) * k, y + (j + d) * k, (7 - 2 * d) * k, (7 - 2 * d) * k);
      }
    }
  };
  const sticker = lettering(1024, 412, (c, w, h) => {
    c.fillStyle = '#f26200';
    c.beginPath();
    c.roundRect(0, 0, w, h, 26);
    c.fill();
    c.fillStyle = '#fff';
    c.font = `800 118px ${FONT}`;
    if ('fontStretch' in c) c.fontStretch = 'expanded';
    c.fillText('VizBot', 44, 140);
    if ('fontStretch' in c) c.fontStretch = 'normal';
    c.font = `600 54px ${FONT}`;
    c.fillText('Smart camera', 48, 226);
    c.font = `500 38px ${FONT}`;
    c.fillText('Input 12-24 V DC', 48, 296);
    c.fillText('Trigger in, result out', 48, 350);
    qr(c, w - 270, 80, 224);
  });
  const stripe = std(0xf5f8fa, 0, 0.3, { emissive: 0xf2f8ff });
  for (const s of [-1, 1]) {
    models.shell.put(sidePanel(s), BLUE, s * (WIDE - 0.018), 0, 0, 0, s * (Math.PI / 2));
    extra('shell', plate(roundShape(0.13, 0.63, 0.022), 0.016, 0.004).rotateY(s * (Math.PI / 2)).translate(s * WIDE, 0, -0.3), stripe);
    extra('shell', new THREE.PlaneGeometry(0.77, 0.33).rotateZ(-s * (Math.PI / 2)).rotateY(s * (Math.PI / 2)).translate(s * (WIDE + 0.0025), -0.012, -0.63), std(0xffffff, 0, 0.5, { map: sticker, transparent: true, envMapIntensity: 0.5 })).receiveShadow = true;
  }
  // On top: the third light, and the panel with two buttons and four signal lamps
  extra('shell', plate(roundShape(0.63, 0.13, 0.022), 0.016, 0.004).rotateX(-Math.PI / 2).translate(0, TOP, -0.3), stripe);
  const pad = new THREE.Shape();
  [[-0.43, 0.2], [-0.43, -0.12], [-0.35, -0.2], [0.35, -0.2], [0.43, -0.12], [0.43, 0.2]].forEach(([x, y], i) => pad[i ? 'lineTo' : 'moveTo'](x, y));
  pad.closePath();
  models.shell.put(plate(pad, 0.014, 0.004), BLACK, 0, TOP + 0.003, -0.63, -Math.PI / 2);
  const signs = lettering(860, 400, (c) => {
    c.strokeStyle = c.fillStyle = '#f2f5f7';
    c.lineWidth = 7;
    c.lineJoin = c.lineCap = 'round';
    const draw = (x, list, close) => {
      c.beginPath();
      list.forEach(([u, v], i) => c[i ? 'lineTo' : 'moveTo'](x + u, 86 + v));
      if (close) c.closePath();
      c.stroke();
    };
    draw(150, [[-22, 24], [-22, 4], [22, 4], [22, 24]]);
    draw(150, [[0, 4], [0, -22]]);
    draw(335, [[-26, -20], [0, 22], [26, -20]], true);
    draw(520, [[-28, 22], [0, -24], [28, 22]], true);
    c.beginPath();
    c.arc(710, 86, 24, -1, Math.PI + 1);
    c.stroke();
    draw(710, [[0, -28], [0, -4]]);
    [['#ffc23d', 150], ['#46e08a', 335], ['#5a2622', 520], ['#ff4b3a', 710]].forEach(([tone, x]) => {
      c.fillStyle = tone;
      c.beginPath();
      c.arc(x, 146, 11, 0, TAU);
      c.fill();
    });
    c.strokeStyle = '#f2f5f7';
    c.lineWidth = 6;
    c.beginPath();
    c.roundRect(110, 214, 250, 116, 22);
    c.stroke();
    c.fillStyle = '#f2f5f7';
    c.beginPath();
    c.roundRect(500, 214, 250, 116, 22);
    c.fill();
    c.font = `700 62px ${FONT}`;
    c.textAlign = 'center';
    c.fillText('TUNE', 235, 294);
    c.fillStyle = '#17191c';
    c.fillText('TRIG', 625, 294);
  });
  extra('shell', new THREE.PlaneGeometry(0.86, 0.4).rotateX(-Math.PI / 2).translate(0, TOP + 0.0108, -0.63), std(0xffffff, 0, 0.45, { map: signs, transparent: true, depthWrite: false, emissive: 0xffffff, emissiveMap: signs, emissiveIntensity: 0.35 }));

  // Two round plugs under the housing: power with inputs and outputs, and network
  const plugs = [
    [[[0, 0], [0.125, 0], [0.125, 0.03], [0.11, 0.032]], S.rubber, -0.25],
    [[[0.12, 0.032], [0.142, 0.034], [0.146, 0.042], [0.146, 0.2], [0.14, 0.21], [0.105, 0.21], [0.105, 0.17]], NICKEL, -0.25],
    [[[0.1, 0.15], [0.1, 0.24], [0.094, 0.246], [0, 0.246]], S.black, -0.25],
    [[[0, 0], [0.13, 0], [0.13, 0.022], [0.108, 0.024], [0.108, 0.24], [0.102, 0.247], [0.088, 0.247], [0.088, 0.2], [0, 0.2]], NICKEL, 0.25],
  ];
  for (const [profile, surface, x] of plugs) models.shell.put(turned(profile, 40), surface, x, LOW, -0.42, Math.PI);
  for (let i = 0; i < 13; i++) models.shell.put(turned([[0.106, 0], [0.117, 0.006], [0.117, 0.008], [0.106, 0.014]], 40), NICKEL, 0.25, LOW - 0.032 - i * 0.0155, -0.42, Math.PI);
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * TAU;
    models.shell.put(new THREE.BoxGeometry(0.012, 0.13, 0.02), NICKEL, -0.25 + Math.cos(a) * 0.144, LOW - 0.12, -0.42 + Math.sin(a) * 0.144, 0, -a);
  }
  models.shell.put(new THREE.CircleGeometry(0.087, 32), S.hole, 0.25, LOW - 0.2005, -0.42, Math.PI / 2);
  for (const [name, m] of Object.entries(models)) if (m.parts.length) parts[name].add(m.mesh());

  // The light that ends in one point of the sensor: a straight bundle up to the lens, a cone behind it.
  const rays = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { uGlow: { value: 0 } },
    vertexShader: `varying vec3 vN, vV; varying float vZ;
      void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -p.xyz; vZ = position.z; gl_Position = projectionMatrix * p; }`,
    fragmentShader: `varying vec3 vN, vV; varying float vZ; uniform float uGlow;
      void main() { float f = abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vec3(0.55, 0.72, 1.0) * f * f * uGlow * smoothstep(2.75, 1.5, vZ), 1.0); }`,
  });
  const ray = (where, profile) => {
    const m = new THREE.Mesh(turned(profile, 64).rotateX(Math.PI / 2), rays);
    m.frustumCulled = false;
    m.renderOrder = 1;
    where.add(m);
    return m;
  };
  const bundle = ray(parts.lens, [[0.235, BACK_GLASS], [0.25, 0.45], [0.284, 0.75], [0.3, 1.05], [0.35, 1.4], [0.35, 3.2]]);
  const cone = ray(parts.sensor, [[0.002, 0], [0.235, 1]]);
  const point = new THREE.Mesh(
    new THREE.PlaneGeometry(0.2, 0.2),
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: rays.uniforms,
      vertexShader: 'varying vec2 vAt; void main() { vAt = uv - 0.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vAt; uniform float uGlow; void main() { float r = length(vAt); gl_FragColor = vec4(vec3(0.8, 0.9, 1.0) * uGlow * (9.0 * exp(-r * r * 900.0) + 0.9 * exp(-r * r * 60.0)), 1.0); }',
    }),
  );
  point.position.z = SENSOR + 0.004;
  point.renderOrder = 1;
  parts.sensor.add(point);

  // Flat cable from the sensor to the processor board. It unfolds as the boards move apart.
  const STEPS = 28;
  const strip = new THREE.PlaneGeometry(0.34, 1, 1, STEPS);
  const lines = canvasTexture(256, 1024, (c) => {
    c.fillStyle = '#e9ecec';
    c.fillRect(0, 0, 256, 1024);
    c.fillStyle = 'rgb(120 130 136 / 0.5)';
    for (let i = 0; i < 15; i++) c.fillRect(14 + i * 16, 0, 5, 1024);
    c.fillStyle = '#1f5fae';
    c.fillRect(0, 0, 256, 46);
    c.fillRect(0, 978, 256, 46);
  });
  const cable = mesh(strip, std(0xffffff, 0, 0.5, { map: lines, side: THREE.DoubleSide }));
  cable.frustumCulled = false;
  stack.add(cable);
  const bend = new THREE.CubicBezierCurve3();
  const dot = new THREE.Vector3();
  function unfold() {
    const from = parts.sensor.position.z - 0.455;
    const to = parts.board.position.z - 0.515;
    const reach = 0.06 + Math.max(0, from - to) * 0.62;
    bend.v0.set(0, -0.3, from);
    bend.v1.set(0, -0.32, from - reach);
    bend.v2.set(0, DROP - 0.63, to + reach);
    bend.v3.set(0, DROP - 0.66, to);
    const p = strip.attributes.position;
    for (let i = 0; i <= STEPS; i++) {
      bend.getPoint(i / STEPS, dot);
      p.setXYZ(i * 2, -0.17, dot.y, dot.z);
      p.setXYZ(i * 2 + 1, 0.17, dot.y, dot.z);
    }
    p.needsUpdate = true;
    strip.computeVertexNormals();
  }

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
  const name = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map, color: 0xdfe6ec, transparent: true, depthWrite: false }));
  name.renderOrder = -1;
  scene.add(name);
  const BACK = 2.6;

  // What the sensor sees: a part in focus and one behind it --------------------------------
  function photograph(front, back) {
    const set = new THREE.Scene();
    set.environment = scene.environment;
    set.environmentIntensity = 1.5;
    const sun = new THREE.DirectionalLight(0xffffff, 1.7);
    sun.position.set(-2, 3, 3);
    set.add(sun);
    const g = machinedFlange().rotateX(Math.PI / 2);
    const near = new THREE.Mesh(g, mats.surface);
    near.position.set(-0.13, -0.05, 0);
    near.rotation.set(-0.35, 0.3, 0.2);
    const far = new THREE.Group();
    for (const [x, y, z, r] of [[0.55, 0.3, -1.3, 0.6], [-0.85, 0.55, -1.9, -0.4], [0.5, -0.75, -1.6, 1.2]]) {
      const m = new THREE.Mesh(g, mats.surface);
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
    /** Close the shutter once and flash the lamps. */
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
    /**
     * `apart` 0..1 pulls the parts out and opens the lens; `dark` 0..1 turns the studio down and takes the name away;
     * `tight` 0..1 closes the aperture for the cut to the next scene; `cover` shows the front with the window.
     */
    update(dt, { yaw, pitch, apart, dark, look, follow, tight = 0, cover = false }) {
      time = dt ? time + dt : Math.max(time, 2);
      click += dt;
      body.rotation.order = 'YXZ';
      body.rotation.set(pitch - look.y.value * 0.2 * follow, yaw + look.x.value * 0.42 * follow, 0);
      body.position.y = Math.sin(time * 0.9) * 0.025 * follow;
      stack.position.set(0, lerp(0.14, 0.16, apart), cover ? 0.4 : lerp(-0.36, 0, apart));
      PARTS.forEach((p) => {
        // The outer parts leave first.
        const order = 0.3 * (1 - Math.abs(p.out) / 1.85);
        parts[p.name].position.z = p.out * smooth(clamp((apart - order) / 0.7));
        parts[p.name].visible = !cover || p.name === 'shell';
      });
      parts.window.visible = cover;
      cable.visible = !cover && apart > 0.05;
      if (cable.visible) unfold();
      body.updateMatrixWorld();
      if (!cover) lens.update(smooth((apart - 0.3) / 0.6));
      shown = damp(shown, open, 9, dt || 1);
      const shut = click < 0.42 ? Math.sin((click / 0.42) * Math.PI) : 0;
      const size = holeAt(fStop(shown));
      lens.setHole(size * (1 - Math.max(tight, shut)));
      // The lamps come on a moment after the page opens.
      const on = smooth((time - 0.5) / 0.9);
      const flash = click < 0.7 ? Math.exp(-click * 7) : 0;
      phosphor.emissiveIntensity = 3.4 * on + flash * 12;
      stripe.emissiveIntensity = 0.95 * on + flash * 5;
      scene.environmentIntensity = lerp(1.05, 0.95, dark);
      key.intensity = lerp(1.9, 1.7, dark);
      wall.material.uniforms.uPower.value = lerp(1, 0.55, dark) * lerp(0.6, 1, on) + flash * 0.3;
      name.visible = dark < 1;
      name.material.opacity = 1 - dark;
      const wide = size / holeAt(F_MIN);
      bundle.scale.set(wide, wide, 1);
      cone.position.z = SENSOR;
      cone.scale.set(wide, wide, parts.lens.position.z + BACK_GLASS - parts.sensor.position.z - SENSOR);
      rays.uniforms.uGlow.value = 0.34 * dark * smooth((apart - 0.7) / 0.3) * lerp(0.7, 1.2, shown);
      bundle.visible = cone.visible = point.visible = rays.uniforms.uGlow.value > 0.002;
    },
    /** Where the label of a part is attached, in the scene. */
    anchor(tag, out, upright) {
      return parts[tag.on].localToWorld(out.set(...((upright && tag.upright) || tag.at)));
    },
  };
}
