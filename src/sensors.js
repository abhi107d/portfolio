// "Sensors beside the camera": every part passes an eddy current probe, the camera and a depth sensor. The software
// puts the three results together, and air blows the wrong parts off the belt.
import * as THREE from 'three';
import { Model, S, TAU, canvasTexture, clamp, lerp, mats, mesh, part, rod, seeded, smooth, surf, tone, turned } from './kit.js';
import { bar, crate, foot, visionCamera } from './things.js';
import { createView } from './studio.js';
import { C, box, dot, fill, line, panel, pin, spot, stroke, write } from './ink.js';

const TOP = 0.5; // of the belt
const WIDE = 0.6;
const SPEED = 0.5;
const EVERY = 1.86; // seconds between two parts
const [EDDY, EYE, DEPTH, AIR] = [-1.42, -0.47, 0.47, 1.4]; // where the stations stand
const [R, HIGH, TALL] = [0.155, 0.17, 0.235];
const BACK = -0.78; // the mounting plate behind the belt
const BEAM = TOP + 1.06;
const LOG = 270; // values in a chart, 60 of them in a second
const BIN = { x: AIR + 0.07, z: 0.83, w: 0.86, d: 0.58, h: 0.42 };

const bushing = (h) => turned([[0.07, 0], [R - 0.008, 0], [R, 0.008], [R, 0.05], [R - 0.006, 0.056], [0.119, 0.056], [0.112, 0.064], [0.112, h - 0.01], [0.102, h], [0.08, h], [0.07, h - 0.01], [0.07, 0]], 48);
/** Height of a part under the beam, `d` beside its middle. */
const heightAt = (d, h) => (d > R || d < 0.07 ? 0 : d > 0.112 ? 0.056 : h);

function frame() {
  const m = new Model();
  const paint = surf(0x3a434e, 0.1, 0.46, 0.5);
  // Belt frame and legs
  for (const z of [-1, 1]) bar(m, 0.1, 9, 0, TOP - 0.068, z * (WIDE / 2 + 0.052), 'x');
  for (const x of [-2.2, -0.75, 0.75, 2.2]) for (const z of [-1, 1]) {
    bar(m, 0.075, TOP - 0.2, x, (TOP - 0.2) / 2 + 0.08, z * (WIDE / 2 + 0.052));
    foot(m, x, z * (WIDE / 2 + 0.052));
  }
  // Mounting plate with a cable duct, and the beam that carries the stations
  m.box(paint, 5.6, 0.62, 0.03, 0, TOP + 0.24, BACK, 0.006);
  for (let i = 0; i < 9; i++) for (const y of [-0.03, 0.51]) m.screw(-2.6 + i * 0.65, TOP + y, BACK + 0.015, 'z', 0.014, S.steel);
  m.box(S.grey, 5.6, 0.11, 0.1, 0, TOP + 0.64, BACK + 0.03, 0.006);
  for (let i = 0; i < 70; i++) m.box(S.hole, 0.03, 0.07, 0.004, -2.72 + i * 0.079, TOP + 0.63, BACK + 0.081, 0.001);
  bar(m, 0.09, 9, 0, BEAM, BACK + 0.12, 'x');
  for (const x of [-2.75, 0, 2.75]) bar(m, 0.09, BEAM, x, BEAM / 2, BACK - 0.07);
  return m;
}
/** An arm from the beam to the middle of the belt, and a slide that hangs from it. */
function arm(m, x, low) {
  const end = 0.1;
  bar(m, 0.066, end - BACK - 0.16, x, BEAM + 0.078, (end + BACK + 0.16) / 2 - 0.02, 'z');
  m.box(S.alu, 0.11, 0.02, 0.13, x, BEAM + 0.05, BACK + 0.12, 0.004);
  const long = BEAM - low;
  m.box(S.steel, 0.075, long, 0.022, x, low + long / 2 + 0.02, -0.17, 0.004).box(S.hole, 0.014, long * 0.55, 0.004, x, low + long * 0.62, -0.157, 0.001);
  m.box(S.black, 0.1, 0.07, 0.05, x, BEAM - 0.02, -0.16, 0.008).rod(S.black, 0.024, 0.035, x, BEAM - 0.02, -0.12, 'z', 10);
}

