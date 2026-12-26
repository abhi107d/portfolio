// An impeller under a structured-light scanner. A projector throws stripe
// patterns, a camera watches, and the point cloud keeps only what that camera saw.
import * as THREE from 'three';
import { Model, S, Spring, TAU, canvasTexture, clamp, lerp, mesh, part, plate, roundShape, seeded, smooth, surf, surfaced, turned } from './kit.js';
import { bar, foot, granite, gusset, stepper, visionCamera } from './things.js';

/** The middle of the part. */
export const CORE = [0, 1.3, 0];
const CYCLE = 15;
const STEP = 0.36; // seconds per projected pattern

export function impellerGeometry() {
  // Hub and shroud curves in (radius, height); blades span between them.
  const hub = (u) => [0.3 + 1.05 * Math.pow(u, 1.55), 1.12 * Math.pow(1 - u, 1.7) + 0.1];
  const tip = (u) => [0.82 + 0.53 * Math.pow(u, 1.9), 0.3 + 0.86 * Math.pow(1 - u, 1.25)];
  const positions = [];
  const index = [];
  const NU = 40;
  const NV = 10;

  const blade = (turn, from) => {
    const base = positions.length / 3;
    for (const side of [-1, 1]) {
      for (let i = 0; i <= NU; i++) {
        const u = lerp(from, 1, i / NU);
        const [r0, y0] = hub(u);
        const [r1, y1] = tip(u);
        for (let j = 0; j <= NV; j++) {
          const v = j / NV;
          const r = lerp(r0 - 0.02, r1, v);
          const y = lerp(y0 - 0.02, y1, v);
          const thick = lerp(0.03, 0.012, v) * (0.35 + 0.65 * Math.sin(Math.PI * clamp(i / NU + 0.08, 0, 1)));
          const a = turn - 1.25 * Math.pow(u, 0.9) - 0.28 * v * (1 - u) + (side * thick) / r;
          positions.push(Math.cos(a) * r, y, Math.sin(a) * r);
        }
      }
    }
    const row = NV + 1;
    const sheet = (NU + 1) * row;
    const quad = (a, b, c, d, flip) => (flip ? index.push(a, b, c, b, d, c) : index.push(a, c, b, b, c, d));
    for (let i = 0; i < NU; i++) {
      for (let j = 0; j < NV; j++) {
        const p = base + i * row + j;
        quad(p, p + row, p + 1, p + row + 1, false);
        quad(p + sheet, p + sheet + row, p + sheet + 1, p + sheet + row + 1, true);
      }
      const top = base + i * row + NV;
      quad(top, top + row, top + sheet, top + sheet + row, false);
    }
    for (const i of [0, NU]) {
      for (let j = 0; j < NV; j++) {
        const p = base + i * row + j;
        quad(p, p + 1, p + sheet, p + sheet + 1, i === NU);
      }
    }
  };
  for (let k = 0; k < 7; k++) {
    blade((k / 7) * TAU, 0);
    blade(((k + 0.5) / 7) * TAU, 0.36);
  }
  const blades = new THREE.BufferGeometry();
  blades.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  blades.setIndex(index);
  blades.computeVertexNormals();

  const profile = [[0.11, 1.34], [0.24, 1.34], [0.27, 1.31]];
  for (let i = 0; i <= 26; i++) profile.push(hub(i / 26));
  profile.push([1.37, 0.08], [1.37, 0], [0.11, 0], [0.11, 1.34]);
  const body = new THREE.LatheGeometry(profile.reverse().map(([x, y]) => new THREE.Vector2(x, y)), 120);
  return { blades, body };
}

const TURBO = /* glsl */ `
vec3 turbo(float x){
  x = clamp(x, 0.0, 1.0);
  vec4 v4 = vec4(1.0, x, x*x, x*x*x); vec2 v2 = v4.zw * v4.z;
  return vec3(
    dot(v4, vec4(0.13572138, 4.61539260, -42.66032258, 132.13108234)) + dot(v2, vec2(-152.94239396, 59.28637943)),
    dot(v4, vec4(0.09140261, 2.19418839, 4.84296658, -14.18503333)) + dot(v2, vec2(4.27729857, 2.82956604)),
    dot(v4, vec4(0.10667330, 12.64194608, -60.58204836, 110.36276771)) + dot(v2, vec2(-89.90310912, 27.34824973)));
}`;

