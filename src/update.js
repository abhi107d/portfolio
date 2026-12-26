// "Updates for machines in the field": a server builds and packs a new version and sends it to the chosen machines.
// One of them crashes with it and goes back to the old version by itself.
import * as THREE from 'three';
import { Model, S, TAU, clamp, lerp, mesh, rod, seeded, smooth, surf, tone, turned } from './kit.js';
import { HUE, cable, route } from './cable.js';
import { createView } from './studio.js';
import { C, box, dot, fill, line, panel, spot, stroke, width, write } from './ink.js';

// The machines stand around the server, all with their front towards us.
const PLACES = [[-1.42, -1.75], [1.42, -1.75], [-2.5, 0.1], [2.5, 0.1], [-1.32, 1.85], [1.32, 1.85]];
const BUILD = 1.0; // seconds
const PACK = 0.55;
const APART = 0.4; // between two machines
const LOAD = 1.5;
const CHECK = 0.75;
const START = 0.8;
const BELT = 0.56;

/** A small inspection machine: cabinet, belt, and a hood with the camera inside. */
function unit() {
  const m = new Model();
  const shell = surf(0xd9dee1, 0, 0.38, 0.4);
  const dark = surf(0x2a3038, 0.1, 0.42, 0.4);
  m.box(dark, 1.18, 0.07, 0.7, 0, 0.065, 0, 0.01).box(shell, 1.24, 0.38, 0.76, 0, 0.285, 0, 0.022);
  for (const x of [-0.5, 0.5]) for (const z of [-0.28, 0.28]) m.rod(S.steel, 0.035, 0.04, x, 0.02, z, 'y', 12);
  // Doors, handles, air slots
  m.box(S.hole, 0.008, 0.33, 0.004, 0.08, 0.285, 0.381, 0.001);
  for (const x of [-0.02, 0.18]) m.box(dark, 0.022, 0.12, 0.024, x, 0.3, 0.39, 0.006);
  for (let i = 0; i < 5; i++) m.box(S.hole, 0.24, 0.01, 0.004, -0.38, 0.2 + i * 0.028, 0.381, 0.001);
  m.box(dark, 1.3, 0.035, 0.82, 0, 0.492, 0, 0.008);
  // Belt
  m.box(S.black, 1.7, 0.03, 0.24, 0, BELT - 0.015, 0.1, 0.01);
  for (const z of [-0.04, 0.24]) m.box(S.alu, 1.72, 0.06, 0.03, 0, BELT - 0.018, z, 0.006);
  for (const x of [-0.84, 0.84]) m.rod(S.steel, 0.026, 0.26, x, BELT - 0.026, 0.1, 'z', 14);
  for (const x of [-0.72, 0.72]) m.box(S.alu, 0.05, 0.05, 0.22, x, 0.51, 0.1, 0.006);
  // Hood with a lit window, open where the belt goes through
  m.box(shell, 0.62, 0.3, 0.66, 0, 0.905, -0.01, 0.024);
  for (const x of [-0.285, 0.285]) for (const z of [-0.305, 0.285]) m.box(shell, 0.05, 0.27, 0.05, x, 0.64, z, 0.006);
  m.box(shell, 0.62, 0.27, 0.03, 0, 0.64, -0.325, 0.006);
  m.box(dark, 0.56, 0.05, 0.6, 0, 0.755, -0.01, 0.006);
  m.box(S.steel, 0.09, 0.12, 0.09, 0, 0.7, 0.1, 0.012);
  // Lamp foot and the arm of the screen
  m.put(turned([[0.045, 1.05], [0.045, 1.065], [0.022, 1.075], [0.018, 1.13]], 20), dark, -0.22, 0, -0.18);
  m.rod(dark, 0.018, 0.34, 0.5, 0.67, 0.2, 'y', 12).box(dark, 0.36, 0.26, 0.03, 0.5, 0.92, 0.24, 0.01);
  return m;
}
/** Server cabinet with a glass door. */
function server() {
  const m = new Model();
  const body = surf(0x23282f, 0.25, 0.4, 0.35);
  for (const x of [-0.44, 0.44]) m.box(body, 0.05, 1.78, 0.82, x, 0.93, 0, 0.01);
  m.box(body, 0.93, 0.05, 0.82, 0, 1.81, 0, 0.01).box(body, 0.93, 0.08, 0.82, 0, 0.06, 0, 0.01).box(body, 0.86, 1.7, 0.04, 0, 0.93, -0.39, 0.004);
  for (let i = 0; i < 8; i++) {
    const y = 0.22 + i * 0.198;
    m.box(tone(S.charcoal, i === 7 ? 0x1b1f25 : 0x353c45), 0.8, 0.165, 0.68, 0, y, 0.02, 0.006);
    if (i === 7) for (let k = 0; k < 9; k++) m.box(S.hole, 0.07, 0.03, 0.006, -0.32 + k * 0.08, y, 0.362, 0.002);
    else {
      for (let k = 0; k < 6; k++) m.box(S.black, 0.092, 0.12, 0.012, -0.33 + k * 0.1, y, 0.362, 0.004).box(S.steel, 0.05, 0.012, 0.012, -0.33 + k * 0.1, y - 0.042, 0.37, 0.002);
      m.box(S.black, 0.1, 0.12, 0.01, 0.31, y, 0.362, 0.004);
    }
  }
  for (const x of [-0.3, 0.3]) for (const z of [-0.3, 0.3]) m.rod(S.steel, 0.045, 0.03, x, 0.012, z, 'y', 14);
  m.box(S.steel, 0.02, 0.26, 0.03, 0.4, 0.95, 0.44, 0.006);
  return m;
}

