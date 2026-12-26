// Inspection line: parts ride a belt over a backlight, a second camera photographs
// each one, vision.js measures that picture, and an air cylinder ejects the rejects.
import * as THREE from 'three';
import { COLORS, Model, S, Spring, TAU, canvasTexture, clamp, machinedFlange, mesh, rbox, rod, seeded, smooth, surf, tone, turned } from './kit.js';
import { airCylinder, bar, controlBox, crate, foot, gearMotor, gusset, panelScreen, photoEye, stackLight, visionCamera } from './things.js';
import { measurePart, judge } from './vision.js';
import { createPile } from './pile.js';

export const SPEC = { diameter: 48, tolerance: 0.8, holes: 7, maxDip: 0.07 };
const RADIUS = 0.34;
const MM = SPEC.diameter / (RADIUS * 2); // millimetres per scene unit
const SIZE = 256; // camera pixels
const VIEW = 0.92; // scene units the camera sees
const SPEED = 0.82;
const GAP = 1.62;
const BELT = 1.02;
const EJECT_X = 1.72;
const HOME = -0.62; // pusher at rest
const STROKE = 0.7;
const REACH = 0.05; // front of its rubber pad
const BIN = { x: EJECT_X + 0.36, z: 1.14, wide: 0.6, deep: 0.5, rim: 0.54 }; // reject crate, measured inside
const DOOR = 4.25; // the good ones leave through a curtain

export const DEFECTS = {
  hole: { label: 'Missing hole', geometry: { bolts: 5 } },
  small: { label: 'Too small', geometry: { radius: RADIUS * 0.955 } },
  chip: { label: 'Chipped edge', geometry: { chip: true } },
};

/** Rubber belt around two rollers, as one closed band. */
function band(x0, x1, width, r) {
  const path = [];
  const add = (x, y, nx, ny) => path.push([x, y, nx, ny]);
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI / 2 + (i / 10) * Math.PI;
    add(x0 + Math.cos(a) * r, Math.sin(a) * r - r, Math.cos(a), Math.sin(a));
  }
  for (let i = 0; i <= 10; i++) {
    const a = -Math.PI / 2 + (i / 10) * Math.PI;
    add(x1 + Math.cos(a) * r, Math.sin(a) * r - r, Math.cos(a), Math.sin(a));
  }
  path.push(path[0]);
  const g = new THREE.BufferGeometry();
  const [pos, nor, uv, index] = [[], [], [], []];
  let along = 0;
  path.forEach(([x, y, nx, ny], i) => {
    if (i) along += Math.hypot(x - path[i - 1][0], y - path[i - 1][1]);
    for (const z of [-1, 1]) {
      pos.push(x, y, (z * width) / 2);
      nor.push(nx, ny, 0);
      uv.push(-along / 2, z / 2 + 0.5);
    }
    if (i) index.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2, i * 2 + 1, i * 2 - 1);
  });
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  return g;
}

