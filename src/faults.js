// "A machine that fails on purpose": only the software is real. The PLC, the encoder, the camera and the parts are
// played by the simulator, so they are drawn as light. The log analyser below follows every part.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Model, S, TAU, clamp, lerp, mesh, rod, smooth, surf, turned } from './kit.js';
import { airCylinder, bar, foot, panelScreen, photoEye, visionCamera } from './things.js';
import { HUE, cable } from './cable.js';
import { createView } from './studio.js';
import { C, box, dot, fill, line, panel, pin, spot, stroke, write } from './ink.js';

const EVERY = 1.35; // seconds between two parts
const SPEED = 0.8;
const TOP = 0.62; // of the belt
const EYE = -0.34; // here a part starts the trigger; the camera hangs over x = 0
const PUSH = 1.02; // here a bad part is pushed off
// Seconds after the trigger
const SEEN = 0.42;
const ANSWER = 0.92;
const LATE = 2.0;
const AGAIN = 0.24; // second trigger of a double one
const LOST = 0.62;
const PLC = [-1.72, 0.98, -1.05];
const PC = [1.78, 1.2, -1.0];
const BLUE = new THREE.Color(0x5b86ff);

/** Something that is only light: bright at its outlines, with fine lines running through it. */
function ghostly(color = BLUE, power = 1) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uHue: { value: new THREE.Color(color) }, uPower: { value: power }, uTime: { value: 0 } },
    vertexShader: `varying vec3 vN, vE; varying float vY;
      void main() {
        #ifdef USE_INSTANCING
          mat4 m = modelViewMatrix * instanceMatrix;
        #else
          mat4 m = modelViewMatrix;
        #endif
        vec4 e = m * vec4(position, 1.0);
        vN = mat3(m) * normal; vE = -e.xyz; vY = (modelMatrix * vec4(position, 1.0)).y;
        gl_Position = projectionMatrix * e;
      }`,
    fragmentShader: `varying vec3 vN, vE; varying float vY; uniform vec3 uHue; uniform float uPower, uTime;
      void main() {
        float f = 1.0 - abs(dot(normalize(vN), normalize(vE)));
        float up = 0.5 + 0.5 * normalize(vN).y;
        float rows = 0.86 + 0.14 * sin(vY * 95.0 - uTime * 3.0);
        float edge = smoothstep(0.12, 0.85, length(fwidth(normalize(vN)))); // the bevels of a machine shine
        gl_FragColor = vec4(uHue * (0.025 + 0.05 * up + 0.7 * f * f + 0.6 * pow(f, 6.0) + 0.55 * edge) * rows * uPower, 1.0);
      }`,
  });
}
/** The dark body of a ghost hides what lies behind it. */
const solid = new THREE.MeshBasicMaterial({ color: 0x070d18, fog: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
function ghost(model, material) {
  const g = new THREE.Group();
  const geometry = model.geometry ?? model;
  const [a, b] = [new THREE.Mesh(geometry, solid), new THREE.Mesh(geometry, material)];
  a.renderOrder = 1;
  b.renderOrder = 2;
  g.add(a, b);
  return g;
}

function machine() {
  const m = new Model();
  // Belt with rollers, rails and legs
  const y = TOP - 0.07;
  m.box(S.black, 5.5, 0.035, 0.6, 0, TOP - 0.0175, 0, 0.012);
  for (const z of [-0.36, 0.36]) bar(m, 0.1, 5.6, 0, y, z, 'x');
  for (const x of [-2.7, 2.7]) m.rod(S.steel, 0.055, 0.62, x, TOP - 0.06, 0, 'z', 20);
  for (const x of [-2.3, -0.75, 0.75, 2.3]) for (const z of [-0.36, 0.36]) {
    bar(m, 0.075, y - 0.15, x, (y - 0.15) / 2 + 0.09, z);
    foot(m, x, z);
  }
  // Camera on its post, part sensor, ejector
  bar(m, 0.09, 2.0, 0, 1.09, -0.62);
  foot(m, 0, -0.62);
  bar(m, 0.075, 0.52, 0, 2.02, -0.32, 'z');
  m.add(new Model().add(visionCamera({ cable: false })).scale(0.92), 0, 1.4, 0);
  m.add(photoEye(), EYE, TOP + 0.11, 0.46);
  m.add(new Model().add(airCylinder(0.5, 0.13)), PUSH, TOP + 0.1, -0.5);
  bar(m, 0.075, TOP - 0.06, PUSH, (TOP - 0.06) / 2 + 0.06, -0.78);
  // PLC on its rail, with input and output blocks
  const [px, py, pz] = PLC;
  m.box(S.steel, 1.16, 0.08, 0.03, px, py, pz - 0.14, 0.004);
  for (const x of [-0.5, 0.5]) {
    bar(m, 0.06, py - 0.1, px + x, (py - 0.1) / 2 + 0.05, pz - 0.18);
    foot(m, px + x, pz - 0.18, 0.05);
  }
  [[-0.41, 0.2], [-0.13, 0.32], [0.13, 0.17], [0.31, 0.17], [0.49, 0.17]].forEach(([x, w], i) => {
    m.box(S.white, w - 0.015, 0.58, 0.3, px + x, py, pz + 0.02, 0.012).box(S.grey, w - 0.05, 0.13, 0.33, px + x, py + (i === 1 ? 0.18 : -0.2), pz + 0.02, 0.008);
    if (i > 1) for (let k = 0; k < 8; k++) m.box(S.black, 0.05, 0.02, 0.012, px + x + 0.035, py + 0.18 - k * 0.042, pz + 0.176, 0.002);
  });
  return m;
}
/** Encoder: a wheel that runs on the belt and turns a slotted disc. */
function encoder() {
  const m = new Model();
  m.put(turned([[0.02, 0], [0.13, 0], [0.135, 0.006], [0.135, 0.05], [0.13, 0.056], [0.02, 0.056]], 40), S.rubber, 0, 0, 0, Math.PI / 2);
  for (let i = 0; i < 20; i++) m.box(S.hole, 0.012, 0.03, 0.004, 0, 0, 0, 0.001);
  const disc = new THREE.Shape().absarc(0, 0, 0.2, 0, TAU, false);
  for (let i = 0; i < 18; i++) {
    const [a, b] = [(i / 18) * TAU, ((i + 0.5) / 18) * TAU];
    const s = new THREE.Path();
    s.moveTo(Math.cos(a) * 0.13, Math.sin(a) * 0.13);
    s.lineTo(Math.cos(a) * 0.182, Math.sin(a) * 0.182);
    s.lineTo(Math.cos(b) * 0.182, Math.sin(b) * 0.182);
    s.lineTo(Math.cos(b) * 0.13, Math.sin(b) * 0.13);
    s.closePath();
    disc.holes.push(s);
  }
  m.put(new THREE.ExtrudeGeometry(disc, { depth: 0.01, bevelEnabled: false, curveSegments: 40 }), S.steel, 0, 0, 0.1);
  m.rod(S.steel, 0.022, 0.24, 0, 0, 0.06, 'z', 14);
  return m;
}
/** The part: a ring with a collar. */
const ring = () => turned([[0.09, 0.0], [0.2, 0.0], [0.21, 0.01], [0.21, 0.075], [0.2, 0.085], [0.135, 0.085], [0.135, 0.13], [0.09, 0.13], [0.09, 0]], 40);

const RESULT = {
  double: (n) => [`Part ${n}: triggered twice, one picture belongs to no part`, C.amber],
  lost: (n) => [`Part ${n}: lost after the trigger, no picture came`, C.red],
  slow: (n) => [`Part ${n}: the answer reached the PLC too late`, C.amber],
};

export function createFaults({ stage }) {
  const { scene, rim } = stage({ key: [2.6, 4.6, 4.6], reach: 2.6, middle: [0.6, 0.5, 0], near: 10.5, far: 17, env: 0.7, power: 3.0, tint: 0x090e15, back: [0.3, 2.7, -5.4, 19, 5.4] });
  rim.intensity = 1.2;
  const { camera, set } = createView({ fov: 24 });

  const light = ghostly();
  const wheel = new THREE.Group();
  wheel.position.set(-1.35, TOP + 0.135, 0.12);
  wheel.add(ghost(encoder(), light));
  scene.add(ghost(machine(), light), wheel);

  // The floor of the simulated world: a grid that fades out
  const grid = new THREE.Mesh(new THREE.PlaneGeometry(12, 8), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uHue: { value: BLUE } },
    vertexShader: 'varying vec2 vAt; void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 vAt; uniform vec3 uHue;
      void main() {
        vec2 g = vAt / 0.4, w = fwidth(g) * 1.1;
        vec2 l = smoothstep(w, vec2(0.0), abs(fract(g - 0.5) - 0.5));
        float far = smoothstep(4.2, 0.6, length(vAt * vec2(0.78, 1.25)));
        gl_FragColor = vec4(uHue * (max(l.x, l.y) * 0.24 + 0.012) * far * far, 1.0);
      }`,
  }));
  grid.rotation.x = -Math.PI / 2;
  grid.position.y = 0.006;
  scene.add(grid);

  // What is real: the computer with the software, and its screen
  const view = document.createElement('canvas');
  [view.width, view.height] = [384, 232];
  const g = view.getContext('2d');
  const { group: monitor, texture } = panelScreen(view, 1.14, 0.69);
  monitor.position.set(PC[0], PC[1] + 0.12, PC[2]);
  monitor.rotation.set(-0.06, -0.24, 0);
  const real = new Model();
  const [cx, cz] = [PC[0], PC[2] - 0.05];
  real.box(S.charcoal, 0.96, 0.24, 0.6, cx, 0.42, cz, 0.014);
  for (let i = 0; i < 17; i++) real.box(S.black, 0.016, 0.06, 0.56, cx - 0.42 + i * 0.0525, 0.565, cz, 0.003);
  for (const x of [-0.3, -0.18, -0.06]) real.box(S.steel, 0.09, 0.07, 0.012, cx + x, 0.41, cz + 0.302, 0.003).box(S.hole, 0.07, 0.05, 0.004, cx + x, 0.41, cz + 0.308, 0.001);
  real.box(S.hole, 0.16, 0.03, 0.006, cx + 0.1, 0.42, cz + 0.303, 0.002).put(turned([[0.026, 0], [0.026, 0.01], [0.02, 0.013], [0, 0.013]], 20), S.steel, cx + 0.38, 0.42, cz + 0.3, Math.PI / 2);
  real.glow(rod(0.009, 0.006, 10), 0x35ff9d, 2.4, cx + 0.3, 0.45, cz + 0.303, Math.PI / 2);
  real.box(S.alu, 1.3, 0.04, 0.86, cx, 0.28, cz, 0.008);
  for (const x of [-0.58, 0.58]) for (const z of [-0.36, 0.36]) {
    bar(real, 0.075, 0.2, cx + x, 0.16, cz + z);
    foot(real, cx + x, cz + z, 0.06);
  }
  real.rod(S.charcoal, 0.035, 0.62, cx, 0.86, cz - 0.2, 'y', 20).box(S.charcoal, 0.3, 0.02, 0.2, cx, 0.6, cz - 0.2, 0.006).rod(S.charcoal, 0.03, 0.16, cx, 1.3, cz - 0.15, 'z', 16);
  scene.add(monitor, real.mesh());

  // Cables: trigger, picture and answer
  const [px, py, pz] = PLC;
  const wires = {
    trigger: cable([[px + 0.12, py + 0.3, pz], [px + 0.13, py + 0.52, pz], [px + 0.5, 2.02, pz + 0.16], [-0.6, 2.2, -0.52], [-0.12, 2.18, -0.16], [-0.05, 2.03, -0.02]]),
    picture: cable([[0.05, 2.03, -0.02], [0.14, 2.2, -0.16], [0.62, 2.2, -0.5], [1.12, 1.98, -0.92], [PC[0] - 0.42, 1.8, PC[2] - 0.02], [PC[0] - 0.24, 1.66, PC[2] - 0.05]]),
    answer: cable([[cx - 0.48, 0.42, cz + 0.1], [cx - 0.72, 0.4, cz + 0.05], [0.7, 0.2, -1.12], [0, 0.17, -1.2], [-0.7, 0.2, -1.18], [px + 0.6, 0.34, pz + 0.04], [px + 0.2, 0.5, pz + 0.06], [px - 0.1, py - 0.29, pz + 0.04]]),
  };
  for (const w of Object.values(wires)) scene.add(w.mesh);

  // The flash of the camera
  const flash = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.4, 0.78, 40, 1, true).translate(0, 1.02, 0), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uPower: { value: 0 } },
    vertexShader: 'varying float vY; varying vec3 vN, vE; void main() { vY = uv.y; vec4 e = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vE = -e.xyz; gl_Position = projectionMatrix * e; }',
    fragmentShader: 'varying float vY; varying vec3 vN, vE; uniform float uPower; void main() { float f = abs(dot(normalize(vN), normalize(vE))); gl_FragColor = vec4(vec3(0.75, 0.85, 1.0) * f * f * (0.25 + vY) * uPower, 1.0); }',
  }));
  flash.renderOrder = 4;
  scene.add(flash);

  // Lamps of the PLC: one per output
  const lamps = [0, 1, 2].map((i) => {
    const l = new THREE.Mesh(rod(0.014, 0.01, 12).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0 }));
    l.position.set(px - 0.2 + i * 0.07, py + 0.02, pz + 0.18);
    l.renderOrder = 4;
    scene.add(l);
    return l.material;
  });
  const ram = new THREE.Group();
  ram.add(ghost(new Model().rod(S.chrome, 0.02, 0.5, 0, 0, -0.27, 'z', 14).box(S.alu, 0.24, 0.11, 0.03, 0, 0, 0, 0.006), light));
  scene.add(ram);

  const shape = ring();
  const pool = Array.from({ length: 9 }, () => {
    const material = ghostly(0x9db8ff, 1.5);
    const group = ghost(shape, material);
    group.visible = false;
    scene.add(group);
    return { group, material, part: null };
  });

  // ---------------------------------------------------------------------------------------
  let [now, next, id, wish, idle] = [0, 0.1, 1041, null, 0];
  let parts = [];
  let found = null;
  let shown = null; // the picture on the screen
  let hits = []; // where a message got lost
  const speedOf = (p) => (p.kind === 'slow' ? LATE : ANSWER);
  const xOf = (p) => EYE + (now - p.t) * SPEED;

  function paint(p, wrong) {
    if (shown === p && !wrong) return;
    shown = p;
    const [w, h] = [view.width, view.height];
    g.fillStyle = '#0e151e';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#1b2635';
    g.fillRect(0, 0, w, 30);
    g.fillStyle = '#8fa8ff';
    g.fillRect(14, 11, 66, 8);
    g.fillStyle = '#3b4b60';
    for (const x of [96, 142, 188]) g.fillRect(x, 11, 32, 8);
    g.fillStyle = '#2a3646';
    g.fillRect(16, 46, 214, 170);
    const tone = wrong ?? (p?.bad ? '#ff5b48' : '#35dd8c');
    if (p) {
      g.strokeStyle = '#c3cfdb';
      g.lineWidth = 30;
      g.beginPath();
      g.arc(123, 131, 48, 0, 7);
      g.stroke();
      if (p.bad) {
        g.fillStyle = '#2a3646';
        g.beginPath();
        g.arc(168, 104, 16, 0, 7);
        g.fill();
      }
      g.strokeStyle = tone;
      g.lineWidth = 4;
      g.beginPath();
      g.arc(123, 131, 67, 0, 7);
      g.stroke();
    }
    g.fillStyle = tone;
    g.fillRect(246, 46, 122, 44);
    g.fillStyle = '#0c1219';
    g.font = '800 30px "Archivo Variable", sans-serif';
    g.textAlign = 'center';
    g.fillText(p ? (wrong ? '?' : p.bad ? 'NG' : 'OK') : '', 307, 79);
    for (let i = 0; i < 6; i++) {
      g.fillStyle = i % 2 ? '#1b2635' : '#223042';
      g.fillRect(246, 100 + i * 19.6, 122, 17);
      g.fillStyle = '#6f8299';
      g.fillRect(254, 106 + i * 19.6, 42 + ((i * 29) % 34), 5);
    }
    texture.needsUpdate = true;
  }
  paint(null);

  function step(dt, pointer, w, h) {
    now += dt;
    idle += dt;
    if (now >= next) {
      const kind = wish ?? (idle > 5 ? ['lost', 'double', 'slow'][id % 3] : 'fine');
      if (kind !== 'fine' && !wish) idle = 0;
      wish = null;
      parts.push({ id: id++, t: now + 1.9, kind, bad: kind !== 'lost' && id % 6 === 0, off: 0 });
      next += EVERY;
    }
    for (const w of Object.values(wires)) w.clear();
    let [glare, push, seen] = [0, 0, shown];
    const lit = [0, 0, 0];
    const bump = (s, at, k = 14) => Math.exp(-Math.max(0, s - at) * k) * (s >= at);
    for (const p of parts) {
      const s = now - p.t;
      if (s < 0) continue;
      const odd = p.kind === 'fine' ? null : p.kind === 'lost' ? HUE.red : HUE.amber;
      wires.trigger.put(s / 0.36, HUE.blue);
      lit[0] = Math.max(lit[0], bump(s, 0, 9));
      if (p.kind === 'double') {
        wires.trigger.put((s - AGAIN) / 0.36, HUE.amber);
        lit[0] = Math.max(lit[0], bump(s, AGAIN, 9));
        glare = Math.max(glare, bump(s, SEEN + AGAIN));
        wires.picture.put((s - SEEN - AGAIN - 0.03) / 0.3, HUE.amber);
      }
      glare = Math.max(glare, bump(s, SEEN));
      const way = (s - SEEN - 0.03) / 0.3;
      if (p.kind !== 'lost') wires.picture.put(way, HUE.white);
      else if (way > 0 && way < 1.6) {
        // The picture stops half-way and falls apart.
        wires.picture.put(Math.min(way, 0.7) + 0.02 * clamp(way - 0.7), HUE.red, 1.5 * clamp((1.6 - way) / 0.8));
        if (way > 0.68 && !p.hit) p.hit = hits.push({ at: wires.picture.curve.getPointAt(0.71), t: now });
      }
      if (p.kind !== 'lost') {
        const [from, to] = [ANSWER - 0.2, speedOf(p)];
        const k = (s - from) / (to - from);
        wires.answer.put(k, p.kind === 'slow' ? HUE.amber : p.bad ? HUE.red : HUE.green, p.kind === 'slow' ? 0.9 : 1);
        lit[p.bad ? 2 : 1] = Math.max(lit[p.bad ? 2 : 1], bump(s, to, 4));
        if (s > ANSWER - 0.16) seen = p;
      }
      if (!p.told && s > (p.kind === 'slow' ? PUSH / SPEED + 0.46 : p.kind === 'lost' ? 1.05 : 1.15)) {
        p.told = true;
        if (p.kind !== 'fine') found = { at: now, line: RESULT[p.kind](p.id) };
      }
      p.odd = odd;
      // A bad part leaves the belt, if the answer came in time.
      const there = (PUSH - EYE) / SPEED;
      if (p.bad && p.kind !== 'slow') {
        const k = s - there;
        push = Math.max(push, smooth(k / 0.13) * smooth((0.42 - k) / 0.26));
        if (k > 0) p.off = Math.max(p.off, k);
      }
    }
    paint(seen);
    ram.position.set(PUSH, TOP + 0.1, lerp(-0.3, 0.2, push));
    flash.material.uniforms.uPower.value = glare * 1.5;
    lamps[0].color.copy(HUE.blue).multiplyScalar(0.08 + lit[0] * 5);
    lamps[1].color.copy(HUE.green).multiplyScalar(0.06 + lit[1] * 5);
    lamps[2].color.copy(HUE.red).multiplyScalar(0.06 + lit[2] * 5);
    light.uniforms.uTime.value = now;
    wheel.rotation.z = (-now * SPEED) / 0.135;
    parts = parts.filter((p) => now - p.t < 9);
    hits = hits.filter((q) => now - q.t < 1.4);

    const live = parts.filter((p) => xOf(p) < 3 && xOf(p) > -2.9 && p.off < 0.9).slice(-pool.length);
    pool.forEach((q, i) => {
      const p = live[i];
      q.group.visible = !!p;
      if (!p) return;
      const s = now - p.t;
      const f = p.off;
      const x = xOf(p);
      q.group.position.set(f ? PUSH + f * 0.12 : x, TOP - Math.max(0, f - 0.2) ** 2 * 3.4, f ? lerp(0, 0.52, smooth(f / 0.24)) + Math.max(0, f - 0.2) * 1.1 : 0);
      q.group.rotation.x = Math.max(0, f - 0.12) * 3.2;
      const told = p.kind === 'lost' ? s > SEEN + 0.4 : s > speedOf(p);
      const hue = !told ? HUE.blue : p.odd ?? (p.bad ? HUE.red : HUE.green);
      const ends = clamp((2.6 - Math.abs(x)) / 0.35) * clamp((0.9 - f) / 0.35);
      q.group.children[0].visible = ends > 0.99; // a part that fades away has no dark body any more
      q.material.uniforms.uHue.value.lerp(hue, 1 - Math.exp(-dt * 12));
      q.material.uniforms.uPower.value = (told ? 1.9 : 1.35) * ends * (told && p.odd ? 1.25 + 0.4 * Math.sin(now * 12) : 1);
      q.material.uniforms.uTime.value = now;
    });

    // The machine fills the part of the picture above the log.
    const foot = panelHeight(h) + 8;
    const far = Math.max(2.42 / (1 - foot / h), 5.3 / (w / h)) / 0.425;
    set({ at: [0, 1.2, -0.3], turn: -0.2, tilt: 0.3, far, shift: [0, -(foot / h) * 0.5 + 0.012] }, w, h, dt, pointer);
  }
  const panelHeight = (h) => clamp(h * 0.4, 106, 152);

  function draw(c, w, h) {
    const slim = w < 480;
    const high = panelHeight(h);
    // Names of the stations
    const size = slim ? 12.5 : 13.5;
    const name = (at, off, text, color) => pin(c, w, spot(at, camera, w, h), off, text, { size, color });
    name([px, py + 0.34, pz], [slim ? -6 : -24, -20], 'PLC');
    if (!slim || !hits.length) name([-0.1, 1.74, 0.05], [slim ? -20 : -34, 6], 'Camera');
    name([PC[0] + 0.42, PC[1] + 0.5, PC[2]], [slim ? 2 : 10, -16], 'Software');
    for (const q of hits) {
      const s = now - q.t;
      const [x, y] = spot(q.at, camera, w, h);
      c.globalAlpha = clamp((1.4 - s) / 0.5);
      for (const [a, k] of [[0, 1], [0.12, 0.6]]) {
        c.beginPath();
        c.arc(x, y, 3 + 26 * k * (1 - Math.exp(-Math.max(0, s - a) * 5)), 0, 7);
        stroke(c, C.red, 1.6 * clamp(1 - s));
      }
      c.globalAlpha = 1;
      pin(c, w, [x, y], [slim ? -20 : -30, 22], 'Picture lost', { size, color: C.red, alpha: clamp((1.4 - s) / 0.4) });
    }

    // The log: time runs to the left, one row for each stage
    const [x0, y0, pw] = [8, h - high - 8, w - 16];
    panel(c, x0, y0, pw, high);
    const text = 27;
    const left = x0 + (slim ? 60 : 74);
    const row = (high - text - 16) / 3;
    const y = [0, 1, 2].map((i) => y0 + 14 + row * (i + 0.55));
    const pace = slim ? 66 : 88;
    const edge = x0 + pw - 14;
    const at = (t) => edge - (now - t) * pace;
    ['Trigger', 'Picture', 'Answer'].forEach((s, i) => write(c, s, x0 + 11, y[i] + 4.5, { size: slim ? 12.5 : 13.5, weight: 540 }));
    c.save();
    box(c, left, y0 + 1, x0 + pw - left - 1, high - text - 2);
    c.clip();
    for (const v of y) line(c, [[left, v], [x0 + pw, v]], 'rgb(143 168 255 / 0.2)', 1);
    const mark = (x, i, color, big = 1) => {
      c.globalAlpha = 0.28;
      dot(c, x, y[i], 9 * big, color);
      c.globalAlpha = 1;
      dot(c, x, y[i], 4.6 * big, color);
    };
    const thumb = (x, color, p, empty) => {
      const s = Math.min(row * 0.46, 13);
      box(c, x - s * 1.25, y[1] - s, s * 2.5, s * 2, 4);
      if (empty) c.setLineDash([4, 3]);
      fill(c, empty ? '#2a1518' : '#1c2939');
      stroke(c, color, 1.5);
      c.setLineDash([]);
      if (empty) return write(c, '?', x, y[1] + s * 0.42, { size: s * 1.35, weight: 760, color, align: 'center' });
      c.beginPath();
      c.arc(x, y[1], s * 0.52, 0, 7);
      stroke(c, '#c8d3de', s * 0.3);
      if (p.bad) dot(c, x + s * 0.4, y[1] - s * 0.34, s * 0.24, C.red);
    };
    const link = (a, b, color, wide = 1.4) => {
      c.beginPath();
      c.moveTo(...a);
      c.bezierCurveTo(lerp(a[0], b[0], 0.15), lerp(a[1], b[1], 0.55), lerp(a[0], b[0], 0.85), lerp(a[1], b[1], 0.45), ...b);
      stroke(c, color, wide);
    };
    for (const p of parts) {
      const s = now - p.t;
      if (s < 0) continue;
      const x = at(p.t);
      if (x < left - 190) continue;
      const wrong = p.kind === 'fine' ? null : p.kind === 'lost' ? C.red : C.amber;
      const soft = wrong ?? 'rgb(143 168 255 / 0.6)';
      const [sx, ax] = [at(p.t + SEEN), at(p.t + speedOf(p))];
      const lost = p.kind === 'lost';
      if (s > SEEN) link([x, y[0]], [sx, y[1] - 8], lost ? C.red : 'rgb(143 168 255 / 0.6)');
      if (!lost && s > speedOf(p)) link([sx, y[1] + 8], [ax, y[2]], p.kind === 'slow' ? C.amber : 'rgb(143 168 255 / 0.6)');
      else if (p.kind === 'slow' && s > ANSWER) {
        c.setLineDash([3, 4]);
        link([sx, y[1] + 8], [edge, y[2]], C.amber);
        c.setLineDash([]);
      }
      if (p.kind === 'double' && s > AGAIN) {
        mark(at(p.t + AGAIN), 0, C.amber);
        if (s > SEEN + 0.62) {
          link([at(p.t + AGAIN), y[0]], [at(p.t + SEEN + 0.58), y[1] - 8], C.amber);
          thumb(at(p.t + SEEN + 0.58), C.amber, p);
        }
      }
      mark(x, 0, C.blue);
      if (s > (lost ? LOST : SEEN)) thumb(sx, lost ? C.red : '#5f7690', p, lost);
      if (s > speedOf(p) && !lost) mark(ax, 2, p.kind === 'slow' ? C.amber : p.bad ? C.red : C.green);
      write(c, p.id, x - 9, y[0] + 4, { size: slim ? 11.5 : 12, weight: wrong ? 720 : 520, color: wrong ? soft : C.dim, align: 'right' });
    }
    const g2 = c.createLinearGradient(left, 0, left + 40, 0);
    g2.addColorStop(0, 'rgb(9 15 22 / 1)');
    g2.addColorStop(1, 'rgb(9 15 22 / 0)');
    c.fillStyle = g2;
    c.fillRect(left, y0 + 1, 40, high - text - 2);
    c.restore();
    // What the analyser found
    const fresh = found && now - found.at < 5.5;
    const [words, color] = fresh ? found.line : [slim ? 'Every part followed from trigger to answer' : 'Log analyser: every part followed from trigger to answer', C.green];
    line(c, [[x0 + 1, y0 + high - text], [x0 + pw - 1, y0 + high - text]], 'rgb(190 208 230 / 0.14)', 1);
    if (fresh) {
      c.globalAlpha = 0.16 * clamp(1.2 - (now - found.at) * 0.6, 0.45);
      box(c, x0 + 1, y0 + high - text, pw - 2, text - 1, 7);
      fill(c, color);
      c.globalAlpha = 1;
    }
    dot(c, x0 + 15, y0 + high - text / 2, 4, color);
    write(c, words, x0 + 27, y0 + high - text / 2 + 4.8, { size: 13.5, weight: 580, color: fresh ? C.ink : C.soft, most: pw - 38 });
  }

  return {
    scene,
    camera,
    warm: 7,
    ahead: 2.6,
    step,
    draw,
    /** The buttons: double trigger, lost picture, slow link. */
    press(i) {
      wish = ['double', 'lost', 'slow'][i];
      idle = -5;
    },
  };
}