/** Eddy current probe: a copper coil on its bobbin, under a black head. */
function probe() {
  const m = new Model();
  const black = surf(0x16181c, 0.1, 0.4, 0.4);
  const y = TOP + 0.335;
  m.put(turned([[0.05, 0], [0.172, 0], [0.176, 0.004], [0.176, 0.016], [0.172, 0.02], [0.118, 0.02], [0.118, 0.17], [0.172, 0.17], [0.176, 0.174], [0.176, 0.19], [0.17, 0.196], [0.05, 0.196]], 44), black, EDDY, y);
  const wire = { ...S.copper, color: new THREE.Color(0xd9793c), rough: 0.26, brush: 0 };
  for (let i = 0; i < 9; i++) m.put(turned(Array.from({ length: 9 }, (_, k) => [0.142 + Math.cos(-Math.PI / 2 + (k / 8) * Math.PI) * 0.0098, 0.0083 + Math.sin(-Math.PI / 2 + (k / 8) * Math.PI) * 0.0083]), 44), wire, EDDY, y + 0.0205 + i * 0.0166);
  m.put(turned([[0.05, 0.19], [0.118, 0.196], [0.118, 0.31], [0.108, 0.322], [0.05, 0.326], [0.03, 0.34], [0.03, 0.39], [0, 0.39]], 36), surf(0x2456c9, 0.05, 0.36, 0.3), EDDY, y);
  m.box(S.black, 0.09, 0.09, 0.1, EDDY, y + 0.265, -0.12, 0.01);
  m.hose(S.black, [[EDDY, y + 0.385, 0], [EDDY, y + 0.5, 0], [EDDY - 0.05, y + 0.56, -0.1], [EDDY - 0.14, y + 0.44, -0.36], [EDDY - 0.16, TOP + 0.74, BACK + 0.09]], 0.014);
  arm(m, EDDY, y + 0.24);
  return m;
}
/** The camera, with a ring of light below it. */
function eye() {
  const m = new Model();
  const y = TOP + 0.375;
  m.put(turned([[0.13, 0.012], [0.235, 0.012], [0.24, 0.018], [0.24, 0.06], [0.232, 0.068], [0.14, 0.068], [0.13, 0.058], [0.13, 0.012]], 48), surf(0x1b1e23, 0.3, 0.4, 0.3), EYE, y);
  m.glow(turned([[0.135, 0.012], [0.135, 0], [0.235, 0], [0.235, 0.012]], 48), 0xf3f7ff, 1.7, EYE, y);
  m.add(new Model().add(visionCamera({ cable: false })).scale(0.72), EYE, y + 0.1, 0);
  m.box(S.black, 0.2, 0.05, 0.12, EYE, y + 0.5, -0.13, 0.008).box(S.black, 0.06, 0.03, 0.16, EYE, y + 0.045, -0.21, 0.005);
  m.hose(S.black, [[EYE - 0.045, y + 0.58, -0.03], [EYE - 0.045, y + 0.68, -0.05], [EYE - 0.09, y + 0.68, -0.2], [EYE - 0.15, y + 0.5, -0.5], [EYE - 0.15, TOP + 0.74, BACK + 0.09]], 0.012);
  m.hose(tone(S.black, 0x2d5fa8), [[EYE + 0.04, y + 0.58, -0.03], [EYE + 0.045, y + 0.67, -0.05], [EYE + 0.09, y + 0.66, -0.2], [EYE + 0.15, y + 0.48, -0.5], [EYE + 0.15, TOP + 0.74, BACK + 0.09]], 0.012);
  arm(m, EYE, y + 0.02);
  return m;
}
/** Depth sensor: the beam leaves it straight down, the light that comes back enters beside it. */
function depth() {
  const m = new Model();
  const y = TOP + 0.52;
  const shell = surf(0x1f4fd0, 0, 0.34, 0.35);
  m.box(shell, 0.36, 0.23, 0.13, DEPTH, y + 0.13, 0, 0.016).box(S.black, 0.35, 0.03, 0.122, DEPTH, y + 0.004, 0, 0.006);
  m.box(tone(S.white, 0xe7ebee), 0.15, 0.075, 0.003, DEPTH - 0.06, y + 0.155, 0.066, 0.001).box(S.hole, 0.09, 0.012, 0.004, DEPTH - 0.07, y + 0.168, 0.067, 0.001).box(S.hole, 0.06, 0.012, 0.004, DEPTH - 0.085, y + 0.143, 0.067, 0.001);
  m.box(S.yellow, 0.05, 0.045, 0.003, DEPTH + 0.115, y + 0.155, 0.066, 0.001);
  for (const x of [-0.15, 0.15]) for (const k of [0.05, 0.215]) m.screw(DEPTH + x, y + k, 0.065, 'z', 0.012, S.steel);
  for (const x of [-0.085, 0.1]) m.put(turned([[0.03, 0], [0.036, 0.004], [0.036, 0.02]], 24), S.chrome, DEPTH + x, y - 0.024);
  m.glow(rod(0.007, 0.005, 10), 0x35ff9d, 2.6, DEPTH + 0.055, y + 0.215, 0.066, Math.PI / 2);
  m.put(turned([[0.026, 0], [0.026, 0.045], [0.014, 0.06], [0, 0.06]], 18), S.steel, DEPTH + 0.1, y + 0.245, -0.02);
  m.hose(S.black, [[DEPTH + 0.1, y + 0.29, -0.02], [DEPTH + 0.1, y + 0.38, -0.05], [DEPTH + 0.06, y + 0.4, -0.2], [DEPTH - 0.06, y + 0.26, -0.5], [DEPTH - 0.1, TOP + 0.74, BACK + 0.09]], 0.012);
  m.box(S.black, 0.1, 0.09, 0.1, DEPTH, y + 0.15, -0.11, 0.008);
  arm(m, DEPTH, y + 0.1);
  return m;
}
/** Air nozzle behind the belt, with its valve. */
function nozzle() {
  const m = new Model();
  const [y, z] = [TOP + 0.085, -WIDE / 2 - 0.13];
  m.box(S.alu, 0.3, 0.09, 0.1, AIR, y, z, 0.01).box(S.black, 0.28, 0.05, 0.05, AIR, y, z + 0.07, 0.008);
  for (let i = -2; i <= 2; i++) m.rod(S.brass, 0.013, 0.05, AIR + i * 0.055, y, z + 0.11, 'z', 12, 0.017);
  m.box(S.alu, 0.09, 0.03, 0.34, AIR, y - 0.055, z - 0.16, 0.005);
  m.box(S.charcoal, 0.13, 0.15, 0.11, AIR + 0.02, TOP + 0.36, BACK + 0.08, 0.01).box(S.blue, 0.11, 0.06, 0.09, AIR + 0.02, TOP + 0.46, BACK + 0.08, 0.008);
  m.hose(tone(S.blue, 0x2f6fe8), [[AIR + 0.02, TOP + 0.29, BACK + 0.12], [AIR + 0.02, TOP + 0.2, BACK + 0.15], [AIR + 0.1, TOP + 0.17, z - 0.06], [AIR + 0.1, y + 0.05, z]], 0.018);
  m.hose(tone(S.blue, 0x2f6fe8), [[AIR + 0.12, TOP + 0.36, BACK + 0.1], [AIR + 0.32, TOP + 0.38, BACK + 0.1], [AIR + 0.42, TOP + 0.55, BACK + 0.09], [AIR + 0.42, TOP + 0.8, BACK + 0.09]], 0.018);
  return m;
}
/** Small board with the microcontroller that reads the depth sensor, in a box with a clear lid. */
function board() {
  const m = new Model();
  const [x, y, z] = [0.0, TOP + 0.25, BACK + 0.06];
  const pcb = surf(0x0f5d46, 0, 0.38, 0.1);
  const gold = surf(0xd9b25a, 1, 0.3, 0, 0);
  m.box(tone(S.white, 0xc9cfd3), 0.52, 0.36, 0.08, x, y, z, 0.014).box(S.hole, 0.47, 0.31, 0.004, x, y, z + 0.04, 0.002);
  m.box(pcb, 0.43, 0.265, 0.014, x, y, z + 0.052, 0.003);
  const f = z + 0.06;
  // Controller with its pins
  m.box(S.black, 0.085, 0.085, 0.014, x - 0.015, y, f + 0.006, 0.002);
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) {
    const d = (i - 4) * 0.0085;
    m.box(S.chrome, 0.0035, 0.009, 0.003, x - 0.015 + d, y + s * 0.047, f + 0.002, 0.0005).box(S.chrome, 0.009, 0.0035, 0.003, x - 0.015 + s * 0.047, y + d, f + 0.002, 0.0005);
  }
  for (const s of [-1, 1]) {
    m.box(S.black, 0.36, 0.022, 0.018, x, y + s * 0.112, f + 0.008, 0.002);
    for (let i = 0; i < 18; i++) m.box(gold, 0.007, 0.007, 0.02, x - 0.17 + i * 0.02, y + s * 0.112, f + 0.013, 0.001);
  }
  m.box(S.chrome, 0.05, 0.036, 0.018, x - 0.19, y, f + 0.008, 0.003).box(S.chrome, 0.045, 0.016, 0.012, x + 0.065, y + 0.05, f + 0.006, 0.005);
  for (const [dx, dy] of [[0.08, 0.0], [0.08, -0.03], [0.1, -0.055], [0.115, 0.02], [-0.09, 0.055], [-0.1, -0.05]]) m.box(tone(S.white, 0xc8a878), 0.014, 0.008, 0.006, x + dx, y + dy, f + 0.002, 0.001);
  m.box(tone(S.green, 0x2a9d5c), 0.05, 0.09, 0.035, x + 0.18, y - 0.03, f + 0.016, 0.004);
  for (const k of [-1, 0, 1]) m.rod(S.steel, 0.009, 0.004, x + 0.18, y - 0.03 + k * 0.028, f + 0.035, 'z', 10);
  for (const dx of [-0.24, 0.24]) for (const dy of [-0.16, 0.16]) m.screw(x + dx, y + dy, z + 0.04, 'z', 0.011, S.steel);
  m.hose(S.black, [[x + 0.18, y + 0.02, f + 0.03], [x + 0.18, y + 0.15, f + 0.05], [x + 0.17, y + 0.3, f + 0.01], [x + 0.17, TOP + 0.6, BACK + 0.09]], 0.01);
  return m;
}