function conveyor() {
  const m = new Model();
  const rail = 0.12;
  const y = BELT - 0.02 - rail / 2;
  for (const z of [-0.565, 0.565]) bar(m, rail, 9.1, 0.1, y, z, 'x');
  for (let x = -4.2; x < 4.6; x += 0.8) if (Math.abs(x) > 0.55) m.box(S.alu, 0.06, 0.03, 1.02, x, BELT - 0.075, 0);
  for (const x of [-4.1, -2.35, -0.62, 0.62, 2.72, 4.35]) {
    const top = y - rail / 2;
    for (const z of [-0.565, 0.565]) {
      bar(m, 0.085, top - 0.09, x, 0.09 + (top - 0.09) / 2, z);
      foot(m, x, z);
      const k = Math.sign(z);
      m.add(gusset, x + 0.043, top, z, Math.PI, 0, 0).add(gusset, x - 0.043, top, z, Math.PI, Math.PI, 0);
      m.add(gusset, x, 0.36, z - k * 0.043, 0, (k * Math.PI) / 2, 0);
    }
    bar(m, 0.06, 1.045, x, 0.33, 0, 'z');
  }
  // Rollers in flange bearings.
  for (const x of [-4.4, -0.555, 0.555, 4.6]) {
    m.rod(S.steel, 0.022, 1.2, x, BELT - 0.065, 0, 'z', 16);
    for (const k of [-1, 1]) {
      m.box(S.charcoal, 0.13, 0.13, 0.03, x, BELT - 0.072, k * 0.638, 0.03);
      m.put(turned([[0.045, 0], [0.045, 0.014], [0.03, 0.02], [0.03, 0.03], [0.022, 0.03]], 20), S.steel, x, BELT - 0.065, k * 0.652, (k * Math.PI) / 2);
      for (const a of [-0.042, 0.042]) m.screw(x + a, BELT - 0.072 + a, k * 0.653, k > 0 ? 'z' : '-z', 0.011, S.steel);
    }
  }
  // Side guides stop where the ejector works.
  for (const z of [-0.47, 0.47]) {
    for (const [x0, x1] of [[-4.2, -0.62], [0.6, EJECT_X - 0.52], [EJECT_X + 0.52, 4.45]]) {
      m.rod(S.steel, 0.013, x1 - x0, (x0 + x1) / 2, BELT + 0.085, z, 'x', 12);
      const n = Math.max(1, Math.round((x1 - x0) / 0.95));
      for (let i = 0; i <= n; i++) {
        const x = x0 + 0.08 + (i / n) * (x1 - x0 - 0.16);
        const k = Math.sign(z);
        m.box(S.black, 0.035, 0.045, 0.05, x, BELT + 0.085, z + k * 0.02, 0.008);
        m.rod(S.steel, 0.01, 0.1, x, BELT + 0.085, z + k * 0.075, 'z', 10);
        m.box(S.steel, 0.034, 0.17, 0.012, x, BELT + 0.045, z + k * 0.125, 0.003).box(S.black, 0.05, 0.05, 0.03, x, BELT + 0.085, z + k * 0.145, 0.012);
      }
    }
  }
  // Drive under each belt.
  for (const [x, s] of [[-1.5, 1], [3.1, 1]]) {
    m.add(gearMotor(), x, 0.66, 0.32, 0, 0, 0);
    m.box(S.charcoal, 0.09, 0.42, 0.2, x - 0.1 * s, 0.76, 0.32, 0.02).box(S.steel, 0.5, 0.02, 0.36, x + 0.2, 0.515, 0.3);
    m.rod(S.rubber, 0.06, 1.0, x - 0.1 * s, 0.84, 0, 'z', 24);
    m.hose(S.black, [[x + 0.33, 0.81, 0.42], [x + 0.33, 0.74, 0.5], [x + 0.2, 0.58, 0.54], [x - 0.3, 0.52, 0.5], [x - 0.6, 0.4, 0.2], [x - 0.72, 0.36, 0]], 0.014);
  }
  // Light table.
  m.box(S.black, 1.0, 0.13, 1.0, 0, BELT - 0.095, 0, 0.01).box(S.charcoal, 1.04, 0.026, 1.04, 0, BELT - 0.045, 0, 0.004);
  for (let i = 0; i < 9; i++) m.box(S.black, 0.96, 0.07, 0.022, 0, BELT - 0.19, -0.44 + i * 0.11, 0.004);
  m.hose(S.black, [[0.3, BELT - 0.2, 0], [0.32, 0.6, 0.05], [0.45, 0.42, 0], [0.62, 0.36, -0.1]], 0.012);

  // Camera gate.
  const post = 0.085;
  for (const x of [-0.42, 0.42]) {
    bar(m, post, 2.86, x, 0.09 + 1.43, -0.8);
    foot(m, x, -0.8);
    m.add(gusset, x, y - rail / 2 + 0.005, -0.8 + 0.043, 0, -Math.PI / 2, 0);
  }
  bar(m, post, 0.755, 0, 2.9, -0.8, 'x');
  bar(m, post, 0.755, 0, 2.12, -0.8, 'x');
  m.add(gusset, -0.377, 2.857, -0.8, Math.PI, 0, 0).add(gusset, 0.377, 2.857, -0.8, Math.PI, Math.PI, 0);
  bar(m, post, 1.0, 0, 2.9, -0.255, 'z');
  m.add(gusset, 0, 2.857, -0.757, Math.PI, -Math.PI / 2, 0);
  // Clamp that sets the height of the camera.
  m.box(S.black, 0.14, 0.2, 0.04, 0, 2.62, -0.155, 0.008).box(S.alu, 0.09, 0.36, 0.03, 0, 2.72, -0.19, 0.006);
  for (const [x, dy] of [[-0.045, 0.07], [0.045, 0.07], [-0.045, -0.07], [0.045, -0.07]]) m.screw(x, 2.62 + dy, -0.175, '-z', 0.012);
  m.put(turned([[0.03, 0], [0.034, 0.01], [0.034, 0.035], [0.02, 0.05], [0, 0.05]], 7), S.black, 0.045, 2.78, -0.19, 0, 0, -Math.PI / 2);
  m.add(visionCamera({ cable: false }), 0, 2.16, 0);
  for (const [x, c, r] of [[-0.06, S.black, 0.013], [0.055, tone(S.black, 0x2d5fa8), 0.012]]) {
    m.hose(c, [[x, 2.83, -0.04], [x, 2.93, -0.06], [x * 0.9, 3.0, -0.2], [x * 0.7, 2.965, -0.42], [x * 0.7, 2.96, -0.7], [x * 0.7, 2.93, -0.87], [x * 0.7 + 0.1, 2.75, -0.87], [0.36, 2.5, -0.87], [0.39, 2.0, -0.865], [0.39, 1.4, -0.865]], r);
  }
  for (const z of [-0.36, -0.62]) m.box(S.black, 0.1, 0.02, 0.014, 0, 2.975, z, 0.003);
  m.add(controlBox(0.5, 0.38), -0.02, 1.72, -0.86);
  bar(m, 0.05, 0.755, 0, 1.72, -0.86, 'x');

  // Sensor that triggers the picture, with its reflector on the far side.
  m.add(photoEye(), -0.62, BELT + 0.1, 0.56).box(S.black, 0.06, 0.07, 0.014, -0.62, BELT + 0.1, -0.53, 0.004).box(surf(0xd8512e, 0, 0.25), 0.048, 0.058, 0.004, -0.62, BELT + 0.1, -0.521, 0.001);

  // Ejector: air cylinder on its own post, with a valve and hoses.
  const [ex, ey] = [EJECT_X, BELT + 0.13];
  m.add(airCylinder(0.62), ex, ey, -0.72);
  bar(m, 0.1, ey - 0.17, ex, 0.09 + (ey - 0.17) / 2, -1.06);
  foot(m, ex, -1.06);
  m.box(S.alu, 0.2, 0.024, 0.5, ex, ey - 0.088, -1.03, 0.004);
  m.box(S.charcoal, 0.12, 0.13, 0.09, ex + 0.12, ey - 0.3, -1.06).box(S.steel, 0.05, 0.05, 0.1, ex + 0.12, ey - 0.27, -0.97, 0.01).box(S.blue, 0.06, 0.05, 0.02, ex + 0.12, ey - 0.33, -1.005, 0.006);
  for (const [z, x] of [[-0.76, 0.09], [-1.3, 0.15]]) m.hose(tone(S.blue, 0x2f74d8), [[ex, ey + 0.12, z], [ex, ey + 0.2, z - 0.01], [ex + 0.09, ey + 0.21, z - 0.03], [ex + 0.19, ey + 0.05, z - 0.06], [ex + 0.2, ey - 0.16, -1.08], [ex + x, ey - 0.24, -1.06]], 0.011);

  return m;
}

