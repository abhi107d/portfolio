// SIGN-BRIDGE: a robot hand makes the signs. The 21 points a landmark detector would give come from
// its forward kinematics, and the label is read back from those points, not from the name of the pose.
import * as THREE from 'three';
import { Model, S, Spring, TAU, lerp, loft, mesh, rod, surf, turned } from './kit.js';
import { bar, foot, limb, panelScreen } from './things.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
// Knuckle positions and bone lengths of an average hand, wrist at the origin.
const FINGERS = [
  { base: V(-0.3, 0.2, 0.08), bones: [0.42, 0.33, 0.27] }, // thumb
  { base: V(-0.28, 0.94, 0), bones: [0.42, 0.26, 0.2] },
  { base: V(-0.06, 0.99, 0.01), bones: [0.47, 0.3, 0.21] },
  { base: V(0.15, 0.94, 0), bones: [0.43, 0.28, 0.2] },
  { base: V(0.34, 0.83, -0.03), bones: [0.33, 0.2, 0.18] },
];
// Per finger: [spread, bend at each joint] in radians. Thumb: [outward, across, bends].
const OPEN = [[0.85, 0, 0.08, 0.05], [-0.16, 0.05, 0.08, 0.05], [-0.02, 0.03, 0.06, 0.04], [0.12, 0.05, 0.08, 0.05], [0.3, 0.08, 0.1, 0.06]];
const CURL = [0, 1.45, 1.75, 1.1];
const curl = (spread) => [spread, ...CURL.slice(1)];
const TUCK = [0.35, 1.15, 0.75, 0.75];
export const POSES = {
  palm: { label: 'Open palm', angles: OPEN },
  fist: { label: 'Fist', angles: [TUCK, curl(-0.06), curl(0), curl(0.05), curl(0.12)] },
  point: { label: 'Pointing', angles: [TUCK, OPEN[1], curl(0), curl(0.05), curl(0.12)] },
  victory: { label: 'Victory', angles: [TUCK, [-0.24, 0.03, 0.05, 0.03], [0.14, 0.03, 0.05, 0.03], curl(0.05), curl(0.12)] },
  thumb: { label: 'Thumbs up', angles: [[0.5, -0.1, 0.02, 0.02], curl(-0.06), curl(0), curl(0.05), curl(0.12)] },
  love: { label: 'I love you', angles: [[1.05, 0, 0.05, 0.03], [-0.2, 0.05, 0.06, 0.04], curl(0), curl(0.05), [0.34, 0.06, 0.08, 0.05]] },
};

const SIDEWAYS = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.PI / 2);
/** The 21 points for these angles, and on request how each of the 15 bones is turned. */
export function points(angles, out, turns) {
  out[0].set(0, 0, 0);
  FINGERS.forEach((f, i) => {
    const a = angles[i];
    const p = f.base.clone();
    const q = new THREE.Quaternion();
    if (i === 0) q.setFromEuler(new THREE.Euler(a[1] * 0.35, a[1] * 1.1, a[0], 'ZYX'));
    else q.setFromAxisAngle(V(0, 0, 1), -a[0]);
    out[1 + i * 4].copy(p);
    for (let j = 0; j < 3; j++) {
      const bend = i === 0 ? (j ? a[j + 1] : 0) : a[j + 1];
      q.multiply(new THREE.Quaternion().setFromAxisAngle(i === 0 ? V(0, 0, 1) : V(1, 0, 0), i === 0 ? -bend : bend));
      if (turns) turns[i * 3 + j].copy(q);
      if (turns && i === 0) turns[j].multiply(SIDEWAYS); // the thumb bends towards the palm
      p.add(V(0, f.bones[j], 0).applyQuaternion(q));
      out[2 + i * 4 + j].copy(p);
    }
  });
}

/** Which fingers are straight, and what that means. Works on any 21 points. */
export function read(p) {
  const up = [1, 2, 3, 4].map((i) => {
    const k = 1 + i * 4;
    return p[k + 3].distanceTo(p[0]) > p[k + 1].distanceTo(p[0]) * 1.08;
  });
  // The thumb counts as open when its tip is far from the ring-finger knuckle.
  const palm = p[5].distanceTo(p[17]);
  const thumb = p[4].distanceTo(p[13]) > palm * 1.35;
  const key = [thumb, ...up].map(Number).join('');
  const label = { '11111': 'Open palm', '01111': 'Four', '00000': 'Fist', '01000': 'Pointing', '11000': 'Pointing', '01100': 'Victory', '10000': 'Thumbs up', '11001': 'I love you' }[key] ?? 'Unknown';
  return { fingers: [thumb, ...up], label };
}