/** The moving belt. */
function belt() {
  const random = seeded(4);
  const long = 3; // of one repeat
  const map = canvasTexture(1024, 206, (c, w, h) => {
    c.fillStyle = '#262b31';
    c.fillRect(0, 0, w, h);
    const wear = c.createLinearGradient(0, 0, 0, h);
    for (const [at, a] of [[0, 0.12], [0.18, 0.02], [0.5, 0.1], [0.82, 0.02], [1, 0.12]]) wear.addColorStop(at, `rgba(160,170,180,${a})`);
    c.fillStyle = wear;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) {
      c.fillStyle = random() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.14)';
      c.fillRect(random() * w, random() * h, 1 + random() * 3, 1 + random() * 1.6);
    }
    for (let i = 0; i < 40; i++) {
      c.strokeStyle = `rgba(196,204,212,${0.03 + random() * 0.09})`;
      c.lineWidth = 1;
      const [x, y] = [random() * w, random() * h];
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + 30 + random() * 170, y + (random() - 0.5) * 7);
      c.stroke();
    }
    c.strokeStyle = 'rgba(0,0,0,0.55)';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(300, 0);
    c.lineTo(350, h);
    c.stroke();
  });
  map.wrapS = THREE.RepeatWrapping;
  map.repeat.x = 9 / long;
  const top = mesh(new THREE.PlaneGeometry(9, WIDE).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map, roughness: 0.58 }), 0, TOP, 0);
  top.castShadow = false;
  return { top, run: (s) => (map.offset.x = (map.offset.x - s / long) % 1) };
}
const shine = (vertex, fragment, uniforms = {}) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uPower: { value: 0 }, ...uniforms },
  vertexShader: `varying vec2 vUv; varying vec3 vN, vE; void main() { vUv = uv; vec4 e = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vE = -e.xyz; gl_Position = projectionMatrix * e; ${vertex} }`,
  fragmentShader: `varying vec2 vUv; varying vec3 vN, vE; uniform float uPower; ${fragment}`,
});

