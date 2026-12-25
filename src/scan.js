// Hero: an impeller under a structured-light scanner. A projector throws stripe
// patterns, a camera watches, and the point cloud keeps only what that camera saw.
import * as THREE from 'three';
import { TAU, clamp, smooth, lerp, mats, mesh, box, cyl } from './kit.js';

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

export function createScan({ renderer, environment, small }) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0c1017);
  scene.fog = new THREE.Fog(0x0c1017, 8, 17);
  scene.environment = environment;
  scene.environmentIntensity = 0.16;

  const wipe = new THREE.Plane(new THREE.Vector3(1, 0, 0), 10);
  const metal = new THREE.MeshStandardMaterial({
    color: 0xc4c8cc, metalness: 0.35, roughness: 0.5, side: THREE.DoubleSide,
    clippingPlanes: [wipe], clipShadows: true,
  });

  const table = new THREE.Group();
  const { blades, body } = impellerGeometry();
  const solid = [mesh(blades, metal), mesh(body, metal)];
  solid.forEach((m) => {
    m.position.y = 0.16;
    m.layers.enable(3);
    table.add(m);
  });
  const plate = new THREE.MeshStandardMaterial({ color: 0x30363f, metalness: 0.3, roughness: 0.6 });
  table.add(cyl(1.72, 0.14, plate, 0, 0.07, 0, 1.72, 96));
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * TAU;
    const tick = box(i % 3 ? 0.05 : 0.11, 0.006, 0.012, mats.paint, Math.cos(a) * 1.6, 0.143, Math.sin(a) * 1.6, 0);
    tick.rotation.y = -a;
    table.add(tick);
  }
  scene.add(table);

  const floor = mesh(new THREE.CircleGeometry(16, 64), new THREE.MeshStandardMaterial({ color: 0x1c222b, roughness: 0.75, metalness: 0.1 }));
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  // Scanner head: projector on the left, camera on the right, one crossbar.
  const PROJ = new THREE.Vector3(-1.75, 3.55, 1.5);
  const CAM = new THREE.Vector3(1.55, 3.55, 1.5);
  const AIM = new THREE.Vector3(0, 0.55, 0);
  const head = new THREE.Group();
  head.add(box(4.6, 0.13, 0.13, mats.alu, -0.1, 3.9, 1.38));
  for (const x of [-0.95, 0.75]) head.add(box(0.13, 3.2, 0.13, mats.alu, x, 5.55, 1.38)); // hangs from above
  const device = (at, w, lens, tint) => {
    const g = new THREE.Group();
    g.add(box(w, 0.34, 0.5, mats.dark, 0, 0, -0.18, 0.05));
    const barrel = cyl(lens, 0.22, mats.dark, 0, 0, 0.16);
    barrel.rotation.x = Math.PI / 2;
    const glass = mesh(new THREE.CircleGeometry(lens * 0.78, 32), new THREE.MeshBasicMaterial({ color: tint }), 0, 0, 0.275);
    g.add(barrel, glass);
    g.position.copy(at);
    g.lookAt(AIM);
    head.add(g);
    return glass;
  };
  const lamp = device(PROJ, 0.52, 0.12, 0xffffff);
  device(CAM, 0.3, 0.1, 0x27406e);
  scene.add(head);

  // The projector: a spotlight that throws a 1-D stripe texture.
  const STRIPES = 1024;
  const pattern = new THREE.DataTexture(new Uint8Array(STRIPES * 4), STRIPES, 1);
  pattern.colorSpace = THREE.SRGBColorSpace;
  pattern.magFilter = pattern.minFilter = THREE.LinearFilter;
  const beam = new THREE.SpotLight(0xffffff, 95, 12, 0.46, 0.06, 1.7);
  beam.position.copy(PROJ);
  beam.target.position.copy(AIM);
  beam.castShadow = true;
  beam.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  beam.shadow.camera.near = 1.2;
  beam.shadow.bias = -0.0004;
  beam.shadow.normalBias = 0.012;
  beam.map = pattern;
  scene.add(beam, beam.target);

  const rim = new THREE.DirectionalLight(0x7d9cff, 0.85);
  rim.position.set(3.5, 3, -5);
  scene.add(rim);

  // Visible light shaft, faded towards the table.
  const span = PROJ.distanceTo(AIM);
  const shaft = new THREE.Mesh(
    new THREE.ConeGeometry(Math.tan(0.46) * span, span, 48, 1, true).translate(0, -span / 2, 0).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      uniforms: { uPower: { value: 1 } },
      vertexShader: 'varying float vZ; void main(){ vZ = position.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform float uPower; varying float vZ; void main(){ float d = clamp(vZ / ${span.toFixed(2)}, 0.0, 1.0); gl_FragColor = vec4(vec3(0.42, 0.55, 1.0), 0.085 * uPower * pow(1.0 - d, 1.6)); }`,
    }),
  );
  shaft.position.copy(PROJ);
  shaft.lookAt(AIM);
  scene.add(shaft);

  // The scan camera writes the position it sees at each pixel into a texture.
  const N = small ? 230 : 380;
  const scanCam = new THREE.PerspectiveCamera(48, 1, 0.5, 9);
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
      table.rotation.y += dt * 0.16;
    }
    const flash = Math.exp(-Math.pow((t - scanTime) * 5, 2));
    beam.intensity = 95 * (1 + flash * 1.4);
    shaft.material.uniforms.uPower.value = 1 + flash * 2;
    lamp.material.color.setScalar(0.85 + flash);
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
    lens: PROJ,
  };
}
