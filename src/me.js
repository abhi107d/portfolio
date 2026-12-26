import * as THREE from 'three';
import * as DATA from './me.data.js';
import { Spring, TAU, lerp, smooth } from './kit.js';

/**
 * Hair has one colour per facet. Skin (`soft` 0..1) has its colour and its true normal at every point:
 * at 1 it shades as smoothly as skin, at 0 every facet is flat.
 */
function unpack([points, facets, text], soft) {
  const raw = Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
  const p = new Int16Array(raw.buffer, 0, points * 3);
  const f = new Uint16Array(raw.buffer, points * 6, facets * 3);
  const c = raw.subarray(points * 6 + facets * 6);
  const smooth = soft === undefined ? null : new Int8Array(c.buffer, c.byteOffset + points * 3, points * 3);
  const w = smooth ? c.subarray(points * 6) : [];
  const [position, color, normal, turn] = [9, 9, 9, 3].map((n) => new Float32Array(facets * n));
  const tone = new THREE.Color();
  f.forEach((v, i) => {
    const n = (smooth ? v : Math.floor(i / 3)) * 3;
    for (let k = 0; k < 3; k++) position[i * 3 + k] = p[v * 3 + k] / 10000;
    tone.setRGB(c[n] / 255, c[n + 1] / 255, c[n + 2] / 255, THREE.SRGBColorSpace).toArray(color, i * 3);
    turn[i] = w.length ? w[v] / 255 : 1;
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(position, 3));
  g.setAttribute('color', new THREE.BufferAttribute(color, 3));
  g.setAttribute('turn', new THREE.BufferAttribute(turn, 1));
  if (smooth) {
    g.computeVertexNormals();
    const flat = g.attributes.normal.array;
    f.forEach((v, i) => {
      for (let k = 0; k < 3; k++) normal[i * 3 + k] = lerp(flat[i * 3 + k], smooth[v * 3 + k] / 127, soft);
    });
    g.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
    g.normalizeNormals();
  }
  return g;
}

const facets = (options) => new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.8, ...options });
const NECK = new THREE.Vector3(0, -0.95, -0.2); // the head turns on this point