const TEXT = { old: 'Running', load: 'Downloading', check: 'Checking', start: 'Restarting', new: 'Updated', crash: 'Crashed', back: 'Going back', kept: 'Old version back' };
const INK = { old: C.soft, load: C.blue, check: C.blue, start: C.amber, new: C.green, crash: C.red, back: C.amber, kept: C.amber };
const GLOW = { old: HUE.green, load: HUE.blue, check: HUE.blue, start: HUE.amber, new: HUE.green, crash: HUE.red, back: HUE.amber, kept: HUE.green };

export function createUpdate({ stage }) {
  const { scene, rim, soft } = stage({ key: [-3.2, 6.4, 4.4], reach: 4.3, middle: [0, 0.2, 0], near: 11, far: 19, env: 0.55, power: 2.7, tint: 0x10161f, back: [0, 3.6, -8, 26, 7.2] });
  rim.intensity = 1.1;
  soft.intensity = 0.4;
  const { camera, set } = createView({ fov: 24 });
  const at = new THREE.Matrix4();
  const ink = new THREE.Color();

  const instanced = (geometry, material, n, shadow = true) => {
    const m = new THREE.InstancedMesh(geometry, material, n);
    m.castShadow = m.receiveShadow = shadow;
    m.frustumCulled = false;
    scene.add(m);
    return m;
  };
  const N = PLACES.length;
  const body = unit().mesh();
  const bodies = instanced(body.geometry, body.material, N);
  const shine = () => new THREE.MeshBasicMaterial({ color: 0xffffff });
  const lamps = instanced(turned([[0, 0], [0.042, 0], [0.042, 0.13], [0.036, 0.14], [0, 0.14]], 20), shine(), N, false);
  const screens = instanced(new THREE.PlaneGeometry(0.31, 0.21), shine(), N, false);
  const inside = instanced(new THREE.BoxGeometry(0.5, 0.008, 0.5), shine(), N, false);
  PLACES.forEach(([x, z], i) => {
    bodies.setMatrixAt(i, at.makeTranslation(x, 0, z));
    lamps.setMatrixAt(i, at.makeTranslation(x - 0.22, 1.13, z - 0.18));
    screens.setMatrixAt(i, at.makeTranslation(x + 0.5, 0.92, z + 0.257));
    inside.setMatrixAt(i, at.makeTranslation(x, 0.727, z - 0.01));
  });
  const DISCS = 5;
  const discs = instanced(turned([[0.024, 0], [0.066, 0], [0.066, 0.03], [0.045, 0.03], [0.045, 0.05], [0.024, 0.05], [0.024, 0]], 24), new THREE.MeshStandardMaterial({ color: 0xc9ced2, metalness: 0.9, roughness: 0.32 }), N * DISCS);

  // Around each machine a ring on the floor shows how far the update is.
  const rings = PLACES.map(([x, z]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 2.1), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uHue: { value: new THREE.Color() }, uPart: { value: 1 }, uPower: { value: 0.3 }, uWave: { value: 9 } },
      vertexShader: 'varying vec2 vAt; void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec2 vAt; uniform vec3 uHue; uniform float uPart, uPower, uWave;
        float edge(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
        void main() {
          float d = edge(vAt, vec2(1.0, 0.62), 0.24);
          float line = smoothstep(0.022, 0.008, abs(d));
          float round = fract(atan(vAt.x, -vAt.y) / 6.2831853 + 0.5); // starts at the back, clockwise
          float done = smoothstep(0.0, 0.004, uPart - round);
          float near = exp(-max(d, 0.0) * 7.0) * 0.1 * step(0.0, d) + exp(d * 5.0) * 0.05 * step(d, 0.0);
          float wave = smoothstep(0.09, 0.0, abs(d - uWave)) * exp(-uWave * 6.0) * 1.6;
          gl_FragColor = vec4(uHue * uPower * (line * mix(0.18, 1.7, done) + near * (0.4 + done) + wave), 1.0);
        }`,
    }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.008, z + 0.02);
    scene.add(m);
    return m.material.uniforms;
  });
  // The check: a sheet of light that goes up through the machine
  const sheets = PLACES.map(([x, z]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.05), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uPower: { value: 0 } },
      vertexShader: 'varying vec2 vAt; void main() { vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec2 vAt; uniform float uPower;
        void main() {
          vec2 e = min(vAt, 1.0 - vAt) * vec2(1.8, 1.05);
          float rim = smoothstep(0.02, 0.004, min(e.x, e.y));
          vec2 g = abs(fract(vAt * vec2(18.0, 10.5)) - 0.5);
          gl_FragColor = vec4(vec3(0.3, 0.5, 1.0) * uPower * (0.1 + rim * 1.6 + smoothstep(0.44, 0.5, max(g.x, g.y)) * 0.3), 1.0);
        }`,
    }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0, z);
    scene.add(m);
    return m;
  });

  // Server, its small lamps, and the cables to the machines
  scene.add(server().mesh());
  const glass = mesh(new THREE.BoxGeometry(0.84, 1.68, 0.012), new THREE.MeshPhysicalMaterial({ color: 0x0b1119, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.24, envMapIntensity: 1.4 }), 0, 0.93, 0.42);
  glass.castShadow = false;
  scene.add(glass);
  const LEDS = 7 * 8;
  const leds = instanced(new THREE.BoxGeometry(0.014, 0.014, 0.008), shine(), LEDS, false);
  for (let i = 0; i < LEDS; i++) {
    const [row, k] = [Math.floor(i / 8), i % 8];
    leds.setMatrixAt(i, at.makeTranslation(k < 6 ? -0.297 + k * 0.1 : 0.29 + (k - 6) * 0.04, 0.22 + row * 0.198 + (k < 6 ? 0.042 : 0), 0.373));
  }
  const wires = PLACES.map(([x, z]) => {
    const s = Math.sign(x);
    const y = 0.03;
    const way = Math.abs(z) < 0.5 ? [[s * 0.46, y, 0.1], [x - s * 0.8, y, 0.1]] : z < 0 ? [[s * 0.3, y, -0.42], [s * 0.3, y, -0.75], [x, y, -0.75], [x, y, z + 0.42]] : [[s * 0.24, y, 0.42], [s * 0.24, y, 0.88], [x, y, 0.88], [x, y, z - 0.42]];
    const w = cable(route(way, 0.24), { r: 0.02, rest: 0x16306e, seg: 80, tail: 0.13, head: 0.003 });
    scene.add(w.mesh);
    return w;
  });

  // The new version: small blocks that come together to a package above the server
  const BLOCKS = 27;
  const random = seeded(5);
  const block = Array.from({ length: BLOCKS }, (_, i) => ({
    home: new THREE.Vector3((i % 3) - 1, (Math.floor(i / 3) % 3) - 1, Math.floor(i / 9) - 1),
    from: new THREE.Vector3(random() - 0.5, random() * 0.7 - 0.1, random() - 0.5).multiplyScalar(2.6),
    spin: random() * 5,
    wait: random() * 0.45,
  }));
  const blocks = instanced(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x4f7dff, emissive: 0x2450ff, emissiveIntensity: 0.55, roughness: 0.35, metalness: 0.1 }), BLOCKS);
  const shell = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: new THREE.Color(1.6, 2.2, 5), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(shell);
  const HANG = new THREE.Vector3(0, 2.32, 0);
  const pivot = new THREE.Object3D();
  const piece = new THREE.Object3D();
  pivot.add(piece);

  // ---------------------------------------------------------------------------------------
  let [t, rest, now] = [-1, 0.6, 0];
  let weak = 3; // this one does not start with the new version
  const units = PLACES.map((_, i) => ({ i, chosen: i !== 1, at: 0, run: random(), speed: 1, hue: GLOW.old.clone(), wave: 9, was: 'old' }));
  function send() {
    const chosen = [2, 0, 4, 5, 3, 1].map((i) => units[i]).filter((q) => q.chosen);
    if (!chosen.length) return;
    if (!units[weak].chosen) weak = chosen[chosen.length - 1].i;
    chosen.forEach((q, n) => (q.at = BUILD + PACK + n * APART));
    t = 0;
  }
  /** What a machine is doing: [state, how far]. */
  function state(q) {
    if (t < 0 || !q.chosen) return ['old', 1];
    let s = t - q.at;
    if (s < 0) return ['old', 1];
    for (const [name, long] of q.i === weak ? [['load', LOAD], ['check', CHECK], ['start', START], ['crash', 1.5], ['back', 1.1]] : [['load', LOAD], ['check', CHECK], ['start', START]]) {
      if (s < long) return [name, s / long];
      s -= long;
    }
    return [q.i === weak ? 'kept' : 'new', clamp(s / 0.5)];
  }
  const DONE = BUILD + PACK + APART * 5 + LOAD + CHECK + START + 2.6;

  function step(dt, pointer, w, h) {
    now += dt;
    if (t < 0) {
      rest += dt;
      if (rest > 2.2) send();
    } else {
      t += dt;
      if (t > DONE + 4.2) {
        t = -1;
        rest = -0.6;
      }
    }
    for (const q of units) {
      const [s, k] = state(q);
      const [x, z] = PLACES[q.i];
      const works = s === 'old' || s === 'load' || s === 'check' || s === 'new' || s === 'kept';
      q.speed += ((works ? 1 : 0) - q.speed) * (1 - Math.exp(-dt * 7));
      q.run = (q.run + dt * 0.27 * q.speed) % 1;
      for (let n = 0; n < DISCS; n++) {
        const u = (n + q.run) / DISCS;
        const size = clamp(Math.min(u, 1 - u) * 22);
        discs.setMatrixAt(q.i * DISCS + n, at.makeScale(size, size, size).setPosition(x - 0.8 + u * 1.6, BELT, z + 0.1));
      }
      if (s !== q.was) {
        if (s === 'new' || s === 'crash' || s === 'kept') q.wave = 0;
        q.was = s;
      }
      q.wave += dt * 0.55;
      const blink = s === 'crash' ? 0.25 + 0.95 * (Math.sin(now * 19) > 0) : s === 'start' || s === 'back' ? 0.35 + 0.65 * (Math.sin(now * 9) > 0) : s === 'load' ? 0.6 + 0.4 * Math.sin(now * 6) : 1;
      q.hue.lerp(GLOW[s], 1 - Math.exp(-dt * 14));
      const dim = q.chosen || t < 0 ? 1 : 0.55;
      lamps.setColorAt(q.i, ink.copy(q.hue).multiplyScalar((s === 'old' ? 0.9 : 2.6) * blink * dim));
      screens.setColorAt(q.i, ink.copy(q.hue).multiplyScalar((s === 'start' ? 0.06 : s === 'old' ? 0.34 : 0.85) * dim));
      inside.setColorAt(q.i, ink.setRGB(1, 0.96, 0.88).multiplyScalar(1.5 * q.speed + 0.03));
      const ring = rings[q.i];
      ring.uHue.value.copy(q.chosen ? (s === 'old' ? HUE.blue : q.hue) : HUE.white);
      ring.uPart.value = s === 'load' ? k : s === 'back' ? 1 - k * 0 : 1.01;
      ring.uPower.value = !q.chosen ? 0.05 : s === 'old' ? 0.3 : s === 'crash' ? 0.5 + 0.5 * blink : 0.85;
      ring.uWave.value = q.wave;
      sheets[q.i].visible = s === 'check';
      sheets[q.i].position.y = lerp(0.05, 1.32, smooth(k));
      sheets[q.i].material.uniforms.uPower.value = smooth(k * 6) * smooth((1 - k) * 6);
      const wire = wires[q.i];
      wire.clear();
      wire.rest.set(q.chosen ? 0x16306e : 0x0a1222);
      if (s === 'load') for (let n = 0; n < 5; n++) {
        const u = k * 2.4 - n * 0.36;
        wire.put(u, HUE.blue, 1.2);
      }
    }
    for (const m of [lamps, screens, inside]) m.instanceColor.needsUpdate = true;
    discs.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < LEDS; i++) {
      const [row, k] = [Math.floor(i / 8), i % 8];
      const busy = t > 0 && t < DONE - 3;
      const on = k > 5 ? 1 : Math.sin(now * (busy ? 13 : 5) * (1 + ((i * 7) % 5) * 0.17) + i * 2.4) > (busy ? -0.1 : 0.55);
      leds.setColorAt(i, ink.copy(k === 7 || (k < 6 && row % 3 === 0) ? HUE.blue : HUE.green).multiplyScalar(on ? 2.2 : 0.07));
    }
    leds.instanceColor.needsUpdate = true;

    // Build, pack, send: the package gets smaller as it goes out.
    const out = clamp((t - BUILD - PACK) / (APART * 5 + LOAD));
    const size = t < 0 ? 0 : 0.2 * (1 - smooth(out)) * smooth(t / 0.25);
    const pack = smooth((t - BUILD) / PACK);
    pivot.position.copy(HANG).setY(HANG.y + Math.sin(now * 1.7) * 0.035);
    pivot.rotation.set(0.42, now * 0.9, 0);
    pivot.scale.setScalar(1);
    blocks.visible = shell.visible = size > 0.004;
    block.forEach((b, i) => {
      const k = smooth((t - b.wait) / (BUILD - 0.45));
      piece.position.copy(b.home).multiplyScalar(lerp(1.16, 1.0, pack) * Math.max(size, 0.001)).addScaledVector(b.from, 1 - k);
      piece.rotation.set((1 - k) * b.spin, (1 - k) * b.spin * 1.3, 0);
      piece.scale.setScalar(Math.max(0.001, size * lerp(0.35, 0.94, k)));
      pivot.updateMatrixWorld(true);
      blocks.setMatrixAt(i, piece.matrixWorld);
    });
    blocks.instanceMatrix.needsUpdate = true;
    shell.position.copy(pivot.position);
    shell.rotation.copy(pivot.rotation);
    shell.scale.setScalar(Math.max(0.001, size * 3.35));
    shell.material.opacity = pack;

    const far = Math.max(6.9 / (w / h), 4.75) / 0.425;
    set({ at: [0, 0.52, 0.12], turn: 0.1, tilt: 0.56, far, shift: [0, 0.015] }, w, h, dt, pointer);
  }

  const labels = [];
  function draw(c, w, h) {
    const slim = w < 480;
    // A label below each machine: its version, and what it is doing
    labels.length = 0;
    for (const q of units) {
      const [x, z] = PLACES[q.i];
      const [s] = state(q);
      const [px, py] = spot([x, 0, z + 0.66], camera, w, h);
      const word = q.chosen ? TEXT[s] : 'Not chosen';
      const version = s === 'new' || s === 'crash' ? '2.4' : s === 'start' ? '2.4' : '2.3';
      const [a, b] = slim ? [14, 11.5] : [16, 13];
      const v = width(c, version, a, 760);
      const wide = v + width(c, word, b, 560) + (slim ? 18 : 24);
      const high = slim ? 21 : 25;
      const left = clamp(px - wide / 2, 4, w - wide - 4);
      const top = clamp(py - high * 0.3, 4, h - high - 4);
      panel(c, left, top, wide, high, 6);
      if (s !== 'old' && q.chosen) {
        box(c, left + 0.5, top + 0.5, wide - 1, high - 1, 6);
        stroke(c, INK[s], s === 'crash' ? 1.8 : 1.1);
      }
      const y = top + high * 0.5;
      write(c, version, left + (slim ? 7 : 9), y + a * 0.36, { size: a, weight: 760, color: !q.chosen ? C.dim : s === 'new' ? C.green : s === 'crash' ? C.red : C.ink });
      write(c, word, left + v + (slim ? 11 : 15), y + b * 0.36, { size: b, weight: 560, color: q.chosen ? INK[s] : C.dim });
      labels.push([q, px, spot([x, 0.6, z], camera, w, h)[1]]);
    }
    // The pipeline
    const steps = ['Build', 'Package', 'Send'];
    const from = [0, BUILD, BUILD + PACK];
    const to = [BUILD, BUILD + PACK, BUILD + PACK + APART * 4 + LOAD];
    const size = slim ? 12.5 : 13.5;
    const g = slim ? 16 : 20;
    const row = 19;
    // On phones the steps stand one below the other, clear of the package above the server.
    const wide = slim ? Math.max(...steps.map((s) => width(c, s, size, 600))) + g + 14 : steps.reduce((sum, s) => sum + width(c, s, size, 600) + g + 18, 0) + 2;
    const [x0, y0, high] = [10, 10, slim ? row * 3 + 8 : 31];
    panel(c, x0, y0, wide, high);
    let x = x0 + (slim ? 10 : 12);
    let y = y0 + (slim ? 4 + row / 2 : high / 2);
    steps.forEach((s, i) => {
      const [done, on] = [t >= to[i], t >= from[i] && t < to[i]];
      if (done) line(c, [[x - 1, y], [x + 2.5, y + 3.6], [x + 8, y - 4]], C.green, 2);
      else {
        c.beginPath();
        c.arc(x + 3.5, y, 4, 0, TAU);
        stroke(c, on ? C.blue : 'rgb(174 186 198 / 0.5)', 1.6);
        if (on) dot(c, x + 3.5, y, 2.2 + Math.sin(now * 9) * 0.8, C.blue);
      }
      write(c, s, x + g - 6, y + size * 0.36, { size, weight: 600, color: done ? C.ink : on ? C.blue : C.soft });
      if (slim) y += row;
      else x += width(c, s, size, 600) + g + 18;
    });
  }

  return {
    scene,
    camera,
    ahead: 9.4,
    step,
    draw,
    press(i) {
      if (i) {
        t = -1;
        rest = -4;
      } else send();
    },
    /** Choose a machine, or leave it out. */
    tap(pointer) {
      if (t >= 0 && t < DONE - 2.6) return;
      const near = labels.map(([q, x, y]) => [q, Math.hypot(pointer.x - x, (pointer.y - y) * 0.9)]).sort((a, b) => a[1] - b[1])[0];
      if (!near || near[1] > 62) return;
      if (t >= 0) t = -1;
      near[0].chosen = !near[0].chosen;
      rest = -4;
    },
  };
}