/** Rotary table: a cast base with its drive, and a plate with a degree scale that turns on it. */
function rotaryTable() {
  const base = new Model();
  const cast = surf(0x3c434b, 0.1, 0.46, 0.7);
  base.put(turned([[0, 0], [1.42, 0], [1.42, 0.03], [1.36, 0.045], [1.36, 0.078], [0, 0.078]], 96), cast);
  for (let i = 0; i < 4; i++) {
    const a = (i + 0.5) * (TAU / 4);
    base.box(cast, 0.24, 0.035, 0.2, Math.cos(a) * 1.8, 0.018, Math.sin(a) * 1.8, 0.012).screw(Math.cos(a) * 1.84, 0.036, Math.sin(a) * 1.84, 'y', 0.03, S.steel);
  }
  // Worm drive with its motor, behind the plate on the right
  base.box(cast, 0.42, 0.24, 0.3, 1.36, 0.12, -1.36, 0.03).add(stepper(0.26, 0.32), 1.6, 0.15, -1.36, 0, 0, Math.PI / 2);
  base.hose(S.black, [[1.93, 0.15, -1.22], [2.02, 0.12, -1.1], [2.05, 0.03, -1.3], [2.02, 0.03, -1.5]], 0.02);
  // Fixed mark at the front to read the angle
  base.box(S.alu, 0.24, 0.13, 0.12, 0, 0.066, 1.81, 0.01).box(S.red, 0.008, 0.002, 0.1, 0, 0.132, 1.8, 0.0005);

  const turn = new THREE.Group();
  const top = new Model();
  top.put(turned([[0, 0.086], [1.7, 0.086], [1.72, 0.1], [1.72, 0.128], [1.71, 0.138], [1.49, 0.14], [1.485, 0.133], [1.462, 0.133], [1.457, 0.14], [0.6, 0.14], [0.595, 0.156], [0.12, 0.16], [0, 0.16]], 128), surf(0x9da3a8, 0.85, 0.42, 0.1, 0.5));
  for (let i = 0; i < 12; i++) top.put(turned([[0.03, 0], [0.03, 0.002], [0, 0.002]], 16), S.hole, Math.cos((i / 12) * TAU) * 1.415, 0.1395, Math.sin((i / 12) * TAU) * 1.415);
  turn.add(top.mesh());
  const scale = canvasTexture(2048, 2048, (c) => {
    c.clearRect(0, 0, 2048, 2048);
    c.translate(1024, 1024);
    c.fillStyle = '#0d1014';
    c.beginPath();
    c.arc(0, 0, 1022, 0, TAU);
    c.arc(0, 0, 900, 0, TAU, true);
    c.fill();
    c.fillStyle = '#f2f4f5';
    c.font = '600 34px "Archivo Variable", sans-serif';
    c.textAlign = 'center';
    for (let d = 0; d < 360; d++) {
      c.save();
      c.rotate((d / 180) * Math.PI);
      const long = d % 10 ? (d % 5 ? 26 : 38) : 52;
      c.fillRect(-2, -1018, d % 5 ? 3 : 5, long);
      if (d % 10 === 0) c.fillText(d, 0, -924);
      c.restore();
    }
  });
  const ring = mesh(new THREE.RingGeometry(1.5, 1.705, 128, 1), new THREE.MeshStandardMaterial({ map: scale, roughness: 0.42, metalness: 0.2 }), 0, 0.1405, 0);
  ring.rotation.x = -Math.PI / 2;
  ring.castShadow = false;
  turn.add(ring);
  return { base: base.mesh(), turn };
}

