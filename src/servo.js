// "Robot arm that follows your hand": the laptop finds 21 points on the hand in the webcam picture, an Arduino moves
// the servos. Here the pointer is the hand. Left alone, the arm carries the cube from one place to the other.
import * as THREE from 'three';
import { Model, S, TAU, canvasTexture, clamp, damp, lerp, lever, mats, mesh, plate, rod, roundShape, seeded, smooth, surf, surfaced, tone, turned } from './kit.js';
import { aim, armTo } from './arm.js';
import { createView } from './studio.js';
import { C, note, pin, spot } from './ink.js';

// Lengths are measured in links of the arm: about 12 cm. It moves in the plane z = 0. As in arm.js, y grows downwards
// in `tip`, `hand` and `cube`, with 0 on the table.
const ROOT = 0.36; // height of the shoulder
const SIDE = 0.22; // of the cube
const ARM = { root: [0, -ROOT], L: 1, drop: SIDE * 1.7 };
const PLACES = [1.02, 1.68];
const CARRY = -ROOT - 0.46;
const LOW = -SIDE * 0.45; // lowest point of the gripper
const ROUND = 4.7; // seconds from one place to the other

// The 21 points of the hand, open and closed, as MediaPipe numbers them.
const OPEN = [[0, 0], [-0.3, -0.14], [-0.52, -0.36], [-0.66, -0.56], [-0.79, -0.74], [-0.24, -0.72], [-0.3, -1.04], [-0.33, -1.26], [-0.35, -1.45], [-0.02, -0.77], [-0.02, -1.14], [-0.02, -1.38], [-0.02, -1.6], [0.19, -0.72], [0.25, -1.06], [0.28, -1.28], [0.3, -1.47], [0.37, -0.6], [0.49, -0.86], [0.56, -1.03], [0.62, -1.19]];
const SHUT = [[0, 0], [-0.26, -0.16], [-0.4, -0.38], [-0.38, -0.6], [-0.27, -0.8], [-0.24, -0.72], [-0.36, -0.98], [-0.33, -0.96], [-0.24, -0.84], [-0.02, -0.77], [-0.08, -1.0], [-0.09, -0.78], [-0.05, -0.62], [0.17, -0.72], [0.17, -0.94], [0.12, -0.74], [0.12, -0.58], [0.34, -0.6], [0.36, -0.8], [0.3, -0.64], [0.27, -0.5]];
const BONES = [[0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [5, 9, 10, 11, 12], [9, 13, 14, 15, 16], [13, 17, 18, 19, 20], [0, 17]];

const ORANGE = surf(0xf0661c, 0, 0.44, 0.2, 0.4);
const BLUE = surf(0x1f56d8, 0, 0.3, 0.15);
const flat = -Math.PI / 2;

/** Servo motor. Its shaft lies along z at the origin; the body reaches back along -x. */
function motor(long = 0.32, high = 0.165, deep = 0.2) {
  const m = new Model();
  const x = high / 2 - long / 2;
  m.box(BLUE, long, high, deep, x, 0, 0, 0.012).box(tone(BLUE, 0x1a49b8), long * 1.005, high * 1.02, 0.012, x, 0, -deep * 0.24, 0.004).box(tone(BLUE, 0x1a49b8), long * 1.005, high * 1.02, 0.012, x, 0, deep * 0.27, 0.004);
  for (const e of [-1, 1]) {
    m.box(BLUE, 0.055, high * 0.96, 0.024, x + e * (long / 2 + 0.024), 0, deep * 0.2, 0.005);
    for (const s of [-1, 1]) m.screw(x + e * (long / 2 + 0.026), s * high * 0.28, deep * 0.2 + 0.012, 'z', 0.011, S.steel);
  }
  m.put(turned([[0.068, 0], [0.068, 0.022], [0.06, 0.028], [0.022, 0.028], [0.022, 0.05], [0, 0.05]], 28), BLUE, 0, 0, deep / 2, Math.PI / 2);
  m.box(tone(S.white, 0xe6e9ec), long * 0.5, high * 0.62, 0.002, x - 0.03, 0, deep / 2 + 0.001, 0.0008).box(S.hole, long * 0.34, high * 0.11, 0.003, x - 0.04, high * 0.13, deep / 2 + 0.001, 0.0008);
  return m;
}
/** Printed link: two plates with holes, held apart by spacers. */
function link(r1, r2, apart, thick = 0.032) {
  const m = new Model();
  const s = lever(1, r1, r2);
  s.holes.push(new THREE.Path().absarc(0, 0, 0.03, 0, TAU, true), new THREE.Path().absarc(1, 0, 0.026, 0, TAU, true));
  for (const [a, b] of [[0.2, 0.36], [0.45, 0.6], [0.69, 0.8]]) {
    const r = lerp(r1, r2, (a + b) / 2) * 0.5;
    const p = new THREE.Path();
    p.absarc(a + r * 0.6, 0, r, Math.PI / 2, -Math.PI / 2, false);
    p.absarc(b - r * 0.6, 0, r, -Math.PI / 2, Math.PI / 2, false);
    s.holes.push(new THREE.Path(p.getPoints(10).reverse()));
  }
  for (const z of [-1, 1]) {
    m.put(plate(s, thick, 0.006, 12), ORANGE, 0, 0, z * apart);
    for (const x of [0, 1]) m.put(turned([[0.05, 0], [0.05, 0.008], [0.044, 0.012], [0.018, 0.012], [0.018, 0.02], [0, 0.02]], 26), x ? S.steel : S.white, x, 0, z * (apart + thick / 2), z > 0 ? Math.PI / 2 : -Math.PI / 2);
  }
  for (const x of [0.405, 0.645]) {
    m.rod(S.brass, 0.017, apart * 2 - thick, x, 0, 0, 'z', 6);
    for (const z of [-1, 1]) m.screw(x, 0, z * (apart + thick / 2), z > 0 ? 'z' : '-z', 0.016, S.steel);
  }
  return m;
}

function base() {
  const m = new Model();
  m.put(turned([[0, 0.012], [0.37, 0.012], [0.38, 0.02], [0.38, 0.075], [0.366, 0.088], [0.3, 0.088]], 60), S.charcoal);
  m.put(turned([[0.3, 0.088], [0.3, 0.104], [0.295, 0.108], [0, 0.108]], 60), S.steel);
  m.put(turned([[0.285, 0.108], [0.29, 0.112], [0.29, 0.138], [0.284, 0.144], [0, 0.144]], 60), ORANGE);
  for (let i = 0; i < 4; i++) {
    const a = TAU / 8 + (i * TAU) / 4;
    m.screw(Math.cos(a) * 0.335, 0.088, Math.sin(a) * 0.335, 'y', 0.02, S.steel).screw(Math.cos(a) * 0.23, 0.144, Math.sin(a) * 0.23, 'y', 0.015, S.steel);
  }
  // Cradle of the shoulder servo
  m.box(ORANGE, 0.42, 0.03, 0.19, -0.075, 0.158, 0, 0.006).box(ORANGE, 0.03, 0.2, 0.17, -0.262, 0.255, -0.02, 0.006).box(ORANGE, 0.36, 0.115, 0.028, -0.09, 0.225, -0.082, 0.005);
  for (const x of [-0.2, 0.0]) m.box(ORANGE, 0.028, 0.105, 0.17, x, 0.222, 0, 0.005);
  m.add(motor(), 0, ROOT, 0);
  return m;
}
/** The gripper without its fingers. The wrist is at the origin. */
function wrist() {
  const m = new Model();
  m.add(motor(0.25, 0.15, 0.2), 0, 0, 0, 0, 0, Math.PI / 2);
  const y = -0.19;
  m.box(S.alu, 0.4, 0.014, 0.19, 0, y, 0, 0.004);
  for (const x of [-0.1, 0.1]) for (const z of [-0.06, 0.06]) m.screw(x, y + 0.007, z, 'y', 0.012, S.steel);
  for (const z of [-0.055]) m.rod(S.chrome, 0.011, 0.6, 0, y - 0.03, z, 'x', 14);
  for (const x of [-0.17, 0.17]) m.box(S.alu, 0.016, 0.05, 0.05, x * 1.72, y - 0.022, -0.055, 0.004);
  m.box(S.alu, 0.012, 0.03, 0.05, -0.29, y - 0.004, -0.055, 0.002).box(S.alu, 0.6, 0.008, 0.05, 0, y - 0.004, -0.055, 0.002);
  return m;
}
/** One finger, for the side `d`. x = 0 is its inner face. */
function finger(d) {
  const m = new Model();
  const grey = surf(0xd6dbdf, 0, 0.44, 0.2, 0.35);
  const g = SIDE * 0.21;
  const [top, end] = [-0.205, -ARM.drop - 0.3 * SIDE];
  m.box(grey, g * 1.7, 0.056, 0.17, d * g * 0.85, top - 0.02, -0.005, 0.006);
  const shape = new THREE.Shape([[0, 0], [g * 1.5, 0], [g, 0.09], [g * 0.8, top - end], [0, top - end]].map(([x, y]) => new THREE.Vector2(d * x, top - y)));
  m.put(plate(shape, 0.1, 0.004, 1), grey);
  m.box(S.rubber, 0.011, SIDE * 0.5, 0.086, -d * 0.0035, -ARM.drop - 0.012, 0, 0.003);
  for (const k of [-1, 0, 1]) m.box(S.black, 0.014, 0.008, 0.082, -d * 0.0035, -ARM.drop - 0.012 + k * 0.03, 0, 0.002);
  // Toothed rack: the two of them turn round one wheel.
  const long = 0.27;
  const y = top - 0.016 + d * 0.037;
  const from = d * 0.02;
  m.box(S.steel, long, 0.016, 0.02, from - (d * long) / 2, y + d * 0.006, 0.086, 0.002);
  for (let i = 0; i < 17; i++) m.box(S.steel, 0.007, 0.01, 0.018, from - d * (0.006 + i * 0.0158), y - d * 0.005, 0.086, 0.001);
  m.box(grey, 0.03, 0.05, 0.03, d * 0.018, y, 0.082, 0.003);
  return m;
}
function wheel() {
  const N = 14;
  const s = new THREE.Shape();
  for (let i = 0; i < N; i++) for (const [f, r] of [[0, 0.026], [0.25, 0.026], [0.38, 0.034], [0.62, 0.034], [0.75, 0.026]]) s[i || f ? 'lineTo' : 'moveTo'](Math.cos(((i + f) / N) * TAU) * r, Math.sin(((i + f) / N) * TAU) * r);
  s.closePath();
  return new Model().put(plate(s, 0.02, 0.002, 1), S.brass).screw(0, 0, 0.01, 'z', 0.011, S.steel).rod(S.steel, 0.008, 0.06, 0, 0, -0.03, 'z', 10);
}

/** The board: 68 x 53 mm, with its plugs, its chip and two rows of sockets. */
function arduino() {
  const m = new Model();
  const pcb = surf(0x0b6b7c, 0, 0.36, 0.1);
  const [w, d] = [0.57, 0.44];
  const y = 0.05;
  m.put(plate(roundShape(w, d, 0.02), 0.014, 0.002, 4), pcb, 0, y, 0, flat);
  for (const [x, z] of [[-0.17, -0.19], [-0.16, 0.19], [0.25, -0.06], [0.25, 0.14]]) m.rod(S.white, 0.018, y - 0.008, x, (y - 0.008) / 2, z, 'y', 10).screw(x, y + 0.007, z, 'y', 0.012, S.steel);
  const t = y + 0.007;
  m.box(S.steel, 0.135, 0.09, 0.1, -0.265, t + 0.045, -0.1, 0.004).box(S.hole, 0.004, 0.062, 0.072, -0.333, t + 0.045, -0.1, 0.001);
  m.box(S.black, 0.115, 0.09, 0.075, -0.25, t + 0.045, 0.14, 0.008).put(turned([[0.018, 0], [0.028, 0], [0.028, 0.004], [0.018, 0.004]], 18), S.hole, -0.306, t + 0.05, 0.14, 0, 0, Math.PI / 2);
  // Sockets
  for (const [x0, n, z] of [[-0.075, 10, -0.197], [0.115, 8, -0.197], [-0.03, 8, 0.197], [0.15, 6, 0.197]]) {
    const long = n * 0.0212;
    m.box(S.black, long, 0.07, 0.021, x0 + long / 2, t + 0.035, z, 0.002);
    for (let i = 0; i < n; i++) m.box(S.hole, 0.009, 0.002, 0.009, x0 + 0.0106 + i * 0.0212, t + 0.0702, z, 0.0005);
  }
  // Chip in its socket
  m.box(S.black, 0.3, 0.026, 0.064, 0.09, t + 0.022, 0.09, 0.004).box(S.charcoal, 0.3, 0.012, 0.08, 0.09, t + 0.006, 0.09, 0.002);
  for (let i = 0; i < 14; i++) for (const s of [-1, 1]) m.box(S.chrome, 0.008, 0.016, 0.004, -0.04 + i * 0.02, t + 0.012, 0.09 + s * 0.036, 0.0008);
  for (const z of [0.03, 0.075]) m.put(turned([[0.026, 0], [0.026, 0.044], [0.022, 0.048], [0, 0.048]], 18), S.steel, -0.15, t, z);
  m.box(S.chrome, 0.045, 0.02, 0.018, -0.1, t + 0.01, -0.07, 0.007).box(S.black, 0.05, 0.012, 0.05, -0.03, t + 0.006, -0.08, 0.002);
  m.put(turned([[0.016, 0], [0.016, 0.012], [0, 0.013]], 14), S.red, 0.262, t, -0.155).box(S.steel, 0.035, 0.014, 0.035, 0.262, t + 0.004, -0.155, 0.003);
  for (const [x, z] of [[0.06, -0.12], [0.1, -0.12], [0.14, -0.1], [0.04, -0.05], [0.0, -0.13], [0.2, 0.0], [0.17, -0.05]]) m.box(tone(S.white, 0xc9ad82), 0.018, 0.008, 0.01, x, t + 0.004, z, 0.001);
  m.glow(new THREE.BoxGeometry(0.014, 0.006, 0.009), 0x3dff9a, 3.4, 0.205, t + 0.004, -0.11);
  return m;
}

const [LW, LD, LH] = [1.92, 1.22, 1.24]; // laptop
const SCREEN = [1.8, 1.125];
const TILT = 0.2;
/** Laptop: the hinge lies along x at the origin. */
function laptop() {
  const m = new Model();
  const shell = surf(0x8d949b, 0.85, 0.42, 0.3);
  const y = 0.035;
  m.put(plate(roundShape(LW, LD, 0.06), 0.05, 0.01, 6), shell, 0, y, LD / 2, flat);
  m.box(tone(S.black, 0x101317), LW * 0.88, 0.004, LD * 0.44, 0, y + 0.025, LD * 0.33, 0.002);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) m.box(S.charcoal, 0.1, 0.012, 0.086, (i - 6.5) * 0.117, y + 0.031, LD * 0.33 + (r - 2) * 0.103, 0.004);
  m.put(plate(roundShape(0.6, 0.34, 0.02), 0.004, 0.001, 4), tone(shell, 0x7d848b), 0, y + 0.026, LD * 0.77, flat);
  m.rod(S.charcoal, 0.026, LW * 0.8, 0, y + 0.035, 0.004, 'x', 16);
  const lid = new Model();
  lid.put(plate(roundShape(LW, LH, 0.06), 0.034, 0.008, 6), shell, 0, LH / 2, -0.02);
  lid.put(plate(roundShape(LW - 0.03, LH - 0.03, 0.05), 0.006, 0.001, 6), tone(S.black, 0x0a0c0f), 0, LH / 2, 0);
  lid.pane(rod(0.009, 0.004, 14), 0, LH - 0.034, 0.004, Math.PI / 2).glow(rod(0.004, 0.003, 8), 0x3dff7a, 3, 0.035, LH - 0.034, 0.004, Math.PI / 2);
  return m.add(lid, 0, y + 0.035, 0, -TILT);
}