const CURTAIN = { y: BELT + 0.35, long: 0.34, strips: 13, step: 0.094 };
/** Cabinet over the end of the belt, where the good parts leave for packing. */
function exit() {
  const m = new Model();
  const shell = surf(0xcfd3d2, 0, 0.42, 0.45);
  const [x0, x1] = [DOOR, DOOR + 1.45];
  const [mid, long] = [(x0 + x1) / 2, x1 - x0];
  const [low, open, top] = [BELT - 0.17, CURTAIN.y + 0.012, 1.74];
  for (const k of [-1, 1]) m.box(shell, long, top - 0.12, 0.05, mid, (top + 0.12) / 2, k * 0.755, 0.012);
  m.box(shell, long, 0.05, 1.56, mid, top, 0, 0.012).box(shell, 0.05, top - 0.12, 1.5, x1 - 0.025, (top + 0.12) / 2, 0, 0.01);
  m.box(shell, 0.05, top - open, 1.5, x0 + 0.025, (top + open) / 2, 0, 0.008).box(shell, 0.05, low - 0.12, 1.5, x0 + 0.025, (low + 0.12) / 2, 0, 0.008);
  for (const k of [-1, 1]) m.box(shell, 0.05, open - low + 0.02, 0.1, x0 + 0.025, (open + low) / 2, k * 0.705, 0.004);
  m.box(S.charcoal, long - 0.06, 0.1, 1.46, mid, 0.07, 0, 0.01);
  // Dark inside
  m.box(S.hole, 0.02, 1.4, 1.46, x0 + 0.86, 1.0, 0, 0.001).box(S.hole, 0.8, 0.02, 1.46, x0 + 0.46, 1.6, 0, 0.001);
  for (const k of [-1, 1]) m.box(S.hole, 0.8, 1.4, 0.01, x0 + 0.46, 1.0, k * 0.725, 0.001);
  // Frame around the opening, a door with hinges and handle, a colour band, slots for air
  m.box(S.charcoal, 0.03, 0.05, 1.4, x0 - 0.008, open + 0.012, 0, 0.006);
  for (const k of [-1, 1]) m.box(S.charcoal, 0.03, open - low + 0.04, 0.05, x0 - 0.008, (open + low) / 2, k * 0.665, 0.006);
  m.box(shell, long - 0.2, 1.3, 0.02, mid, 0.86, 0.786, 0.01);
  for (const y of [0.42, 1.3]) m.box(S.steel, 0.03, 0.12, 0.03, x1 - 0.085, y, 0.79, 0.006);
  m.box(S.charcoal, 0.04, 0.2, 0.035, x0 + 0.2, 0.92, 0.81, 0.01);
  m.box(surf(0x2450e0, 0, 0.36, 0.3), long + 0.004, 0.1, 1.566, mid, 1.62, 0, 0.012);
  for (let i = 0; i < 7; i++) m.box(S.black, 0.42, 0.014, 0.006, x1 - 0.45, 0.32 + i * 0.03, 0.797, 0.002);
  m.glow(rod(0.022, 0.012, 20), 0x39ff9f, 1.6, x0 + 0.2, 1.4, 0.8, Math.PI / 2);
  return m;
}