/** Pattern projector. It looks along +z; its light starts at the origin, inside the lens. */
function projector() {
  const m = new Model();
  const shell = surf(0xd3d8d9, 0, 0.4, 0.3);
  m.box(shell, 0.62, 0.38, 0.56, 0, 0, -0.29, 0.035).box(S.charcoal, 0.56, 0.32, 0.03, 0, 0, 0, 0.012).box(S.black, 0.626, 0.03, 0.566, 0, 0.09, -0.29, 0.006);
  for (const x of [-0.24, 0.24]) for (const y of [-0.13, 0.13]) m.screw(x, y, 0.015, 'z', 0.013);
  for (let i = 0; i < 9; i++) {
    for (const x of [-1, 1]) m.box(S.black, 0.004, 0.16, 0.02, x * 0.3105, -0.05, -0.5 + i * 0.045, 0.001);
    m.box(S.black, 0.3, 0.004, 0.02, 0, -0.1905, -0.5 + i * 0.045, 0.001);
  }
  const lens = surf(0x17191d, 0.4, 0.34, 0.15);
  m.put(turned([[0.17, 0], [0.17, 0.02], [0.142, 0.026], [0.142, 0.075], [0.156, 0.08], [0.156, 0.145], [0.142, 0.15], [0.142, 0.178], [0.128, 0.182], [0.112, 0.15]], 56), lens, 0, 0, 0.012, Math.PI / 2);
  for (let i = 0; i < 48; i++) m.put(new THREE.BoxGeometry(0.008, 0.055, 0.008).translate(0.157, 0, 0).applyMatrix4(new THREE.Matrix4().makeRotationY((i / 48) * TAU)), lens, 0, 0, 0.125, Math.PI / 2);
  m.put(turned([[0.143, 0], [0.145, 0.002], [0.145, 0.01], [0.143, 0.012]], 48), surf(0x2c55ff, 0.1, 0.35), 0, 0, 0.166, Math.PI / 2);
  m.glow(new THREE.SphereGeometry(0.009, 10, 8), 0x2bff9a, 2.6, 0.25, -0.06, 0.016);
  // Plugs on the back
  m.box(S.black, 0.16, 0.08, 0.05, -0.12, 0.02, -0.59, 0.008).put(turned([[0.032, 0], [0.032, 0.04], [0.024, 0.044], [0.024, 0.08], [0, 0.08]], 20), S.steel, 0.12, 0.02, -0.57, -Math.PI / 2);
  m.box(S.charcoal, 0.2, 0.02, 0.24, 0, 0.198, -0.3, 0.004);
  const g = m.mesh();
  const light = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 8, 0, TAU, 0, 0.62), light);
  glass.rotation.x = Math.PI / 2;
  glass.position.z = -0.012;
  g.add(glass);
  return { group: g, light };
}