const FAULT = { metal: 'Wrong material', tall: 'Wrong height' };

export function createSensors({ stage }) {
  const { scene, rim, soft } = stage({ key: [-2.4, 5.4, 4.6], reach: 3.1, middle: [0, 0.5, 0], near: 8.5, far: 14.5, env: 0.62, power: 2.6, tint: 0x141b25, back: [0, 1.6, -4.4, 16, 6] });
  rim.intensity = 1.5;
  soft.intensity = 0.55;
  const { camera, set } = createView({ fov: 24 });

  const all = new Model();
  for (const m of [frame(), probe(), eye(), depth(), nozzle(), board()]) all.add(m);
  scene.add(all.mesh());
  const { top, run } = belt();
  const bin = crate(0xc23322, BIN.w, BIN.d, BIN.h);
  bin.position.set(BIN.x, 0, BIN.z);
  scene.add(top, bin);

  // Light of the sensors
  const add = (geometry, material, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z);
    m.renderOrder = 4;
    scene.add(m);
    return m;
  };
  // The field of the coil: rings that open downwards
  const field = [0, 1, 2, 3].map((i) => add(new THREE.TorusGeometry(1, 0.035, 8, 60).rotateX(Math.PI / 2), shine('', 'void main() { float f = 1.0 - abs(dot(normalize(vN), normalize(vE))); gl_FragColor = vec4(vec3(0.32, 0.55, 1.0) * uPower * (0.5 + f), 1.0); }'), EDDY, TOP + 0.3 - i * 0.05, 0));
  const lamp = add(new THREE.PlaneGeometry(0.95, 0.95).rotateX(-Math.PI / 2), shine('', 'void main() { float r = length(vUv - 0.5) * 2.0; gl_FragColor = vec4(vec3(0.9, 0.95, 1.0) * uPower * pow(max(0.0, 1.0 - r), 1.6), 1.0); }'), EYE, TOP + 0.004, 0);
  const cone = add(new THREE.CylinderGeometry(0.2, 0.24, 0.37, 40, 1, true), shine('', 'void main() { float f = abs(dot(normalize(vN), normalize(vE))); gl_FragColor = vec4(vec3(0.8, 0.9, 1.0) * uPower * f * f * (0.2 + vUv.y), 1.0); }'), EYE, TOP + 0.187, 0);
  const red = (r, power) => add(rod(r, 1, 10).translate(0, -0.5, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.09, 0.05).multiplyScalar(power), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  const beams = [red(0.0055, 3.4), red(0.0045, 0.9)];
  const hit = add(new THREE.PlaneGeometry(0.16, 0.16), shine('', 'void main() { float r = length(vUv - 0.5) * 2.0; gl_FragColor = vec4((vec3(1.0, 0.13, 0.07) * exp(-r * r * 9.0) * 2.4 + vec3(1.0, 0.8, 0.7) * exp(-r * r * 90.0) * 4.0) * step(r, 1.0), 1.0); }'));
  const jets = [-2, -1, 0, 1, 2].map((i) => {
    const j = add(new THREE.CylinderGeometry(0.052, 0.012, 0.62, 14, 1, true).translate(0, 0.31, 0).rotateX(Math.PI / 2), shine('', 'uniform float uTime; void main() { float f = abs(dot(normalize(vN), normalize(vE))); float s = 0.7 + 0.3 * sin(vUv.y * 40.0 - uTime * 90.0); gl_FragColor = vec4(vec3(0.75, 0.88, 1.0) * uPower * f * f * (1.0 - vUv.y) * s, 1.0); }', { uTime: { value: 0 } }), AIR + i * 0.055, TOP + 0.085, -WIDE / 2 + 0.01);
    j.rotation.y = i * 0.05;
    return j;
  });
  const led = add(rod(0.008, 0.006, 10).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0 }), 0.115, TOP + 0.3, BACK + 0.123);

  const shapes = Object.fromEntries([['fine', HIGH, { ...S.steel, rough: 0.27, brush: 0.35 }], ['metal', HIGH, { ...S.brass, rough: 0.27 }], ['tall', TALL, { ...S.steel, rough: 0.27, brush: 0.35 }]].map(([k, h, s]) => [k, part(bushing(h), s)]));
  const pool = Array.from({ length: 11 }, () => {
    const m = mesh(shapes.fine, mats.surface);
    m.visible = false;
    scene.add(m);
    return m;
  });

  // ---------------------------------------------------------------------------------------
  let [now, next, wish, count, id, sample] = [0, 0, null, 1, 212, 0];
  let parts = [];
  const log = [[], []];
  const signal = [
    () => parts.reduce((sum, p) => sum + (p.kind === 'metal' ? 0.95 : 0.58) * Math.exp(-(((p.x - EDDY) / 0.15) ** 2)) * !p.gone, 0.06) + (Math.sin(now * 61) + Math.sin(now * 97)) * 0.007,
    () => 0.06 + under() * 3.06 + (Math.sin(now * 71) + Math.sin(now * 53)) * 0.004,
  ];
  /** What the beam meets. */
  const under = () => {
    const p = parts.find((q) => !q.gone && Math.abs(q.x - DEPTH + 0.085) < R);
    return p ? heightAt(Math.abs(p.x - DEPTH + 0.085), p.high) : 0;
  };
  const wrong = (p) => FAULT[p.kind];

  function step(dt, pointer, w, h) {
    now += dt;
    if (now >= next) {
      const kind = wish ?? (++count % 4 === 0 ? (count % 8 ? 'metal' : 'tall') : 'fine');
      wish = null;
      parts.push({ id: id++, x: -3.1, kind, high: kind === 'tall' ? TALL : HIGH, gone: 0, y: TOP, z: 0, vy: 0, vz: 0, turn: (id * 1.7) % 6, tip: 0 });
      next += EVERY;
    }
    run(dt * SPEED);
    let blow = 0;
    for (const p of parts) {
      if (p.gone || (wrong(p) && p.x >= AIR)) {
        // Air pushes the part to the front; it slides off the belt and falls into the box.
        p.gone += dt;
        blow = Math.max(blow, smooth((0.3 - p.gone) / 0.1));
        if (p.gone < 0.14) p.vz += dt * 15;
        const off = p.z > WIDE / 2 + 0.03;
        if (off) p.vy -= dt * 8;
        p.z += p.vz * dt;
        p.x += (off ? 0.1 : 0.22) * dt;
        p.y += p.vy * dt;
        if (off) p.tip += dt * 4.6;
        if (p.y < 0.07) p.done = true;
      } else p.x += dt * SPEED;
    }
    parts = parts.filter((p) => p.x < 3.4 && !p.done);
    pool.forEach((m, i) => {
      const p = parts[i];
      m.visible = !!p;
      if (!p) return;
      m.geometry = shapes[p.kind];
      m.position.set(p.x, p.y, p.z);
      m.rotation.set(p.tip, p.turn, 0, 'XYZ');
    });

    const near = Math.max(0, ...parts.map((p) => (p.gone ? 0 : Math.exp(-(((p.x - EDDY) / 0.17) ** 2)))));
    field.forEach((f, i) => {
      const k = ((now * 1.5 + i / 4) % 1);
      f.position.y = TOP + 0.325 - k * 0.17;
      f.scale.set(0.12 + k * 0.13, 0.3, 0.12 + k * 0.13);
      f.material.uniforms.uPower.value = (0.22 + near * 1.5) * Math.sin(k * Math.PI);
    });
    const flash = Math.max(0, ...parts.map((p) => (p.x > EYE && !p.gone ? Math.exp((EYE - p.x) * 15) : 0)));
    lamp.material.uniforms.uPower.value = 0.1 + flash * 1.1;
    cone.material.uniforms.uPower.value = 0.05 + flash * 0.75;
    const at = TOP + under();
    const [bx, by] = [DEPTH - 0.085, TOP + 0.5];
    beams[0].position.set(bx, by, 0);
    beams[0].scale.y = by - at;
    beams[1].position.set(DEPTH + 0.1, by, 0);
    beams[1].scale.y = Math.hypot(0.185, by - at);
    beams[1].rotation.z = -Math.atan2(0.185, by - at);
    hit.position.set(bx, at + 0.01, 0.004);
    hit.quaternion.copy(camera.quaternion);
    hit.scale.setScalar(0.92 + Math.sin(now * 40) * 0.08);
    for (const j of jets) {
      j.material.uniforms.uPower.value = blow * 1.3;
      j.material.uniforms.uTime.value = now;
      j.visible = blow > 0.01;
    }
    led.material.color.setRGB(0.15, 1, 0.5).multiplyScalar(under() > 0 ? 4 : 0.35);
    for (sample += dt; sample >= 1 / 60; sample -= 1 / 60) for (const i of [0, 1]) {
      log[i].push(signal[i]());
      if (log[i].length > LOG) log[i].shift();
    }

    const foot = panelHeight(h) + 8;
    const far = Math.max(1.66 / (1 - foot / h), (w < 480 ? 3.72 : 4.5) / (w / h)) / 0.425;
    set({ at: [0.02, TOP + 0.48, 0], turn: -0.16, tilt: 0.34, far, shift: [0, -(foot / h) * 0.5 + 0.005] }, w, h, dt, pointer);
  }
  const panelHeight = (h) => clamp(h * 0.33, 88, 126);

  /** A round mark: open, a green tick or a red cross. */
  function mark(c, x, y, r, good) {
    if (good === undefined) {
      c.beginPath();
      c.arc(x, y, r - 1, 0, 7);
      return stroke(c, 'rgb(190 208 230 / 0.45)', 1.4);
    }
    dot(c, x, y, r, good ? C.green : C.red);
    const k = r * 0.42;
    if (good) line(c, [[x - k * 1.05, y + k * 0.1], [x - k * 0.2, y + k * 0.9], [x + k * 1.1, y - k * 0.8]], '#08130d', r * 0.32);
    else for (const s of [-1, 1]) line(c, [[x - k * 0.85, y - s * k * 0.85], [x + k * 0.85, y + s * k * 0.85]], '#1c0805', r * 0.32);
  }
  const results = (p) => [p.x > EDDY + 0.1 ? p.kind !== 'metal' : undefined, p.x > EYE + 0.06 ? true : undefined, p.x > DEPTH + 0.1 ? p.kind !== 'tall' : undefined];

  function draw(c, w, h) {
    const slim = w < 480;
    const size = slim ? 12.5 : 13.5;
    const name = (at, off, text) => pin(c, w, spot(at, camera, w, h), off, text, { size });
    name([EDDY - 0.06, TOP + 0.6, 0.1], [slim ? -14 : -44, slim ? -20 : -22], 'Eddy current');
    name([EYE, TOP + 0.95, 0.09], [slim ? -8 : -46, -14], 'Camera');
    name([DEPTH + 0.1, TOP + 0.76, 0.06], [slim ? 12 : 40, -18], 'Depth sensor');
    if (!slim) name([0.02, TOP + 0.22, BACK + 0.13], [34, -46], 'STM32');

    // Below every part: what each station has found so far
    for (const p of parts) {
      if (p.gone > 0.12 || p.x < EDDY + 0.1) continue;
      const [x, y] = spot([p.x, TOP - 0.1, WIDE / 2 + 0.11], camera, w, h);
      const [r, gap] = slim ? [5, 13] : [6.5, 17];
      const found = results(p);
      const bad = found.includes(false);
      c.globalAlpha = clamp((p.x - EDDY - 0.1) / 0.06) * clamp((w + 30 - x) / 30) * clamp((0.12 - p.gone) / 0.12);
      panel(c, x - gap - r - 5, y - r - 4, gap * 2 + r * 2 + 10, r * 2 + 8, r + 4);
      if (bad || found[2]) {
        box(c, x - gap - r - 5, y - r - 4, gap * 2 + r * 2 + 10, r * 2 + 8, r + 4);
        stroke(c, bad ? C.red : C.green, 1.4);
      }
      found.forEach((good, i) => mark(c, x + (i - 1) * gap, y, r, good));
      c.globalAlpha = 1;
    }
    for (const p of parts) if (p.gone) {
      const [x, y] = spot([BIN.x, BIN.h + 0.04, BIN.z + 0.1], camera, w, h);
      pin(c, w, [x, y - 4], [slim ? -6 : 24, slim ? -30 : -34], FAULT[p.kind], { size, color: C.red, alpha: clamp(p.gone / 0.1) });
    }

    // The two measurements, and on wide cards the result of the part that comes next
    const high = panelHeight(h);
    const [x0, y0, pw] = [8, h - high - 8, w - 16];
    panel(c, x0, y0, pw, high);
    const third = pw > 600 ? 176 : 0;
    const gap = slim ? 10 : 16;
    const wide = (pw - third - gap * (third ? 3 : 3)) / 2;
    [['Eddy current: material', 'Material'], ['Depth sensor: height', 'Height']].forEach((names, i) => {
      const x = x0 + gap + i * (wide + gap);
      const y = y0 + (slim ? 24 : 27);
      const deep = high - (slim ? 32 : 37);
      const Y = (v) => y + deep - 4 - v * (deep - 6);
      const n = log[i].length;
      const recent = Math.max(0, ...log[i].slice(-46));
      const state = recent > 0.74 ? 2 : recent > 0.46 ? 1 : 0;
      write(c, names[slim ? 1 : 0], x, y0 + (slim ? 17 : 19), { size: slim ? 12.5 : 13.5, weight: 560, color: C.ink });
      if (state) write(c, state > 1 ? (slim ? 'Wrong' : 'Outside the limits') : 'OK', x + wide, y0 + (slim ? 17 : 19), { size: slim ? 12.5 : 13.5, weight: 680, color: state > 1 ? C.red : C.green, align: 'right' });
      c.save();
      box(c, x, y, wide, deep, 5);
      fill(c, 'rgb(143 168 255 / 0.07)');
      c.clip();
      // Allowed range
      c.fillStyle = 'rgb(79 220 155 / 0.13)';
      c.fillRect(x, Y(0.7), wide, Y(0.46) - Y(0.7));
      c.setLineDash([4, 4]);
      for (const v of [0.46, 0.7]) line(c, [[x, Y(v)], [x + wide, Y(v)]], 'rgb(79 220 155 / 0.55)', 1);
      c.setLineDash([]);
      const at = (j) => x + wide - 5 - (j / LOG) * wide;
      c.beginPath();
      for (let j = 0; j < n; j++) c.lineTo(at(j), Y(log[i][n - 1 - j]));
      c.lineJoin = 'round';
      stroke(c, C.blue, slim ? 1.8 : 2.1);
      // Whatever leaves the range is red.
      c.save();
      c.beginPath();
      c.rect(x, y, wide, Y(0.72) - y);
      c.clip();
      c.beginPath();
      for (let j = 0; j < n; j++) c.lineTo(at(j), Y(log[i][n - 1 - j]));
      stroke(c, C.red, slim ? 2.2 : 2.6);
      c.restore();
      c.beginPath();
      c.moveTo(at(0), Y(0));
      for (let j = 0; j < n; j++) c.lineTo(at(j), Y(log[i][n - 1 - j]));
      c.lineTo(at(n - 1), Y(0));
      fill(c, 'rgb(143 168 255 / 0.12)');
      if (n) dot(c, at(0), Y(log[i][n - 1]), 3, '#fff');
      c.restore();
    });
    if (!third) return;
    const p = parts.filter((q) => q.gone < 0.6 && q.x < AIR + 0.32).sort((a, b) => b.x - a.x)[0];
    if (!p) return;
    const x = x0 + pw - third + 2;
    line(c, [[x - 9, y0 + 12], [x - 9, y0 + high - 12]], 'rgb(190 208 230 / 0.16)', 1);
    const found = results(p);
    const row = (high - 22) / 4;
    const say = found.includes(false) ? [FAULT[p.kind], C.red] : found[2] ? ['Good part', C.green] : [`Part ${p.id}`, C.ink];
    write(c, say[0], x + 6, y0 + 11 + row * 0.68, { size: 14.5, weight: 700, color: say[1] });
    ['Material', 'Picture', 'Height'].forEach((s, i) => {
      const y = y0 + 11 + row * (i + 1.5);
      mark(c, x + 13, y, 7, found[i]);
      write(c, s, x + 28, y + 4.6, { size: 13.5, weight: 540, color: found[i] === undefined ? C.dim : C.ink });
    });
  }

  return {
    scene,
    camera,
    warm: 13,
    ahead: 2.4,
    step,
    draw,
    /** The buttons: a part of the wrong material, one of the wrong height. */
    press(i) {
      wish = ['metal', 'tall'][i];
    },
  };
}