const BONES = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [18, 19], [19, 20], [0, 17]];
const TIPS = [0xff7a2e, 0x4f7dff, 0x23c97c, 0xffc02e, 0xf05cb0];
const WIDE = [0.094, 0.08, 0.082, 0.079, 0.07]; // half the width of each finger

// Robot hand --------------------------------------------------------------------------
const SHELL = surf(0xe4e8ea, 0, 0.32, 0.12);

/** One finger bone along +y with its hinge at the origin. It bends towards +z, where the soft pad is. */
function phalanx(parent, l, r0, r1, color, first, last) {
  limb(parent, (shell, inner) => {
    const a = r0 * 0.74;
    const b = l - r1 * 0.74;
    const at = (y, k, t, wide = 1, deep = 0.94, z = 0) => [y, lerp(r0, r1, t) * k * wide, lerp(r0, r1, t) * k * deep, lerp(r0, r1, t) * z];
    shell.put(
      loft(
        last
          ? [at(a, 0.8, 0), at(a + 0.008, 0.94, 0), at(a + 0.026, 1, 0.1), at(l * 0.55, 1, 0.6), at(l - 0.045, 0.98, 1), at(l - 0.018, 0.86, 1), at(l + 0.004, 0.64, 1), at(l + 0.018, 0.34, 1)]
          : [at(a, 0.8, 0), at(a + 0.008, 0.94, 0), at(a + 0.026, 1, 0.05), at((a + b) / 2, 0.93, 0.5), at(b - 0.026, 1, 0.95), at(b - 0.008, 0.94, 1), at(b, 0.8, 1)],
      ),
      SHELL,
    );
    const [p, q] = [a + 0.03, last ? l - 0.012 : b - 0.03];
    const pad = (y, k, t) => at(y, 1, t, 0.7 * k, 0.5 * k, 0.55);
    inner.put(loft([pad(p, 0.7, 0), pad(p + 0.012, 0.94, 0.1), pad(p + 0.03, 1, 0.2), pad(q - 0.03, 1, 0.8), pad(q - 0.012, 0.92, 0.9), pad(q, 0.66, 1)], 22), S.rubber);
    // Hinge: drum, side plates, pins
    inner.rod(S.charcoal, r0 * 0.76, r0 * 1.56, 0, 0, 0, 'x', 30);
    for (const s of [-1, 1]) {
      inner.box(S.charcoal, 0.016, a * 1.5, r0 * 0.95, s * r0 * 0.62, a * 0.72, 0, 0.004);
      inner.put(turned([[r0 * 0.5, 0], [r0 * 0.5, 0.008], [r0 * 0.38, 0.013], [r0 * 0.16, 0.013], [r0 * 0.14, 0.008], [0, 0.008]], 24), S.steel, s * r0 * 0.78, 0, 0, 0, 0, -s * (Math.PI / 2));
    }
    if (first) {
      const y = a + 0.045;
      const [w, d] = [lerp(r0, r1, 0.15) * 1.012, lerp(r0, r1, 0.15) * 0.952];
      inner.glow(loft([[y, w * 0.98, d * 0.98], [y + 0.003, w, d], [y + 0.013, w, d], [y + 0.016, w * 0.98, d * 0.98]], 32), color, 1.1);
    }
  });
}