/** A cable between two places that move. */
function cord(r, color, n = 18, sides = 6) {
  const g = new THREE.BufferGeometry();
  const [pos, nor] = [new Float32Array((n + 1) * sides * 3), new Float32Array((n + 1) * sides * 3)];
  const index = [];
  for (let i = 0; i < n; i++) for (let k = 0; k < sides; k++) {
    const [a, b] = [i * sides + k, i * sides + ((k + 1) % sides)];
    index.push(a, b, a + sides, b, b + sides, a + sides);
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setIndex(index);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness: 0.6, side: THREE.DoubleSide }));
  m.castShadow = true;
  m.frustumCulled = false;
  const [p, q] = [[0, 0, 0], [0, 0, 0]];
  return {
    mesh: m,
    /** Bend it from `a` to `d`, leaving towards `b` and arriving from `c`. */
    set(a, b, c, d) {
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        const u = 1 - t;
        for (let j = 0; j < 3; j++) {
          p[j] = u * u * u * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t * t * t * d[j];
          q[j] = u * u * (b[j] - a[j]) + 2 * u * t * (c[j] - b[j]) + t * t * (d[j] - c[j]);
        }
        const l = Math.hypot(q[0], q[1]) || 1;
        for (let k = 0; k < sides; k++) {
          const f = (k / sides) * TAU;
          const [x, y, z] = [(-q[1] / l) * Math.cos(f), (q[0] / l) * Math.cos(f), Math.sin(f)];
          const o = (i * sides + k) * 3;
          nor[o] = x;
          nor[o + 1] = y;
          nor[o + 2] = z;
          pos[o] = p[0] + x * r;
          pos[o + 1] = p[1] + y * r;
          pos[o + 2] = p[2] + z * r;
        }
      }
      g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
    },
  };
}