export function createLine({ renderer }) {
  const group = new THREE.Group();
  const shapes = { good: machinedFlange() };
  for (const [k, d] of Object.entries(DEFECTS)) shapes[k] = machinedFlange(d.geometry);
  group.add(conveyor().mesh(), exit().mesh());

  const random = seeded(12);
  const weave = canvasTexture(1024, 512, (c, w, h) => {
    c.fillStyle = '#26292d';
    c.fillRect(0, 0, w, h);
    // Parts polish the middle of the belt, dust gathers at the sides.
    const wear = c.createLinearGradient(0, 0, 0, h);
    for (const [at, a] of [[0, 0.16], [0.16, 0.05], [0.5, 0.13], [0.84, 0.05], [1, 0.16]]) wear.addColorStop(at, `rgba(150,156,160,${a})`);
    c.fillStyle = wear;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) {
      c.fillStyle = random() < 0.5 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.12)';
      c.fillRect(random() * w, random() * h, 1 + random() * 3, 1 + random() * 2);
    }
    c.lineWidth = 1;
    for (let i = 0; i < 46; i++) {
      c.strokeStyle = `rgba(190,196,200,${0.03 + random() * 0.09})`;
      const [x, y] = [random() * w, random() * h];
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + 20 + random() * 150, y + (random() - 0.5) * 9);
      c.stroke();
    }
    // Where the belt was joined.
    c.strokeStyle = 'rgba(0,0,0,0.6)';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(300, 0);
    c.lineTo(420, h);
    c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.12)';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(303, 0);
    c.lineTo(423, h);
    c.stroke();
  });
  weave.wrapS = weave.wrapT = THREE.RepeatWrapping;
  const rubber = new THREE.MeshStandardMaterial({ map: weave, roughness: 0.62 });
  for (const [x0, x1] of [[-4.4, -0.555], [0.555, 4.6]]) {
    const belt = mesh(band(x0, x1, 0.96, 0.052), rubber, 0, BELT, 0);
    belt.castShadow = false;
    group.add(belt);
  }
  const light = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const plate = mesh(new THREE.BoxGeometry(0.93, 0.03, 0.96), light, 0, BELT - 0.018, 0);
  plate.castShadow = plate.receiveShadow = false;
  group.add(plate);

  // Monitor: shows the same canvas as the page panel --------------------------
  const view = document.createElement('canvas');
  view.width = view.height = 384;
  const g2 = view.getContext('2d');
  const { group: monitor, texture: screenTexture, face: screen } = panelScreen(view, 0.93);
  screen.material.color.setScalar(1.12);
  monitor.position.set(1.26, 2.3, -0.66);
  monitor.rotation.set(-0.05, -0.2, 0);
  const arm = new Model();
  arm.rod(S.charcoal, 0.026, 0.72, 0.8, 2.3, -0.85, 'x', 20).box(S.black, 0.06, 0.15, 0.13, 0.445, 2.3, -0.83, 0.01).rod(S.charcoal, 0.045, 0.12, 1.18, 2.3, -0.86, 'y', 24);
  arm.hose(S.black, [[1.3, 2.05, -0.76], [1.28, 1.96, -0.8], [1.05, 1.98, -0.86], [0.7, 2.2, -0.88], [0.48, 2.1, -0.89], [0.46, 1.6, -0.88]], 0.012);
  group.add(monitor, arm.mesh());

  // The moving half of the ejector.
  const head = new Model();
  head.rod(S.chrome, 0.022, 0.86, 0, 0, -0.44, 'z', 20).rod(S.steel, 0.034, 0.05, 0, 0, -0.03, 'z', 6);
  head.box(S.alu, 0.44, 0.15, 0.024, 0, 0, 0.004, 0.006).box(S.rubber, 0.42, 0.12, 0.034, 0, 0, 0.032, 0.012);
  for (const x of [-0.16, 0.16]) head.screw(x, 0.045, -0.008, '-z', 0.012).screw(x, -0.045, -0.008, '-z', 0.012);
  const ram = head.mesh();
  ram.position.set(EJECT_X, BELT + 0.13, HOME);
  const reject = crate(COLORS.ng, (BIN.wide + 0.053) * 2, (BIN.deep + 0.053) * 2, BIN.rim);
  reject.position.set(BIN.x, 0, BIN.z);
  const stack = stackLight([0x18c777, 0xffb020, 0xff3a22]);
  stack.group.position.set(-0.42, 2.99, -0.8);
  group.add(ram, reject, stack.group);

  // The inspection camera has its own scene: one black part on white light.
  const shot = new THREE.Scene();
  shot.background = new THREE.Color(0xffffff);
  const silhouette = new THREE.Mesh(shapes.good, new THREE.MeshBasicMaterial({ color: 0x000000 }));
  shot.add(silhouette);
  const eye = new THREE.OrthographicCamera(-VIEW / 2, VIEW / 2, VIEW / 2, -VIEW / 2, 0.1, 5);
  eye.position.y = 2;
  eye.up.set(0, 0, -1);
  eye.lookAt(0, 0, 0);
  const target = new THREE.WebGLRenderTarget(SIZE, SIZE);
  const pixels = new Uint8Array(SIZE * SIZE * 4);
  const raw = document.createElement('canvas');
  raw.width = raw.height = SIZE;
  const rawContext = raw.getContext('2d');
  const image = rawContext.createImageData(SIZE, SIZE);

  function photograph(item) {
    silhouette.geometry = item.mesh.geometry;
    silhouette.rotation.y = item.mesh.rotation.y;
    silhouette.position.set(item.mesh.position.x, 0, item.mesh.position.z);
    const keep = renderer.getRenderTarget();
    renderer.setRenderTarget(target);
    renderer.render(shot, eye);
    renderer.readRenderTargetPixels(target, 0, 0, SIZE, SIZE, pixels);
    renderer.setRenderTarget(keep);
    const m = measurePart(pixels, SIZE, SIZE, (VIEW * MM) / SIZE);
    return { m, verdict: judge(m, SPEC) };
  }

  function draw({ m, verdict }) {
    const d = image.data;
    for (let i = 0; i < SIZE * SIZE; i++) {
      const bright = pixels[i * 4] / 255;
      d[i * 4] = 16 + bright * 208;
      d[i * 4 + 1] = 19 + bright * 212;
      d[i * 4 + 2] = 24 + bright * 214;
      d[i * 4 + 3] = 255;
    }
    const c = verdict.ok ? [23, 190, 110] : [240, 60, 40];
    for (const p of m.edge) {
      for (const q of [p, p + 1, p + SIZE]) if (q * 4 < d.length) d.set(c, q * 4);
    }
    rawContext.putImageData(image, 0, 0);
    const k = view.width / SIZE;
    g2.imageSmoothingEnabled = true;
    g2.drawImage(raw, 0, 0, view.width, view.height);
    const css = `rgb(${c})`;
    g2.strokeStyle = css;
    g2.fillStyle = css;
    g2.lineWidth = 2;
    // Diameter arrow across the part.
    const x0 = (m.cx - m.radius) * k;
    const x1 = (m.cx + m.radius) * k;
    const y = (m.cy + m.radius) * k + 18;
    g2.beginPath();
    g2.moveTo(x0, y - 7); g2.lineTo(x0, y + 7);
    g2.moveTo(x1, y - 7); g2.lineTo(x1, y + 7);
    g2.moveTo(x0, y); g2.lineTo(x1, y);
    for (const h of m.holeRegions) {
      g2.moveTo(h.cx * k + 4, h.cy * k);
      g2.arc(h.cx * k, h.cy * k, 4, 0, TAU);
    }
    g2.stroke();
    g2.fillRect(0, 0, 74, 40);
    g2.fillStyle = '#fff';
    g2.font = '700 24px "Archivo Variable", sans-serif';
    g2.fillText(verdict.ok ? 'OK' : 'NG', 14, 29);
    screenTexture.needsUpdate = true;
  }
  g2.fillStyle = '#10141b';
  g2.fillRect(0, 0, 384, 384);

  // Parts --------------------------------------------------------------------
  const items = [];
  const free = [];
  const ringGeometry = new THREE.RingGeometry(0.405, 0.43, 72).rotateX(-Math.PI / 2);
  const glow = (color) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(1.5), transparent: true });
  function take() {
    const it = free.pop() ?? { mesh: mesh(shapes.good), ring: new THREE.Mesh(ringGeometry, glow(COLORS.ok)), shown: 0 };
    if (!it.mesh.parent) group.add(it.mesh, it.ring);
    it.mesh.visible = true;
    it.ring.visible = false;
    return it;
  }
  const release = (it) => {
    it.mesh.visible = it.ring.visible = false;
    free.push(it);
  };

  const bad = createPile({ at: [BIN.x, 0, BIN.z], wide: BIN.wide, deep: BIN.deep, rim: BIN.rim, edge: { z: 0.625 - BIN.z, y: BELT - 0.01 }, most: 4, onLeave: release });

  // Rubber strips in front of the exit: a part lifts those it passes under, then they swing back.
  const strips = new THREE.InstancedMesh(rbox(0.012, CURTAIN.long, CURTAIN.step - 0.008, 0.004, 1).translate(0, -CURTAIN.long / 2, 0), new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.55 }), CURTAIN.strips);
  strips.receiveShadow = true;
  strips.frustumCulled = false;
  group.add(strips);
  const swing = Array.from({ length: CURTAIN.strips }, (_, i) => ({ z: (i - (CURTAIN.strips - 1) / 2) * CURTAIN.step, angle: new Spring(0, 11) }));
  const pose = new THREE.Object3D();
  function curtain(dt) {
    swing.forEach(({ z, angle }, i) => {
      let lift = 0;
      for (const { mesh: { position: p } } of items) {
        const half = Math.sqrt(Math.max(0, RADIUS ** 2 - (z - p.z) ** 2));
        const front = p.x + half - DOOR;
        if (!half || front < 0) continue;
        const hub = Math.hypot(p.x - DOOR - 0.12, z - p.z) < RADIUS * 0.5;
        const most = Math.acos(clamp((CURTAIN.y - BELT - (hub ? 0.18 : 0.1)) / CURTAIN.long));
        if (front - 2 * half < Math.sin(most) * CURTAIN.long) lift = Math.max(lift, Math.min(most, Math.asin(clamp(front / CURTAIN.long))));
      }
      angle.rate = lift > angle.value ? 30 : 9;
      angle.step(dt, lift);
      pose.position.set(DOOR - 0.02 + (i % 2) * 0.012, CURTAIN.y, z);
      pose.rotation.z = angle.value;
      pose.updateMatrix();
      strips.setMatrixAt(i, pose.matrix);
    });
    strips.instanceMatrix.needsUpdate = true;
  }

  const queue = [];
  const count = { ok: 0, ng: 0 };
  const listeners = [];
  const stroke = new Spring(0, 9);
  let sinceSpawn = GAP;
  let sinceBad = 0;
  let flash = 0;
  let hold = 0;
  let lastOk = true;

  function spawn(x = -4.1) {
    let kind = 'good';
    if (queue.length) kind = queue.shift();
    else if (++sinceBad >= 6) kind = Object.keys(DEFECTS)[(Math.random() * 3) | 0];
    if (kind !== 'good') sinceBad = 0;
    const it = take();
    Object.assign(it, { kind, state: 'belt', seen: false, fired: false, ok: true, slide: 0, shown: 0 });
    it.mesh.geometry = shapes[kind];
    it.mesh.rotation.set(0, Math.random() * TAU, 0);
    it.mesh.position.set(x, BELT, (Math.random() - 0.5) * 0.1);
    items.push(it);
    return it;
  }
  for (let i = 0; i < 5; i++) spawn(-4.1 + (5 - i) * GAP - 0.5);
  items.forEach((it) => { if (it.mesh.position.x > 0) it.seen = true; });
  curtain(0);
  bad.fill(['chip', 'hole'].map((kind) => {
    const it = take();
    it.mesh.geometry = shapes[kind];
    return it;
  }), RADIUS);

  function update(dt) {
    sinceSpawn += dt * SPEED;
    if (sinceSpawn >= GAP) {
      sinceSpawn -= GAP;
      spawn();
    }
    weave.offset.x = (weave.offset.x + (dt * SPEED) / 2) % 1;
    flash = Math.max(0, flash - dt * 5.5);
    light.color.setScalar(1.25 + flash * flash * 5);

    // Air drives the pusher out at once; it comes back slowly.
    hold = Math.max(0, hold - dt);
    stroke.rate = hold ? 10.5 : 6;
    stroke.step(dt, hold ? 1 : 0);
    ram.position.z = HOME + STROKE * stroke.value;
    const face = ram.position.z + REACH;

    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      const p = it.mesh.position;
      const before = p.x;
      p.x += dt * SPEED;
      if (!it.seen && before < 0 && p.x >= 0) {
        it.seen = true;
        const result = photograph(it);
        it.ok = lastOk = result.verdict.ok;
        count[it.ok ? 'ok' : 'ng']++;
        it.ring.material.color.set(it.ok ? COLORS.ok : COLORS.ng).multiplyScalar(1.5);
        it.ring.visible = true;
        flash = 1;
        draw(result);
        listeners.forEach((fn) => fn({ ...result, count }));
      }
      if (!it.ok && !it.fired && p.x > EJECT_X - 0.1) {
        it.fired = true;
        hold = 0.34;
      }
      if (it.fired) {
        if (face > p.z - RADIUS) {
          p.z = face + RADIUS;
          it.slide = Math.max(it.slide, stroke.speed * STROKE);
        } else {
          p.z += it.slide * dt;
          it.slide = Math.max(0, it.slide - 2.4 * dt);
        }
        // Close to the edge of the belt gravity takes over.
        if (p.z > 0.5) {
          it.ring.visible = false;
          items.splice(i, 1);
          bad.take(it, RADIUS, new THREE.Vector3(SPEED * 0.7, 0, Math.max(1.9, it.slide)));
        }
      }
      if (p.x > DOOR + 0.5) {
        items.splice(i, 1);
        release(it);
      }
      if (it.ring.visible) {
        it.shown = Math.min(1, it.shown + dt * 3.4);
        const k = 1 - (1 - it.shown) ** 3;
        it.ring.position.set(p.x, BELT + 0.006, p.z);
        it.ring.scale.setScalar(1.3 - 0.3 * k);
        it.ring.material.opacity = k * (1 - smooth((p.z - 0.12) / 0.3));
      }
    }
    bad.update(dt);
    curtain(dt);
    stack.set(0, lastOk ? 3 : 0.04);
    stack.set(1, 0.04);
    stack.set(2, lastOk ? 0.04 : 4);
  }

  return {
    group,
    update,
    view,
    send(kind) {
      queue.length = 0;
      queue.push(kind);
      // Swap the next part that the camera has not seen yet, so the answer comes quickly.
      const next = items.filter((it) => it.state === 'belt' && !it.seen && it.mesh.position.x < -2.5).sort((a, b) => b.mesh.position.x - a.mesh.position.x)[0];
      if (next) {
        queue.length = 0;
        next.kind = kind;
        next.mesh.geometry = shapes[kind];
        return next.mesh.position;
      }
      return null;
    },
    onResult: (fn) => listeners.push(fn),
    /** Parts in the reject crate, for the checks. */
    rejected: bad.bodies,
    items,
  };
}
