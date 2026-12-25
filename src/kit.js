import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => {
  t = clamp(t);
  return t * t * t * (t * (t * 6 - 15) + 10);
};
export const damp = (a, b, rate, dt) => lerp(a, b, 1 - Math.exp(-rate * dt));

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const COLORS = {
  hall: 0xd5dbdd,
  dusk: 0x10141b,
  floor: 0x9ea7ac,
  steel: 0xb9bfc3,
  dark: 0x262b31,
  paint: 0xeceeec,
  blue: 0x2c55ff,
  orange: 0xf0641e,
  yellow: 0xf3b61f,
  ok: 0x17a566,
  ng: 0xe5402c,
};

export const mats = {
  steel: new THREE.MeshStandardMaterial({ color: COLORS.steel, metalness: 0.92, roughness: 0.34 }),
  alu: new THREE.MeshStandardMaterial({ color: 0xc6cbce, metalness: 0.7, roughness: 0.42 }),
  dark: new THREE.MeshStandardMaterial({ color: COLORS.dark, metalness: 0.25, roughness: 0.55 }),
  paint: new THREE.MeshStandardMaterial({ color: COLORS.paint, metalness: 0.02, roughness: 0.48 }),
  blue: new THREE.MeshStandardMaterial({ color: COLORS.blue, metalness: 0.1, roughness: 0.42 }),
  yellow: new THREE.MeshStandardMaterial({ color: COLORS.yellow, metalness: 0.02, roughness: 0.55 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x0a0d14, metalness: 0.6, roughness: 0.08 }),
  // Merged models carry their colours in the vertices.
  tinted: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.12, roughness: 0.46 }),
  tintedMetal: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.85, roughness: 0.32 }),
};

export function mesh(geometry, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export const box = (w, h, d, material, x, y, z, r = 0.02) =>
  mesh(r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)) : new THREE.BoxGeometry(w, h, d), material, x, y, z);

export const cyl = (r, h, material, x, y, z, r2 = r, seg = 40) =>
  mesh(new THREE.CylinderGeometry(r2, r, h, seg), material, x, y, z);

/** Give a geometry one vertex colour and move it into place, ready to merge. */
export function part(geometry, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
  g.deleteAttribute('uv');
  if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  g.translate(x, y, z);
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) colors.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return g;
}
export const merge = (parts) => mergeGeometries(parts, false);
export const rbox = (w, h, d, r = 0.02) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const rod = (r, h, seg = 32, r2 = r) => new THREE.CylinderGeometry(r2, r, h, seg);

export function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** The machined flange used on the belt and in the robot cell. */
export function flangeGeometry({ radius = 0.34, bolts = 6, chip = false } = {}) {
  const s = new THREE.Shape();
  if (chip) {
    const a = 0.3;
    s.absarc(0, 0, radius, a, TAU - a, false);
    s.lineTo(radius * 0.8, -radius * 0.16);
    s.lineTo(radius * 0.73, radius * 0.05);
    s.lineTo(radius * 0.84, radius * 0.2);
    s.closePath();
  } else {
    s.absarc(0, 0, radius, 0, TAU, false);
  }
  const hole = (x, y, r) => {
    const p = new THREE.Path();
    p.absarc(x, y, r, 0, TAU, true);
    s.holes.push(p);
  };
  hole(0, 0, radius * 0.32);
  for (let i = 0; i < bolts; i++) {
    const a = (i / 6) * TAU + TAU / 12;
    hole(Math.cos(a) * radius * 0.7, Math.sin(a) * radius * 0.7, radius * 0.125);
  }
  const bevel = 0.01;
  const opts = { bevelEnabled: true, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 40 };
  const plate = new THREE.ExtrudeGeometry(s, { ...opts, depth: 0.07 });
  const collar = new THREE.Shape();
  collar.absarc(0, 0, radius * 0.47, 0, TAU, false);
  const bore = new THREE.Path();
  bore.absarc(0, 0, radius * 0.32, 0, TAU, true);
  collar.holes.push(bore);
  const ring = new THREE.ExtrudeGeometry(collar, { ...opts, depth: 0.15 });
  const g = mergeGeometries([plate, ring], false);
  g.rotateX(-Math.PI / 2);
  g.translate(0, bevel, 0);
  return g;
}

/** Run `fn` with the renderer aimed at an off-screen target, then put everything back. */
export function offscreen(renderer, scene, target, fn) {
  const keep = {
    target: renderer.getRenderTarget(),
    background: scene.background,
    override: scene.overrideMaterial,
    env: scene.environmentIntensity,
    shadows: renderer.shadowMap.autoUpdate,
    tone: renderer.toneMapping,
  };
  renderer.shadowMap.autoUpdate = false;
  renderer.setRenderTarget(target);
  fn();
  renderer.setRenderTarget(keep.target);
  renderer.shadowMap.autoUpdate = keep.shadows;
  renderer.toneMapping = keep.tone;
  scene.background = keep.background;
  scene.overrideMaterial = keep.override;
  scene.environmentIntensity = keep.env;
}