/** Rings around the body, open at the front. Each: half width, front, back, heights at the front, side and back, half the opening. */
function cloth(rings, turns, pattern) {
  const POWER = 0.84;
  const position = [];
  const uv = [];
  const index = [];
  rings.forEach(([a, zf, zb, yf, ys, yb, open], j) => {
    const gap = Math.asin((open / a) ** (1 / POWER));
    for (let i = 0; i <= turns; i++) {
      const t = gap + (TAU - 2 * gap) * (i / turns);
      const [s, c] = [Math.sin(t), Math.cos(t)];
      const bend = (v) => Math.sign(v) * Math.abs(v) ** POWER;
      const x = a * bend(s);
      const y = ys + (c > 0 ? yf - ys : yb - ys) * Math.abs(c) ** 1.5;
      position.push(x, y, -0.1 + (c > 0 ? zf + 0.1 : zb < 0 ? -zb - 0.1 : 0) * bend(c));
      uv.push(...pattern(x, y, i / turns, j));
      if (j && i) {
        const n = turns + 1;
        const [q, r] = [(j - 1) * n + i - 1, j * n + i - 1];
        index.push(q, r, q + 1, q + 1, r, r + 1);
      }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  return g;
}

function gingham() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#f2f5fa';
  x.fillRect(0, 0, 64, 64);
  x.fillStyle = 'rgb(33 66 146 / 0.62)';
  x.fillRect(0, 0, 32, 64);
  x.fillRect(0, 0, 64, 32);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

function shirt() {
  const material = facets({ map: gingham(), side: THREE.DoubleSide, roughness: 0.9 });
  const body = cloth([
    [0.62, 0.48, -0.66, -1.74, -1.34, -1.2, 0.4],
    [0.94, 0.63, -0.7, -1.82, -1.44, -1.36, 0.32],
    [1.32, 0.71, -0.72, -1.92, -1.57, -1.56, 0.22],
    [1.66, 0.75, -0.74, -2.02, -1.75, -1.8, 0.1],
    [1.84, 0.77, -0.74, -2.16, -2.02, -2.1, 0.01],
    [1.88, 0.78, -0.74, -2.7, -2.7, -2.7, 0.0],
  ], 32, (x, y) => [x * 3.7, y * 3.7]);
  const collar = cloth([
    [0.6, 0.46, -0.68, -1.76, -1.22, -1.1, 0.31],
    [0.66, 0.54, -0.74, -1.68, -1.06, -0.92, 0.29],
    [0.8, 0.66, -0.82, -1.86, -1.22, -1.06, 0.4],
    [0.96, 0.78, -0.9, -2.16, -1.42, -1.24, 0.56],
  ], 28, (x, y, k, j) => [k * 17, [0.2, 0.62, 1.1, 1.62][j]]);
  const g = new THREE.Group();
  g.add(new THREE.Mesh(body, material), new THREE.Mesh(collar, material));
  return g;
}

const EYE = { x: 0.305, y: -0.022, z: 0.612, r: 0.212, up: 0.29, down: 0.215, tilt: 0.05 };
function eyes() {
  const white = new THREE.MeshStandardMaterial({ color: 0xf2ece6, roughness: 0.35 });
  const iris = new THREE.MeshStandardMaterial({ color: 0x2c1a12, roughness: 0.25 });
  const black = new THREE.MeshBasicMaterial({ color: 0x0b0706 });
  const shine = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const skin = new THREE.MeshStandardMaterial({ color: 0xf4d4ba, roughness: 0.62 });
  const lash = new THREE.MeshStandardMaterial({ color: 0x1d1413, roughness: 0.8 });
  // Parts of a ball whose poles lie to the left and right, so a lid turns like a real one.
  const lid = (r, from, to, n) => new THREE.SphereGeometry(r, n, 18, Math.PI / 2 + from, to - from).rotateZ(Math.PI / 2);
  const cap = (r, a) => new THREE.SphereGeometry(r, 18, 3, 0, TAU, 0, a).rotateX(Math.PI / 2);
  return [-1, 1].map((side) => {
    const g = new THREE.Group();
    g.position.set(side * EYE.x, EYE.y, EYE.z);
    g.rotation.z = side * EYE.tilt;
    const ball = new THREE.Group();
    ball.add(new THREE.Mesh(new THREE.SphereGeometry(EYE.r, 20, 14), white), new THREE.Mesh(cap(EYE.r + 0.002, 0.385), iris), new THREE.Mesh(cap(EYE.r + 0.004, 0.2), black));
    const spark = new THREE.Mesh(new THREE.CircleGeometry(0.02, 8), shine);
    spark.position.set(-0.035, 0.042, EYE.r + 0.001);
    const upper = new THREE.Mesh(lid(EYE.r + 0.016, EYE.up, 1.9, 10), skin);
    upper.add(new THREE.Mesh(lid(EYE.r + 0.022, EYE.up - 0.05, EYE.up + 0.1, 2), lash));
    const lower = new THREE.Mesh(lid(EYE.r + 0.01, -1.6, -EYE.down, 10), skin);
    g.add(ball, spark, upper, lower);
    return { g, ball, upper };
  });
}

/**
 * Which way the portrait has to look to meet a point of the screen: x to the right, y up, each -1 to 1.
 * `box` is where the portrait stands on the screen; its eyes lie a little above the middle.
 */
export function towards(box, px, py) {
  const reach = box.width * 1.5; // how far in front of him the screen lies
  const x = (px - box.left - box.width / 2) / reach;
  const y = (box.top + box.height * 0.45 - py) / reach;
  const far = Math.hypot(1, x, y);
  return { x: x / far, y: y / far };
}

/** The low-poly portrait on the start page. It blinks and looks at the pointer. */
export function createMe(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setClearColor(0, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(20, 1, 4, 20);
  const SPAN = 3.85; // height of the picture in units of the model
  camera.position.set(0, -2.15 + SPAN / 2, SPAN / 2 / Math.tan((10 * Math.PI) / 180));

  const light = (color, power, x, y, z) => {
    const l = new THREE.DirectionalLight(color, power);
    l.position.set(x, y, z);
    scene.add(l);
  };
  scene.add(new THREE.HemisphereLight(0xfaf8ff, 0xc09a86, 2.15));
  light(0xfff1e0, 2.15, -2.2, 2.3, 4);
  light(0x9cc2ff, 1.9, 3.4, 2.4, -5.6);
  light(0xdbe7ff, 1.5, -3.4, 2.6, -4.6);

  const head = new THREE.Group();
  const turnHead = { value: new THREE.Matrix4() };
  const skin = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 });
  skin.onBeforeCompile = (s) => {
    s.uniforms.uHead = turnHead;
    s.vertexShader = `attribute float turn;\nuniform mat4 uHead;\n${s.vertexShader}`.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = mix(objectNormal, mat3(uHead) * objectNormal, turn);').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed = mix(transformed, (uHead * vec4(transformed, 1.0)).xyz, turn);');
  };
  const pair = eyes();
  head.add(new THREE.Mesh(unpack(DATA.hair), facets({ vertexColors: true, roughness: 0.78, side: THREE.DoubleSide })), new THREE.Mesh(unpack(DATA.face, 0.9), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 })), ...pair.map((e) => e.g));
  head.matrixAutoUpdate = false;
  const body = shirt();
  const neck = new THREE.Mesh(unpack(DATA.skin, 0.95), skin);
  neck.frustumCulled = false;
  scene.add(neck, head, body);

  const yaw = new Spring(0, 5);
  const pitch = new Spring(0, 5);
  const gaze = [new Spring(0, 14), new Spring(0, 14)];
  const euler = new THREE.Euler(0, 0, 0, 'YXZ');
  const rotation = new THREE.Matrix4();
  const back = new THREE.Matrix4();
  let clock = 0;
  let blink = 1.6; // seconds until the next one
  let size = 0;
  return {
    scene,
    camera,
    renderer,
    compile: () => renderer.compileAsync(scene, camera),
    /** `at`: where to look, from `towards`. Without it he looks around on his own. */
    update(dt, at, width, ratio) {
      if (size !== width * ratio) {
        size = width * ratio;
        renderer.setPixelRatio(ratio);
        renderer.setSize(width, width, false);
      }
      clock += dt;
      const { x, y } = at || { x: Math.sin(clock * 0.41) * 0.2 - 0.12, y: Math.sin(clock * 0.29) * 0.08 };
      gaze[0].step(dt, x);
      gaze[1].step(dt, y);
      yaw.step(dt, x * 0.56);
      pitch.step(dt, y * 0.27);
      euler.set(-pitch.value + Math.sin(clock * 1.3) * 0.006, yaw.value, yaw.value * -0.07 + Math.sin(clock * 0.7) * 0.012);
      rotation.makeRotationFromEuler(euler);
      head.matrix.makeTranslation(NECK).multiply(rotation).multiply(back.makeTranslation(-NECK.x, -NECK.y, -NECK.z));
      turnHead.value.copy(head.matrix);
      body.rotation.y = yaw.value * 0.12;
      body.position.y = Math.sin(clock * 1.3) * 0.006;
      blink -= dt;
      if (blink < -0.16) blink = 2 + Math.random() * 3.4;
      const shut = blink < 0 ? smooth(1 - Math.abs(blink + 0.08) / 0.08) : 0;
      for (const { ball, upper } of pair) {
        ball.rotation.set(-(gaze[1].value * 0.42 - pitch.value * 0.5), gaze[0].value * 0.62 - yaw.value * 0.6, 0);
        upper.rotation.x = shut * (EYE.up + EYE.down) - gaze[1].value * 0.1 * (1 - shut);
      }
      renderer.render(scene, camera);
    },
  };
}