// The picture of the webcam --------------------------------------------------------------------
const [PW, PH] = [480, 300]; // no more than it needs: the picture goes to the graphics card again and again
/** A room out of focus: drawn tiny, then enlarged. */
function room() {
  const c = document.createElement('canvas');
  [c.width, c.height] = [40, 25];
  const g = c.getContext('2d');
  const put = (color, x, y, w, h) => {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
  };
  const wall = g.createLinearGradient(0, 0, 40, 10);
  wall.addColorStop(0, '#4b5a6c');
  wall.addColorStop(1, '#242d39');
  g.fillStyle = wall;
  g.fillRect(0, 0, 40, 25);
  put('#8ea4ba', 2, 0, 9, 11);
  put('#6f8398', 6, 0, 1, 11);
  put('#3b2f28', 26, 3, 12, 1);
  put('#3b2f28', 26, 10, 12, 1);
  ['#6d3b34', '#3d5a74', '#8a7443', '#34504a', '#5b4a6b', '#7b4a35', '#39546e'].forEach((color, i) => put(color, 26.5 + i * 1.6, 5.4 - (i % 3) * 0.7, 1.3, 4.8 + (i % 3) * 0.7));
  put('#2b4636', 14, 13, 5, 6);
  put('#1c232d', 0, 19, 40, 6);
  const out = document.createElement('canvas');
  [out.width, out.height] = [PW, PH];
  const o = out.getContext('2d', { willReadFrequently: true });
  o.imageSmoothingQuality = 'high';
  o.drawImage(c, 0, 0, PW, PH);
  const dark = o.createRadialGradient(PW * 0.5, PH * 0.45, PH * 0.2, PW * 0.5, PH * 0.5, PH * 1.05);
  dark.addColorStop(0, 'rgb(10 15 22 / 0.28)');
  dark.addColorStop(1, 'rgb(8 12 18 / 0.72)');
  o.fillStyle = dark;
  o.fillRect(0, 0, PW, PH);
  return out;
}
/** A limb between two joints: round at both ends. */
function limb(g, [ax, ay], [bx, by], ra, rb) {
  const l = Math.hypot(bx - ax, by - ay);
  const d = Math.atan2(by - ay, bx - ax);
  const t = Math.acos(clamp((ra - rb) / Math.max(l, 0.01), -1, 1));
  g.beginPath();
  g.arc(ax, ay, ra, d + t, d + TAU - t);
  g.arc(bx, by, rb, d - t, d + t);
  g.closePath();
}
const SKIN = ['#f0c4a6', '#d79f7e', '#a66d50'];
const PALM = [[-0.25, 0.3], [-0.33, 0.05], [-0.43, -0.2], [-0.42, -0.45], [-0.36, -0.7], [-0.16, -0.83], [0.08, -0.83], [0.3, -0.75], [0.46, -0.58], [0.44, -0.3], [0.33, 0.02], [0.27, 0.3]];
const THICK = [[0.15, 0.13, 0.112, 0.092], [0.118, 0.102, 0.094, 0.08], [0.12, 0.106, 0.097, 0.082], [0.115, 0.1, 0.092, 0.077], [0.103, 0.088, 0.08, 0.067]];
function paintHand(g, back, px, py, close) {
  g.drawImage(back, 0, 0);
  const k = PH * 0.39;
  const at = ([x, y]) => [px + x * k, py + y * k];
  const p = OPEN.map(([x, y], i) => at([lerp(x, SHUT[i][0], close), lerp(y, SHUT[i][1], close)]));
  const across = (a, b, r, list = SKIN) => {
    // Light comes from the left, so each limb is bright on that side.
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    let [nx, ny] = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
    if (nx + ny * 0.5 > 0) [nx, ny] = [-nx, -ny];
    const s = g.createLinearGradient(a[0] + nx * r, a[1] + ny * r, a[0] - nx * r, a[1] - ny * r);
    list.forEach((color, i) => s.addColorStop([0.12, 0.5, 1][i], color));
    return s;
  };
  g.lineJoin = g.lineCap = 'round';
  // Sleeve and wrist
  const [w0, w1, w2] = [at([0.0, 0.12]), at([0.02, 0.5]), at([0.05, 1.5])];
  limb(g, w0, w1, 0.27 * k, 0.26 * k);
  g.fillStyle = across(w0, w1, 0.27 * k);
  g.fill();
  limb(g, w1, w2, 0.33 * k, 0.4 * k);
  g.fillStyle = across(w1, w2, 0.36 * k, ['#4a6187', '#33476a', '#1d2a42']);
  g.fill();
  g.beginPath();
  g.ellipse(...at([0.015, 0.34]), 0.3 * k, 0.075 * k, 0.03, 0, Math.PI);
  g.strokeStyle = 'rgb(20 28 44 / 0.8)';
  g.lineWidth = 0.03 * k;
  g.stroke();
  // Palm
  const palm = PALM.map(([x, y]) => at([x * lerp(1, 0.94, close), y]));
  g.beginPath();
  palm.forEach((q, i) => {
    const n = palm[(i + 1) % palm.length];
    const mid = [(q[0] + n[0]) / 2, (q[1] + n[1]) / 2];
    if (i) g.quadraticCurveTo(q[0], q[1], mid[0], mid[1]);
    else g.moveTo(...mid);
  });
  g.quadraticCurveTo(...palm[0], (palm[0][0] + palm[1][0]) / 2, (palm[0][1] + palm[1][1]) / 2);
  g.closePath();
  const [hx, hy] = at([-0.12, -0.42]);
  const s = g.createRadialGradient(hx, hy, k * 0.08, hx + k * 0.14, hy + k * 0.12, k * 0.74);
  s.addColorStop(0, '#edbd9e');
  s.addColorStop(0.55, '#d89f7e');
  s.addColorStop(1, '#a86f52');
  g.fillStyle = s;
  g.fill();
  const crease = (points, a = 0.42, wide = 0.018) => {
    g.beginPath();
    const [q0, q1, q2, q3] = points.map(at);
    g.moveTo(...q0);
    g.bezierCurveTo(...q1, ...q2, ...q3);
    g.strokeStyle = `rgb(122 72 52 / ${a})`;
    g.lineWidth = wide * k;
    g.stroke();
  };
  crease([[-0.36, -0.52], [-0.12, -0.5], [-0.08, -0.2], [-0.14, 0.1]]);
  crease([[-0.35, -0.55], [-0.1, -0.52], [0.12, -0.42], [0.3, -0.24]], 0.34);
  crease([[-0.14, -0.7], [0.04, -0.58], [0.24, -0.56], [0.42, -0.6]], 0.3);
  // Fingers: the little one first, the thumb last
  for (const f of [4, 3, 2, 1, 0]) {
    const q = [0, 1, 2, 3].map((j) => p[1 + f * 4 + j]);
    const r = THICK[f].map((v) => v * k);
    for (let j = 0; j < 3; j++) {
      limb(g, q[j], q[j + 1], r[j], r[j + 1]);
      g.strokeStyle = `rgb(96 52 36 / ${j || !f ? 0.5 : 0.5 * close})`;
      g.lineWidth = 0.028 * k;
      if (j || close > 0.05 || !f) g.stroke();
    }
    for (let j = 0; j < 3; j++) {
      limb(g, q[j], q[j + 1], r[j], r[j + 1]);
      g.fillStyle = across(q[j], q[j + 1], r[j]);
      g.fill();
    }
    for (const j of [1, 2]) {
      const [a, b] = [q[j], q[j + 1]];
      const d = Math.atan2(b[1] - a[1], b[0] - a[0]);
      g.beginPath();
      g.ellipse(a[0], a[1], r[j] * 0.26, r[j] * 0.8, d, -1.1, 1.1);
      g.strokeStyle = 'rgb(122 72 52 / 0.42)';
      g.lineWidth = 0.016 * k;
      g.stroke();
    }
    // Light on the tip
    g.beginPath();
    g.arc(q[3][0] - r[3] * 0.25, q[3][1] - r[3] * 0.2, r[3] * 0.42, 0, 7);
    g.fillStyle = 'rgb(255 226 206 / 0.3)';
    g.fill();
  }
  // What the program finds
  for (const chain of BONES) {
    g.beginPath();
    for (const i of chain) g.lineTo(...p[i]);
    g.strokeStyle = 'rgb(9 20 48 / 0.55)';
    g.lineWidth = 6;
    g.stroke();
    g.strokeStyle = '#7fa0ff';
    g.lineWidth = 3.4;
    g.stroke();
  }
  p.forEach((q, i) => {
    const tip = i % 4 === 0 && i;
    g.beginPath();
    g.arc(...q, tip ? 6.8 : 5, 0, 7);
    g.fillStyle = tip ? '#ffffff' : '#c9d6ff';
    g.fill();
    g.strokeStyle = 'rgb(9 20 48 / 0.7)';
    g.lineWidth = 1.5;
    g.stroke();
  });
}