/** Palm, wrist and the socket that turns on the stand. */
function palm(parent) {
  limb(parent, (shell, inner) => {
    const body = loft([[0, 0.15, 0.09], [0.012, 0.172, 0.112], [0.04, 0.19, 0.125], [0.14, 0.245, 0.134, 0, -0.012], [0.3, 0.318, 0.136, 0, -0.002], [0.52, 0.366, 0.13, 0, 0.026], [0.76, 0.376, 0.116, 0, 0.03], [0.87, 0.368, 0.104, 0, 0.03], [0.905, 0.352, 0.088, 0, 0.03], [0.922, 0.318, 0.056, 0, 0.03]], 56, 3.1);
    const p = body.attributes.position;
    for (let i = 0; i < p.count; i++) {
      // The upper edge follows the row of knuckles.
      const k = Math.min(1, Math.max(0, (p.getY(i) - 0.35) / 0.5));
      p.setY(i, p.getY(i) - k * k * (p.getX(i) + 0.06) ** 2);
    }
    body.computeVertexNormals();
    shell.put(body, SHELL);
    // Soft pads
    inner.put(loft([[0.24, 0.1, 0.02, 0.115, 0.1], [0.26, 0.17, 0.05, 0.11, 0.1], [0.34, 0.205, 0.058, 0.108, 0.1], [0.62, 0.232, 0.054, 0.098, 0.082], [0.7, 0.222, 0.048, 0.094, 0.078], [0.725, 0.17, 0.02, 0.094, 0.078]], 32, 3), S.rubber);
    for (let i = 0; i < 5; i++) inner.box(S.hole, 0.34, 0.006, 0.004, 0.09, 0.36 + i * 0.07, 0.1645 - i * 0.003, 0.001);
    inner.put(loft([[0.07, 0.05, 0.02, 0.118, -0.06], [0.09, 0.09, 0.042, 0.112, -0.07], [0.16, 0.115, 0.05, 0.11, -0.1], [0.22, 0.1, 0.044, 0.112, -0.13], [0.24, 0.055, 0.02, 0.114, -0.14]], 24, 2.6), S.rubber);
    for (const [x, y] of [[-0.24, 0.62], [0.35, 0.34], [-0.13, 0.03], [0.13, 0.03]]) inner.screw(x, y, 0.122, 'z', 0.014, S.steel);
    // Bellows between palm and socket
    const folds = [[0.13, -0.17]];
    for (let i = 0; i <= 8; i++) folds.push([i % 2 ? 0.168 : 0.142, -0.165 + i * 0.02]);
    inner.put(turned([...folds, [0.13, 0.01], [0, 0.01]], 44), S.rubber);
    inner.put(turned([[0, -0.235], [0.2, -0.235], [0.206, -0.229], [0.206, -0.178], [0.198, -0.17], [0.13, -0.17]], 56), S.steel);
    for (let i = 0; i < 8; i++) inner.screw(Math.cos(((i + 0.5) / 8) * TAU) * 0.183, -0.17, Math.sin(((i + 0.5) / 8) * TAU) * 0.183, 'y', 0.012);
  });
}