export function createScan({ renderer, environment, small }) {
  const scene = new THREE.Scene();
  const dark = 0x0b0f15;
  scene.background = new THREE.Color(dark);
  scene.fog = new THREE.Fog(dark, 9, 21);
  scene.environment = environment;
  scene.environmentIntensity = 0.24;

  const wipe = new THREE.Plane(new THREE.Vector3(1, 0, 0), 10);
  const metal = surfaced(new THREE.MeshStandardMaterial({ roughness: 1, side: THREE.DoubleSide, clippingPlanes: [wipe], clipShadows: true }));
  const { base, turn: table } = rotaryTable();
  const { blades, body } = impellerGeometry();
  body.userData.ring = true;
  for (const m of [mesh(part(blades, surf(0xcfd3d6, 0.4, 0.4, 0.12)), metal), mesh(part(body, surf(0xcfd3d6, 0.4, 0.4, 0.12, 0.4)), metal)]) {
    m.position.y = 0.16;
    m.layers.enable(3);
    table.add(m);
  }
  scene.add(base, table);

  // Granite slab on a steel stand, in a dark booth ------------------------------------------
  const slab = granite(4.6, 0.34, 3.9);
  slab.position.y = -0.17;
  const FLOOR = -1.4;
  const stand = new Model();
  for (const x of [-1.9, 1.9]) {
    for (const z of [-1.55, 1.55]) {
      stand.box(S.charcoal, 0.16, 0.94, 0.16, x, -0.81, z, 0.014).box(S.charcoal, 0.26, 0.03, 0.26, x, -0.355, z, 0.006);
      const f = foot(new Model(), 0, 0, 0.12);
      stand.add(f, x, FLOOR, z);
    }
    stand.box(S.charcoal, 0.12, 0.12, 2.96, x, -0.98, 0, 0.012);
  }
  for (const z of [-1.55, 1.55]) stand.box(S.charcoal, 3.66, 0.12, 0.12, 0, -0.98, z, 0.012);
  const floor = mesh(new THREE.CircleGeometry(18, 64), new THREE.MeshStandardMaterial({ color: 0x1b2028, roughness: 0.6, metalness: 0 }), 0, FLOOR, 0);
  floor.rotation.x = -Math.PI / 2;
  // The booth's curtain hangs in folds.
  const cloth = new THREE.PlaneGeometry(26, 9, 240, 1);
  {
    const p = cloth.attributes.position;
    const r = seeded(4);
    const f = Array.from({ length: 3 }, () => [2.2 + r() * 5, r() * TAU, 0.05 + r() * 0.1]);
    for (let i = 0; i < p.count; i++) p.setZ(i, f.reduce((sum, [k, o, h]) => sum + Math.sin(p.getX(i) * k + o) * h, 0));
    cloth.computeVertexNormals();
  }
  const curtain = mesh(cloth, new THREE.MeshStandardMaterial({ color: 0x4a5668, roughness: 0.95 }), 0, FLOOR + 4.4, -4.8);

  // Portal that carries the projector on the left and the camera on the right ------------------
  const PROJ = new THREE.Vector3(-1.55, 2.9, 1.35);
  const CAM = new THREE.Vector3(1.4, 2.95, 1.35);
  const AIM = new THREE.Vector3(0, 0.55, 0);
  const ANGLE = 0.54;
  const TOP = 3.42;
  const frame = new Model();
  for (const x of [-2.08, 2.08]) {
    bar(frame, 0.14, TOP - 0.1, x, (TOP - 0.06) / 2, -1.6);
    bar(frame, 0.14, 3.02, x, TOP, -0.17, 'z');
    frame.box(S.alu, 0.3, 0.03, 0.3, x, 0.015, -1.6, 0.006).add(gusset, x, TOP - 0.07, -1.53, Math.PI, Math.PI / 2, 0);
    for (const dx of [-0.11, 0.11]) for (const dz of [-0.11, 0.11]) frame.screw(x + dx, 0.03, -1.6 + dz, 'y', 0.017);
  }
  bar(frame, 0.14, 4.02, 0, TOP, 1.27, 'x');
  bar(frame, 0.14, 4.02, 0, TOP, -1.6, 'x');
  // Holders: a clamp on the crossbar and a plate down to each device
  const holder = (x, y, z) => {
    const p = plate(roundShape(0.16, TOP - y + 0.1, 0.03), 0.03, 0.004, 3);
    frame.put(p, S.charcoal, x, (TOP + y) / 2, 1.355).rod(S.steel, 0.045, Math.abs(z - 1.355) + 0.12, x, y + 0.02, (z + 1.355) / 2, 'z', 20);
    for (const k of [-0.045, 0.045]) frame.screw(x + k, TOP, 1.37, 'z', 0.014, S.steel);
  };
  holder(-1.32, 3.22, 1.4);
  holder(1.52, 3.36, 1.46);
  frame.conduit(S.black, [[-1.86, 3.38, 1.6], [-1.95, 3.52, 1.5], [-1.84, 3.53, 1.3], [-1.4, 3.515, 1.25], [0, 3.515, 1.26], [1.6, 3.515, 1.25], [2.04, 3.52, 1.1], [2.07, 3.515, 0], [2.06, 3.515, -1.3], [2.12, 3.46, -1.7], [2.1, 3.1, -1.71], [2.1, 0.2, -1.71]], 0.03, 0.03);
  frame.hose(surf(0xd06a1c, 0, 0.4), [[1.62, 3.6, 1.62], [1.7, 3.66, 1.5], [1.82, 3.54, 1.3], [2.0, 3.52, 1.05], [2.0, 3.51, -1.2]], 0.014, 60);
  for (const x of [-1.2, -0.3, 0.6, 1.4]) frame.box(S.black, 0.012, 0.074, 0.074, x, 3.512, 1.255, 0.004);
  const device = (group, at) => {
    group.position.copy(at);
    group.lookAt(AIM);
    scene.add(group);
  };
  const lampBox = projector();
  const lamp = lampBox.light;
  device(lampBox.group, PROJ);
  device(new Model().add(visionCamera({ accent: 0x2c55ff }), 0, 0, 0, -Math.PI / 2, Math.PI, 0).scale(1.08).mesh(), CAM);

  // Dot plate that calibrates the camera against the projector
  const dots = canvasTexture(512, 400, (c) => {
    c.fillStyle = '#0b0c0e';
    c.fillRect(0, 0, 512, 400);
    c.fillStyle = '#f4f5f5';
    for (let i = 0; i < 11; i++) for (let k = 0; k < 8; k++) {
      c.beginPath();
      c.arc(56 + i * 40, 60 + k * 40, (i === 5 && k === 3) || (i === 7 && k === 3) || (i === 5 && k === 5) ? 15 : 9.5, 0, TAU);
      c.fill();
    }
  });
  const target = new THREE.Group();
  target.add(new Model().box(S.alu, 0.72, 0.57, 0.02, 0, 0.3, 0, 0.004).box(S.black, 0.1, 0.24, 0.02, 0, 0.12, -0.1, 0.004).mesh());
  target.add(mesh(new THREE.PlaneGeometry(0.69, 0.54), new THREE.MeshStandardMaterial({ map: dots, roughness: 0.6 }), 0, 0.3, 0.011));
  target.rotation.set(-0.32, 0.25, 0, 'YXZ');
  target.position.set(-1.72, 0, -1.25);
  scene.add(slab, stand.mesh(), floor, curtain, frame.mesh(), target);

  // The projector: a spotlight that throws a 1-D stripe texture.
  const POWER = 74;
  const STRIPES = 1024;
  const pattern = new THREE.DataTexture(new Uint8Array(STRIPES * 4), STRIPES, 1);
  pattern.colorSpace = THREE.SRGBColorSpace;
  pattern.magFilter = pattern.minFilter = THREE.LinearFilter;
  const beam = new THREE.SpotLight(0xffffff, POWER, 12, ANGLE, 0.06, 1.7);
  beam.position.copy(PROJ);
  beam.target.position.copy(AIM);
  beam.castShadow = true;
  beam.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  beam.shadow.camera.near = 0.9;
  beam.shadow.bias = -0.0004;
  beam.shadow.normalBias = 0.012;
  beam.map = pattern;
  scene.add(beam, beam.target);

  const rim = new THREE.DirectionalLight(0x7d9cff, 0.9);
  rim.position.set(3.5, 3, -5);
  const soft = new THREE.DirectionalLight(0xffe2c4, 0.42);
  soft.position.set(4.5, 4, 6);
  scene.add(rim, soft);

  // Visible light shaft, faded towards the table.
  const span = PROJ.distanceTo(AIM);
  const shaft = new THREE.Mesh(
    new THREE.ConeGeometry(Math.tan(ANGLE) * span, span, 48, 1, true).translate(0, -span / 2, 0).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      uniforms: { uPower: { value: 1 } },
      vertexShader: 'varying float vZ; varying vec3 vN, vE; void main(){ vZ = position.z; vec4 e = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vE = -e.xyz; gl_Position = projectionMatrix * e; }',
      // Thin at the outline, so the beam has soft edges.
      fragmentShader: `uniform float uPower; varying float vZ; varying vec3 vN, vE; void main(){ float d = clamp(vZ / ${span.toFixed(2)}, 0.0, 1.0); float f = abs(dot(normalize(vN), normalize(vE))); gl_FragColor = vec4(vec3(0.42, 0.55, 1.0), 0.16 * uPower * pow(1.0 - d, 1.5) * f * f); }`,
    }),
  );
  shaft.position.copy(PROJ);
  shaft.lookAt(AIM);
  scene.add(shaft);

  // The scan camera writes the position it sees at each pixel into a texture.
  const N = small ? 230 : 380;
  const scanCam = new THREE.PerspectiveCamera(56, 1, 0.5, 9);
  scanCam.position.copy(CAM);
  scanCam.lookAt(AIM.x, 0.62, AIM.z);
  scanCam.layers.set(3);
  scanCam.updateMatrixWorld();
  const cloudTarget = new THREE.WebGLRenderTarget(N, N, {
    type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter,
  });
  const toTable = new THREE.Matrix4();
  const writePosition = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { uTable: { value: toTable } },
    vertexShader: 'uniform mat4 uTable; varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = (uTable * w).xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'varying vec3 vP; void main(){ gl_FragColor = vec4(vP, 1.0); }',
  });
  const refs = new Float32Array(N * N * 3);
  for (let i = 0; i < N * N; i++) refs.set([((i % N) + 0.5) / N, (Math.floor(i / N) + 0.5) / N, Math.random()], i * 3);
  const cloudGeometry = new THREE.BufferGeometry();
  cloudGeometry.setAttribute('position', new THREE.BufferAttribute(refs, 3));
  const cloudMaterial = new THREE.ShaderMaterial({
    uniforms: { tPos: { value: cloudTarget.texture }, uWipe: { value: -10 }, uSize: { value: 1 }, uTime: { value: 0 } },
    vertexShader: /* glsl */ `
      uniform sampler2D tPos; uniform float uWipe, uSize, uTime;
      varying vec3 vColor;
      ${TURBO}
      void main(){
        vec4 p = texture2D(tPos, position.xy);
        vec4 w = modelMatrix * vec4(p.xyz, 1.0);
        float behind = uWipe - w.x;
        if (p.a < 0.5 || behind < 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
        float fresh = exp(-behind * 7.0);
        w.xyz += fresh * vec3(0.10 * position.z, 0.32 * position.z * position.z, 0.0);
        vec4 view = viewMatrix * w;
        vColor = mix(turbo(0.08 + 0.84 * (p.y - 0.16) / 1.34), vec3(1.0), fresh * 0.85);
        gl_Position = projectionMatrix * view;
        gl_PointSize = uSize * (1.0 + fresh * 1.3) / -view.z;
      }`,
    fragmentShader: 'varying vec3 vColor; void main(){ vec2 d = gl_PointCoord - 0.5; if (dot(d, d) > 0.25) discard; gl_FragColor = vec4(vColor, 1.0); }',
  });
  const cloud = new THREE.Points(cloudGeometry, cloudMaterial);
  cloud.frustumCulled = false;
  table.add(cloud);

  let shown = '';
  function project(kind, k) {
    const key = kind + k;
    if (key === shown) return;
    shown = key;
    const data = pattern.image.data;
    for (let i = 0; i < STRIPES; i++) {
      const u = i / STRIPES;
      let v = 1;
      if (kind === 'code') v = Math.floor(u * 2 ** (k + 2) + 0.5) % 2 ? 1 : 0.02; // coarse to fine
      if (kind === 'phase') v = 0.5 + 0.5 * Math.cos(u * TAU * 34 + (k * TAU) / 4); // four shifts
      data[i * 4] = 255 * v * 0.74;
      data[i * 4 + 1] = 255 * v * 0.84;
      data[i * 4 + 2] = 255 * v;
      data[i * 4 + 3] = 255;
    }
    pattern.needsUpdate = true;
  }

  function capture() {
    table.updateMatrixWorld(true);
    toTable.copy(table.matrixWorld).invert();
    const keep = { target: renderer.getRenderTarget(), shadows: renderer.shadowMap.autoUpdate, bg: scene.background };
    const clear = new THREE.Color();
    renderer.getClearColor(clear);
    const alpha = renderer.getClearAlpha();
    renderer.shadowMap.autoUpdate = false;
    scene.background = null;
    scene.overrideMaterial = writePosition;
    renderer.setClearColor(0x000000, 0);
    renderer.setRenderTarget(cloudTarget);
    renderer.clear();
    renderer.render(scene, scanCam);
    renderer.setRenderTarget(keep.target);
    renderer.setClearColor(clear, alpha);
    renderer.shadowMap.autoUpdate = keep.shadows;
    scene.overrideMaterial = null;
    scene.background = keep.bg;
  }

  const codes = 6;
  const phases = 8;
  const scanTime = (codes + phases) * STEP;
  let clock = scanTime + 1.55;
  let captured = false;
  const EDGE = 1.75;
  const speed = new Spring(0, 2.6);

  function update(dt) {
    clock += dt;
    if (clock >= CYCLE) {
      clock -= CYCLE;
      captured = false;
    }
    const t = clock;
    let x = -EDGE;
    if (t < scanTime) {
      const k = Math.floor(t / STEP);
      if (k < codes) project('code', k);
      else project('phase', (k - codes) % 4);
    } else {
      if (!captured) {
        capture();
        captured = true;
      }
      project('phase', Math.floor(t * 2.5) % 4);
      const s = t - scanTime;
      // Out slowly (pausing half-way so both states can be compared), then back.
      const out = 0.56 * smooth(s / 2.2) + 0.44 * smooth((s - 3.4) / 1.5);
      const back = smooth((t - (CYCLE - 1.7)) / 1.6);
      x = lerp(-EDGE, EDGE, out * (1 - back));
    }
    // Turn the table while the cloud is shown; it is at rest again before the next scan.
    table.rotation.y += speed.step(dt, t > scanTime + 0.5 && t < CYCLE - 2.2 ? 0.3 : 0) * dt;
    const flash = Math.exp(-Math.pow((t - scanTime) * 5, 2));
    beam.intensity = POWER * (1 + flash * 1.4);
    shaft.material.uniforms.uPower.value = 1 + flash * 2;
    lamp.color.setRGB(2.6 + flash * 5, 3.1 + flash * 5, 4.2 + flash * 5);
    wipe.constant = -x;
    cloudMaterial.uniforms.uWipe.value = x <= -EDGE + 0.001 ? -10 : x;
    cloudMaterial.uniforms.uTime.value += dt;
  }

  return {
    scene,
    update,
    setPointScale(heightPx) {
      cloudMaterial.uniforms.uSize.value = heightPx * (small ? 0.021 : 0.0135);
    },
    /** Where the view dives to at the end. */
  };
}