export function createServo({ stage }) {
  const { scene, rim, soft } = stage({ key: [-2.2, 5.2, 4.4], reach: 3.1, middle: [0.2, 0.3, 0], near: 9, far: 15, env: 0.6, power: 2.6, tint: 0x232a34, back: [0.4, 1.9, -5, 17, 7] });
  rim.intensity = 1.6;
  soft.intensity = 0.5;
  const { camera, set } = createView({ fov: 24 });

  // Cutting mat with the two places of the cube
  const [MW, MD, MX, MZ] = [3.0, 1.9, 0.98, 0.06];
  const print = canvasTexture(1200, 760, (c, w, h) => {
    c.fillStyle = '#173640';
    c.fillRect(0, 0, w, h);
    const u = w / MW;
    for (const [every, a, wide] of [[1 / 12, 0.1, 1.5], [5 / 12, 0.26, 2.5]]) {
      c.strokeStyle = `rgb(190 226 230 / ${a})`;
      c.lineWidth = wide;
      c.beginPath();
      for (let x = 0; x <= MW / 2; x += every) for (const s of [-1, 1]) c.rect(w / 2 + s * x * u, 24, 0, h - 48);
      for (let z = 0; z <= MD / 2; z += every) for (const s of [-1, 1]) c.rect(24, h / 2 + s * z * u, w - 48, 0);
      c.stroke();
    }
    c.strokeStyle = 'rgb(200 232 236 / 0.5)';
    c.lineWidth = 3;
    c.strokeRect(24, 24, w - 48, h - 48);
    for (const x of PLACES) {
      const [cx, cy, s, l] = [w / 2 + (x - MX) * u, h / 2 - MZ * u, SIDE * 0.72 * u, SIDE * 0.24 * u];
      c.strokeStyle = '#f4f8fa';
      c.lineWidth = 6;
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
        c.beginPath();
        c.moveTo(cx + sx * s, cy + sy * (s - l));
        c.lineTo(cx + sx * s, cy + sy * s);
        c.lineTo(cx + sx * (s - l), cy + sy * s);
        c.stroke();
      }
    }
  });
  const sheet = mesh(new THREE.PlaneGeometry(MW, MD).rotateX(flat), new THREE.MeshStandardMaterial({ map: print, roughness: 0.72 }), MX, 0.012, MZ);
  sheet.castShadow = false;
  const edge = mesh(plate(roundShape(MW + 0.02, MD + 0.02, 0.04), 0.011, 0.002, 5).rotateX(flat), new THREE.MeshStandardMaterial({ color: 0x10262d, roughness: 0.7 }), MX, 0.0055, MZ);
  scene.add(sheet, edge);

  // Laptop with the picture of the webcam
  const view = document.createElement('canvas');
  [view.width, view.height] = [PW, PH];
  const g = view.getContext('2d', { willReadFrequently: true });
  const texture = new THREE.CanvasTexture(view);
  // Sent as plain bytes: turning colours and rows round on the way would take several milliseconds.
  texture.generateMipmaps = texture.flipY = false;
  texture.minFilter = THREE.LinearFilter;
  const computer = new THREE.Group();
  const face = new THREE.Mesh(new THREE.PlaneGeometry(...SCREEN), new THREE.ShaderMaterial({
    uniforms: { map: { value: texture } },
    vertexShader: 'varying vec2 vAt; void main() { vAt = vec2(uv.x, 1.0 - uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying vec2 vAt; uniform sampler2D map; void main() { gl_FragColor = vec4(pow(texture2D(map, vAt).rgb, vec3(2.2)), 1.0); }',
  }));
  const lid = new THREE.Group();
  lid.position.y = 0.07;
  lid.rotation.x = -TILT;
  face.position.set(0, LH / 2 - 0.012, 0.0045);
  lid.add(face);
  computer.add(laptop().mesh(), lid);
  computer.position.set(-1.62, 0, -0.98);
  computer.rotation.y = 0.36;
  const glow = new THREE.PointLight(0x9db6ff, 0.9, 3.2, 1.6);
  glow.position.set(0, 0.8, 0.7);
  computer.add(glow);
  scene.add(computer);
  const back = room();

  // Board and its cables
  const still = new Model();
  const [BX, BZ, BA] = [-0.66, 0.56, 0.16];
  still.add(arduino(), BX, 0, BZ, 0, BA, 0);
  const on = (x, y, z) => [BX + Math.cos(BA) * x + Math.sin(BA) * z, y, BZ - Math.sin(BA) * x + Math.cos(BA) * z];
  still.box(S.black, 0.001, 0.001, 0.001, 0, 0.02, 0);
  still.hose(tone(S.black, 0x2a2f36), [on(-0.36, 0.105, -0.1), on(-0.46, 0.1, -0.1), on(-0.62, 0.03, -0.06), on(-0.86, 0.022, 0.1), on(-1.16, 0.022, 0.02), on(-1.24, 0.022, -0.3), [-1.96, 0.03, 0.3], [-2.2, 0.05, 0.02]], 0.02);
  still.put(rod(0.038, 0.1, 16), S.black, ...on(-0.39, 0.105, -0.1), 0, BA, Math.PI / 2);
  [[0xf08a24, 0], [0xcf2f22, 1], [0x6b3a22, 2], [0xf08a24, 3.6], [0xcf2f22, 4.6], [0x6b3a22, 5.6]].forEach(([color, i]) => {
    const x = 0.02 + i * 0.0212;
    const z = -0.197;
    still.hose(surf(color, 0, 0.5), [on(x, 0.13, z), on(x, 0.2, z - 0.01), on(x + 0.03, 0.22, z - 0.1), [-0.42 + i * 0.012, 0.08, 0.2 - i * 0.01], [-0.36, 0.055 + (i % 3) * 0.012, 0.13 - i * 0.012]], 0.0075);
    still.box(S.black, 0.018, 0.05, 0.018, ...on(x, 0.145, z), 0.002);
  });
  scene.add(still.mesh(), base().mesh());

  // The arm
  const [upper, fore, hold] = [new THREE.Group(), new THREE.Group(), new THREE.Group()];
  const one = link(0.105, 0.09, 0.135);
  one.add(motor(0.3, 0.16, 0.2), 1, 0, 0);
  upper.add(one.mesh());
  upper.position.y = ROOT;
  fore.add(link(0.088, 0.074, 0.178, 0.028).mesh());
  hold.add(wrist().mesh());
  const fingers = [-1, 1].map((d) => {
    const m = finger(d).mesh();
    hold.add(m);
    return m;
  });
  const pinion = wheel().mesh();
  pinion.position.set(0, -0.221, 0.086);
  hold.add(pinion);
  scene.add(upper, fore, hold);
  const cords = [cord(0.017, 0x14171b), cord(0.015, 0x14171b), cord(0.013, 0x14171b)];
  for (const c of cords) scene.add(c.mesh);

  const box = mesh(new Model().box(surf(0x24b573, 0, 0.36, 0.12), SIDE, SIDE, SIDE, 0, SIDE / 2, 0, 0.016).geometry, mats.coated);
  scene.add(box);

  // ---------------------------------------------------------------------------------------
  const cube = { x: PLACES[0], y: 0, v: 0, held: false, low: 0.5 };
  const hand = { x: PLACES[0], y: CARRY };
  const tip = { ...hand };
  let [grab, close, self, u, from, goal] = [false, 0, true, 0, PLACES[0], PLACES[1]];
  const other = (x) => (Math.abs(x - PLACES[0]) > Math.abs(x - PLACES[1]) ? PLACES[0] : PLACES[1]);
  const ray = new THREE.Raycaster();
  const point = new THREE.Vector2();
  const unit = (a, k, x, y, z = 0) => [x + Math.cos(a) * k, y - Math.sin(a) * k, z];

  /** Where the pointer meets the plane in which the arm moves. */
  function aimed(pointer, w, h) {
    ray.setFromCamera(point.set((pointer.x / w) * 2 - 1, 1 - (pointer.y / h) * 2), camera);
    const { origin: o, direction: d } = ray.ray;
    const t = -o.z / d.z;
    return { x: clamp(o.x + d.x * t, -1.2, 2.4), y: clamp(-(o.y + d.y * t), -2.4, 0) };
  }

  function step(dt, pointer, w, h) {
    const slim = w < 480;
    const far = Math.max(2.25, (slim ? 3.95 : 4.35) / (w / h)) / 0.425;
    set({ at: slim ? [0.2, 0.7, 0] : [0.02, 0.76, 0], turn: 0.3, tilt: 0.3, far }, w, h, dt, pointer, 0.8);

    let to;
    if (pointer.on) {
      to = aimed(pointer, w, h);
      grab = pointer.down;
      self = false;
    } else {
      if (!self) {
        // Its own work goes on: with the cube in its hand it puts it down first.
        self = true;
        u = cube.held ? 0.42 : 0;
        from = cube.held ? tip.x : cube.x;
        goal = other(from);
      }
      u += dt / ROUND;
      if (u >= 1) {
        u -= 1;
        from = cube.x;
        goal = other(from);
      }
      const y = u < 0.42 ? lerp(CARRY, LOW, smooth(u / 0.22) - smooth((u - 0.32) / 0.1)) : lerp(CARRY, LOW, smooth((u - 0.65) / 0.16) - smooth((u - 0.94) / 0.06));
      to = { x: lerp(cube.held ? from : cube.x, goal, smooth((u - 0.42) / 0.26)), y };
      // It lets go when the cube stands on the table, not before.
      grab = u > 0.25 && (u < 0.8 || (grab && cube.held && cube.y < -0.003));
    }
    const quick = self ? 14 : 22;
    hand.x = damp(hand.x, to.x, quick, dt);
    hand.y = damp(hand.y, to.y, quick, dt);
    close = damp(close, grab ? 1 : 0, 13, dt);
    const next = aim(hand, tip, cube, SIDE);
    tip.x = damp(tip.x, next.x, 7, dt);
    tip.y = damp(tip.y, Math.min(next.y, LOW), 7, dt);
    const pose = armTo(tip.x, tip.y, ARM);
    // `low` is where it holds the cube, measured down to the lower edge.
    const low = (cube.y - pose.y) / SIDE;
    if (!cube.held && close > 0.6 && grab && Math.abs(pose.x - cube.x) < SIDE * 0.75 && low > 0.2 && low < 1.1) Object.assign(cube, { held: true, low });
    if (cube.held && !grab) Object.assign(cube, { held: false, v: 0 });
    if (cube.held) {
      cube.x = damp(cube.x, pose.x, 30, dt);
      cube.low = Math.min(cube.low, -pose.y / SIDE);
      cube.y = pose.y + cube.low * SIDE;
    } else if (cube.y < 0) {
      cube.v += dt * 8;
      cube.y = Math.min(0, cube.y + cube.v * dt);
    }
    cube.x = clamp(cube.x, 0.62, 1.86);

    // Move the model
    const [jx, jy] = [pose.joint[0], -pose.joint[1]];
    const [wx, wy] = [pose.wrist[0], -pose.wrist[1]];
    upper.rotation.z = -pose.shoulder;
    fore.position.set(jx, jy, 0);
    fore.rotation.z = -pose.elbow;
    hold.position.set(wx, wy, 0);
    const gap = SIDE * lerp(0.98, 0.55, close);
    fingers.forEach((m, i) => (m.position.x = (i ? 1 : -1) * gap));
    pinion.rotation.z = gap / 0.03;
    box.position.set(cube.x, -cube.y + 0.012, 0);
    const [a, b] = [pose.shoulder, pose.elbow];
    const out = [Math.cos(a) - Math.cos(b), -(Math.sin(a) - Math.sin(b))];
    const l = Math.hypot(...out) || 1;
    const [ox, oy] = [out[0] / l, out[1] / l];
    const side = [Math.sin(a), Math.cos(a)]; // to the left of the upper arm, seen along it
    cords[0].set([-0.2, 0.15, -0.12], [-0.34, 0.5, -0.12], unit(a, 0.34, side[0] * -0.24, ROOT + side[1] * 0.24, -0.06), unit(a, 0.6, 0, ROOT, -0.03));
    cords[1].set(unit(a, 0.74, 0, ROOT, 0.02), [jx + ox * 0.36 - Math.cos(a) * 0.2, jy + oy * 0.36 + Math.sin(a) * 0.2, 0.02], [jx + ox * 0.36 + Math.cos(b) * 0.2, jy + oy * 0.36 - Math.sin(b) * 0.2, 0.02], unit(b, 0.3, jx, jy, 0.02));
    cords[2].set(unit(b, 0.72, jx, jy, 0.03), [wx - Math.cos(b) * 0.12, wy + 0.32, 0.03], [wx + 0.14, wy + 0.26, 0.03], [wx + 0.02, wy + 0.07, 0.03]);

    // The hand moves over its picture the way the arm moves over the table.
    const px = lerp(0.3, 0.68, clamp((hand.x + 0.1) / 2.1)) * PW;
    const py = lerp(0.74, 1.0, clamp((hand.y + 1.45) / 1.45)) * PH;
    paintHand(g, back, px, py, close);
    texture.needsUpdate = true;
  }

  const corner = new THREE.Vector3();
  function draw(c, w, h, pointer) {
    const slim = w < 480;
    const size = slim ? 12.5 : 13.5;
    corner.set(-SCREEN[0] * 0.18, LH - 0.04, 0.02);
    lid.updateWorldMatrix(true, false);
    pin(c, w, spot(corner.applyMatrix4(lid.matrixWorld), camera, w, h), [slim ? 14 : 24, slim ? -14 : -18], slim ? 'Webcam: 21 points' : 'Webcam picture with the 21 points', { size });
    pin(c, w, spot(on(0.1, 0.09, 0.02), camera, w, h), [slim ? 8 : 26, slim ? 26 : 30], 'Arduino', { size });
    const hint = pointer.on ? (pointer.touch ? '' : 'Press and hold to close the hand') : pointer.last === 'touch' || slim ? 'Touch here: your finger is the hand' : 'Move the mouse here: it is the hand';
    if (hint) note(c, hint, slim ? 10 : 16, slim ? h - 23 : h - 29);
  }

  return { scene, camera, warm: 1, ahead: 1.3, step, draw };
}