const DESK = 1;
export function createHand({ renderer, quality = 2 }) {
  const group = new THREE.Group();

  // Desk ---------------------------------------------------------------------------------
  const desk = new Model();
  desk.box(surf(0x2b3037, 0, 0.42, 0.25), 4.1, 0.06, 2.6, 0.25, DESK - 0.03, 0.38, 0.012).box(S.black, 4.11, 0.012, 2.61, 0.25, DESK - 0.036, 0.38, 0.004);
  for (const x of [-1.7, 2.2]) {
    for (const z of [-0.82, 1.58]) {
      bar(desk, 0.09, DESK - 0.17, x, (DESK - 0.06 + 0.1) / 2, z);
      foot(desk, x, z, 0.1);
    }
    bar(desk, 0.08, 2.3, x, DESK - 0.11, 0.38, 'z');
    bar(desk, 0.08, 2.3, x, 0.2, 0.38, 'z');
  }
  for (const z of [-0.82, 1.58]) bar(desk, 0.08, 3.8, 0.25, DESK - 0.11, z, 'x');
  bar(desk, 0.08, 3.8, 0.25, 0.2, -0.82, 'x');
  // Computer under the desk
  desk.box(S.black, 0.42, 0.82, 0.86, 1.72, 0.46, 0.3, 0.02).box(S.charcoal, 0.38, 0.78, 0.02, 1.72, 0.46, 0.735, 0.008).glow(rod(0.012, 0.006, 14), 0x8fb6ff, 2.4, 1.86, 0.78, 0.748, Math.PI / 2);
  for (let i = 0; i < 12; i++) desk.box(S.hole, 0.26, 0.01, 0.004, 1.72, 0.2 + i * 0.03, 0.7455, 0.001);
  // Keyboard and mouse
  desk.box(S.charcoal, 1.02, 0.03, 0.36, 1.0, DESK + 0.017, 0.92, 0.01);
  for (let r = 0; r < 5; r++) {
    for (let i = 0; i < 14; i++) {
      if (r === 4 && i > 3 && i < 9) continue;
      desk.box(S.black, 0.06, 0.022, 0.055, 1.0 + (i - 6.5) * 0.069, DESK + 0.04, 0.785 + r * 0.066, 0.008);
    }
  }
  desk.box(S.black, 0.335, 0.022, 0.055, 1.0 - 0.0345, DESK + 0.04, 0.785 + 4 * 0.066, 0.008);
  desk.put(loft([[0, 0.055, 0.09], [0.02, 0.06, 0.098], [0.04, 0.05, 0.085], [0.052, 0.028, 0.055]], 24, 2.2), S.black, 1.78, DESK, 0.92).hose(S.black, [[1.78, DESK + 0.02, 0.83], [1.8, DESK + 0.01, 0.6], [1.7, DESK + 0.01, 0.2], [1.75, DESK + 0.01, -0.5]], 0.008);
  // Stand of the hand
  const AT = V(-0.52, 1.5, 0.05);
  const SIZE = 1.08;
  desk.put(turned([[0.36, 0], [0.36, 0.022], [0.35, 0.03], [0.21, 0.034], [0.19, 0.05], [0.17, 0.09], [0.17, 0.2], [0.2, 0.212], [0.215, 0.218], [0.215, 0.242], [0.2, 0.248], [0, 0.248]], 64), S.charcoal, AT.x, DESK, AT.z);
  for (let i = 0; i < 6; i++) desk.screw(AT.x + Math.cos((i / 6) * TAU) * 0.3, DESK + 0.031, AT.z + Math.sin((i / 6) * TAU) * 0.3, 'y', 0.018, S.steel);
  desk.conduit(S.black, [[AT.x - 0.1, DESK + 0.12, AT.z - 0.12], [AT.x - 0.2, DESK + 0.1, AT.z - 0.3], [AT.x - 0.24, DESK + 0.03, AT.z - 0.5], [AT.x + 0.1, DESK + 0.03, -0.75], [AT.x + 0.3, DESK + 0.02, -0.95], [AT.x + 0.3, DESK - 0.3, -0.98]], 0.026);
  group.add(desk.mesh());

  // Hand -----------------------------------------------------------------------------------
  const hand = new THREE.Group();
  hand.position.copy(AT);
  hand.scale.setScalar(SIZE);
  group.add(hand);
  palm(hand);
  const bones = FINGERS.flatMap((f, i) =>
    f.bones.map((l, j) => {
      const g = new THREE.Group();
      const [r0, r1] = [WIDE[i] * (1 - j * 0.06), WIDE[i] * (0.96 - j * 0.07)];
      phalanx(g, l, r0, r1, TIPS[i], j === 0, j === 2);
      hand.add(g);
      return g;
    }),
  );
  hand.traverse((o) => o.layers.enable(4));

  // Camera on a small tripod, and what it sees ---------------------------------------------
  const EYE = V(-0.26, 1.36, 1.5);
  const LOOK = V(-0.54, 2.36, 0.05);
  const aim = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(EYE, LOOK, V(0, 1, 0))); // looks along -z
  const webcam = new Model();
  webcam.box(S.black, 0.3, 0.1, 0.09, 0, 0, 0.05, 0.03).box(S.charcoal, 0.27, 0.074, 0.01, 0, 0, 0.004, 0.004);
  webcam.put(turned([[0.036, 0], [0.036, 0.012], [0.03, 0.016], [0.026, 0.01]], 32), S.black, 0, 0, 0, -Math.PI / 2).pane(new THREE.CircleGeometry(0.027, 28), 0, 0, -0.009, 0, Math.PI);
  webcam.glow(new THREE.SphereGeometry(0.007, 10, 8), 0x35ff8f, 3, 0.09, 0, -0.002).glow(new THREE.SphereGeometry(0.006, 10, 8), 0x35ff8f, 2.4, -0.11, 0.03, 0.0955);
  const body = webcam.mesh();
  body.position.copy(EYE);
  body.quaternion.copy(aim);
  const legs = new Model();
  legs.put(new THREE.SphereGeometry(0.034, 20, 14), S.charcoal, EYE.x, EYE.y - 0.075, EYE.z + 0.06).rod(S.black, 0.022, 0.1, EYE.x, EYE.y - 0.14, EYE.z + 0.06, 'y', 16);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.5;
    const end = [EYE.x + Math.cos(a) * 0.16, DESK + 0.012, EYE.z + 0.06 + Math.sin(a) * 0.16];
    legs.hose(S.black, [[EYE.x, EYE.y - 0.17, EYE.z + 0.06], [(EYE.x + end[0]) / 2, (EYE.y - 0.17 + end[1]) / 2, (EYE.z + 0.06 + end[2]) / 2], end], 0.013, 8).put(new THREE.SphereGeometry(0.02, 12, 8), S.rubber, ...end);
  }
  legs.hose(S.black, [[EYE.x + 0.03, EYE.y - 0.02, EYE.z + 0.14], [EYE.x + 0.12, EYE.y - 0.14, EYE.z + 0.2], [EYE.x + 0.3, DESK + 0.01, EYE.z + 0.02], [0.3, DESK + 0.01, 0.6], [0.36, DESK + 0.01, -0.5]], 0.009, 40);
  group.add(body, legs.mesh());

  const W = 640;
  const H = 480;
  const fine = quality > 1 ? 1 : 0.7;
  const film = new THREE.WebGLRenderTarget(W * fine, H * fine, { type: THREE.HalfFloatType, samples: 4 });
  const eye = new THREE.PerspectiveCamera(70, W / H, 0.2, 9);
  eye.position.copy(EYE);
  eye.quaternion.copy(aim);
  eye.layers.set(4);
  group.add(eye);
  const notes = document.createElement('canvas');
  notes.width = W;
  notes.height = H;
  const pen = notes.getContext('2d');
  const screen = panelScreen(notes, 1.86, 1.395);
  screen.face.material.transparent = true;
  screen.face.position.z += 0.001;
  const picture = new THREE.Mesh(screen.face.geometry, new THREE.MeshBasicMaterial({ map: film.texture }));
  picture.position.z = 0.0375;
  screen.group.add(picture);
  screen.group.position.set(1.17, 2.3, -0.42);
  screen.group.rotation.y = -0.1;
  const stand = new Model().rod(S.charcoal, 0.05, 1.3, 1.19, DESK + 0.65, -0.64, 'y', 24).put(turned([[0.34, 0], [0.34, 0.014], [0.08, 0.026], [0.06, 0.05]], 48), S.charcoal, 1.19, DESK, -0.6);
  group.add(screen.group, stand.mesh());

  // The 21 points and the lines between them, drawn over the hand
  const pts = Array.from({ length: 21 }, () => new THREE.Vector3());
  const turns = Array.from({ length: 15 }, () => new THREE.Quaternion());
  const over = (geometry, count, opacity, order) => {
    const m = new THREE.InstancedMesh(geometry, new THREE.MeshBasicMaterial({ transparent: true, opacity, depthTest: false, depthWrite: false }), count);
    m.renderOrder = order;
    m.frustumCulled = false;
    hand.add(m);
    return m;
  };
  const rods = over(new THREE.CylinderGeometry(0.0075, 0.0075, 1, 8), BONES.length, 0.7, 5);
  const rims = over(new THREE.SphereGeometry(0.031, 16, 12), 21, 0.95, 6);
  const balls = over(new THREE.SphereGeometry(0.024, 16, 12), 21, 1, 7);
  const shade = new THREE.Color();
  const colorOf = (i) => (i ? TIPS[Math.floor((i - 1) / 4)] : 0xffffff);
  for (let i = 0; i < 21; i++) {
    rims.setColorAt(i, shade.set(0x0b0f15));
    balls.setColorAt(i, shade.set(colorOf(i)).multiplyScalar(1.25));
  }

  // Motion -----------------------------------------------------------------------------------
  const joints = POSES.palm.angles.map((a) => a.map((v) => new Spring(v, 8)));
  const angles = POSES.palm.angles.map((a) => [...a]);
  let goal = POSES.palm.angles;
  const wait = [0, 0, 0, 0, 0]; // each finger starts a moment after the one before
  let since = 0;
  let time = 0;
  let label = '';
  let next = { label: '', for: 0 };
  let name = 'palm';
  let auto = true;
  let odd = 0;
  const listeners = [];
  const up = V(0, 1, 0);

  function go(key) {
    const closes = POSES[key].angles[0] === TUCK;
    name = key;
    goal = POSES[key].angles;
    since = 0;
    // The thumb lies over the fingers: it closes last and opens first.
    wait.forEach((_, i) => (wait[i] = i ? (closes ? 0 : 0.13) + (4 - i) * 0.045 : closes ? 0.3 : 0));
  }

  const dir = new THREE.Vector3();
  const mid = new THREE.Vector3();
  const long = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const m4 = new THREE.Matrix4();
  const spot = new THREE.Vector3();

  /** The camera's picture with the points marked in it. */
  function watch() {
    const scene = group.parent;
    if (!scene) return;
    const keep = [renderer.getRenderTarget(), renderer.shadowMap.autoUpdate];
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(film);
    renderer.render(scene, eye);
    renderer.setRenderTarget(keep[0]);
    renderer.shadowMap.autoUpdate = keep[1];
    pen.clearRect(0, 0, W, H);
    const seen = pts.map((p) => {
      spot.copy(p).applyMatrix4(hand.matrixWorld).project(eye);
      return [((spot.x + 1) / 2) * W, ((1 - spot.y) / 2) * H];
    });
    pen.lineWidth = 3;
    pen.strokeStyle = 'rgb(255 255 255 / 0.85)';
    pen.beginPath();
    for (const [a, b] of BONES) {
      pen.moveTo(...seen[a]);
      pen.lineTo(...seen[b]);
    }
    pen.stroke();
    seen.forEach(([x, y], i) => {
      pen.beginPath();
      pen.arc(x, y, 6.5, 0, TAU);
      pen.fillStyle = `#${colorOf(i).toString(16).padStart(6, '0')}`;
      pen.fill();
      pen.lineWidth = 2;
      pen.strokeStyle = '#0b0f15';
      pen.stroke();
    });
    const [xs, ys] = [seen.map((p) => p[0]), seen.map((p) => p[1])];
    const [x0, y0, x1, y1] = [Math.min(...xs) - 34, Math.min(...ys) - 30, Math.max(...xs) + 34, Math.max(...ys) + 14];
    pen.strokeStyle = '#35e08a';
    pen.lineWidth = 3;
    pen.strokeRect(x0, y0, x1 - x0, y1 - y0);
    pen.font = '700 26px "Archivo Variable", sans-serif';
    const wide = pen.measureText(label).width + 24;
    pen.fillStyle = '#35e08a';
    pen.fillRect(x0 - 1.5, Math.max(0, y0 - 38), wide, 38);
    pen.fillStyle = '#06130c';
    pen.fillText(label, x0 + 10, Math.max(0, y0 - 38) + 28);
    screen.texture.needsUpdate = true;
  }

  function update(dt) {
    time += dt;
    since += dt;
    if (auto && since > 3.5) {
      const keys = Object.keys(POSES);
      go(keys[(keys.indexOf(name) + 1) % keys.length]);
    }
    joints.forEach((finger, i) => finger.forEach((s, j) => (angles[i][j] = s.step(dt, since >= wait[i] ? goal[i][j] : s.target))));
    points(angles, pts, turns);
    bones.forEach((g, n) => {
      const i = Math.floor(n / 3);
      g.position.copy(pts[1 + i * 4 + (n % 3)]);
      g.quaternion.copy(turns[n]);
    });
    hand.rotation.y = Math.sin(time * 0.45) * 0.24 + 0.02;
    pts.forEach((p, i) => {
      rims.setMatrixAt(i, m4.makeTranslation(p.x, p.y, p.z));
      balls.setMatrixAt(i, m4);
    });
    BONES.forEach(([a, b], i) => {
      dir.subVectors(pts[b], pts[a]);
      const l = dir.length() || 1e-4;
      rods.setMatrixAt(i, m4.compose(mid.addVectors(pts[a], pts[b]).multiplyScalar(0.5), turn.setFromUnitVectors(up, dir.divideScalar(l)), long.set(1, l, 1)));
    });
    for (const m of [rods, rims, balls]) m.instanceMatrix.needsUpdate = true;
    // Pass a reading on once it has held for a moment, so the text does not flicker on the way.
    const now = read(pts);
    next = now.label === next.label ? { label: now.label, for: next.for + dt } : { label: now.label, for: 0 };
    if (now.label !== label && (next.for > 0.12 || !label)) {
      label = now.label;
      listeners.forEach((fn) => fn(now, pts));
    }
    // The camera takes a picture every second or third frame.
    if (dt ? odd++ % (quality > 1 ? 2 : 3) === 0 : !odd) watch();
  }

  return {
    group,
    update,
    points: pts,
    show(key) {
      auto = false;
      go(key);
    },
    onRead: (fn) => listeners.push(fn),
    get pose() {
      return name;
    },
  };
}
