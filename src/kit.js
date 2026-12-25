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

/** A value that follows its target with weight: it speeds up and slows down, and never overshoots. */
export class Spring {
  constructor(value = 0, rate = 8) {
    this.value = this.target = value;
    this.speed = 0;
    this.rate = rate;
  }
  set(value) {
    this.value = this.target = value;
    this.speed = 0;
    return value;
  }
  step(dt, target = this.target) {
    this.target = target;
    const w = this.rate;
    const e = Math.exp(-w * dt);
    const off = this.value - target;
    const k = this.speed + w * off;
    this.value = target + (off + k * dt) * e;
    this.speed = (this.speed - w * k * dt) * e;
    return this.value;
  }
}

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
  steel: 0xb9bfc3,
  dark: 0x262b31,
  paint: 0xeceeec,
  blue: 0x2c55ff,
  orange: 0xf0641e,
  yellow: 0xf3b61f,
  ok: 0x17a566,
  ng: 0xe5402c,
};

// Surfaces -------------------------------------------------------------------------
// A merged model carries what each piece is made of in its vertices: colour, how metallic and how rough it
// is, how grainy (powder coat, casting) and how strongly brushed. One shader draws them all.

export const surf = (color, metal = 0, rough = 0.45, grain = 0.3, brush = 0) => ({ color: new THREE.Color(color), metal, rough, grain, brush });
export const S = {
  steel: surf(0xc6cacd, 1, 0.3, 0.04, 0.55),
  chrome: surf(0xdcdfe1, 1, 0.13, 0, 0.12),
  alu: surf(0xc4c8cb, 1, 0.42, 0.3, 0.2),
  iron: surf(0x767c81, 0.9, 0.5, 0.75, 0),
  brass: surf(0xc9a14a, 1, 0.3, 0.05, 0.3),
  copper: surf(0xc77b52, 1, 0.34, 0.1, 0.2),
  screw: surf(0x2b2e32, 0.85, 0.42, 0.1, 0.1),
  black: surf(0x191b1f, 0, 0.42, 0.5),
  charcoal: surf(0x33383e, 0.05, 0.46, 0.5),
  rubber: surf(0x1a1b1d, 0, 0.88, 0.7),
  white: surf(0xe8eaea, 0, 0.36, 0.45),
  grey: surf(0x9aa2a7, 0, 0.42, 0.45),
  slate: surf(0x59636b, 0, 0.44, 0.45),
  blue: surf(0x1f46d8, 0, 0.36, 0.4),
  yellow: surf(0xf0ae12, 0, 0.42, 0.45),
  red: surf(0xd2281b, 0, 0.34, 0.2),
  green: surf(0x12925a, 0, 0.36, 0.3),
  hole: surf(0x050607, 0, 0.95, 0),
};
export const tone = (s, color) => ({ ...s, color: new THREE.Color(color) });

/** Fine structure shared by all surfaces. Red, green: bumps. Blue: brush marks. Alpha: smudges. */
function grainTexture() {
  const N = 512;
  const random = seeded(7);
  const layer = (...octaves) => {
    const out = new Float32Array(N * N);
    for (const [fx, fy, gain] of octaves) {
      const cells = Float32Array.from({ length: fx * fy }, () => (random() - 0.5) * gain);
      const at = new Uint16Array(N * 2);
      const mix = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const t = (i / N) * fx;
        at[i * 2] = t;
        at[i * 2 + 1] = (at[i * 2] + 1) % fx;
        const u = t - at[i * 2];
        mix[i] = u * u * (3 - 2 * u);
      }
      const row = new Float32Array(fx);
      for (let y = 0; y < N; y++) {
        const t = (y / N) * fy;
        const a = Math.floor(t);
        const b = (a + 1) % fy;
        const u = t - a;
        const k = u * u * (3 - 2 * u);
        for (let c = 0; c < fx; c++) row[c] = cells[a * fx + c] * (1 - k) + cells[b * fx + c] * k;
        for (let x = 0; x < N; x++) out[y * N + x] += row[at[x * 2]] * (1 - mix[x]) + row[at[x * 2 + 1]] * mix[x];
      }
    }
    return out;
  };
  const bumps = layer([37, 37, 0.7], [89, 89, 0.55], [181, 181, 0.4], [256, 256, 0.22]);
  const marks = layer([2, 96, 1], [5, 220, 1], [11, 256, 0.6]);
  const cloud = layer([3, 3, 1], [7, 7, 0.6], [17, 17, 0.4], [43, 43, 0.25], [128, 128, 0.3]);
  const data = new Uint8Array(N * N * 4);
  const byte = (v) => clamp(127.5 + v * 127.5, 0, 255);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const i = y * N + x;
      const up = ((y + 1) % N) * N + x;
      data[i * 4] = byte((bumps[y * N + ((x + 1) % N)] - bumps[i]) * 5);
      data[i * 4 + 1] = byte((bumps[up] - bumps[i]) * 5);
      data[i * 4 + 2] = byte((marks[up] - marks[i]) * 1.6);
      data[i * 4 + 3] = byte(cloud[i] * 1.1);
    }
  const t = new THREE.DataTexture(data, N, N);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}
let grainMap;
export const grain = () => (grainMap ??= { value: grainTexture() });
export const GRAIN = 0.4; // textures per unit

/** GLSL: tilt a normal by the bumps of a texture laid out along `at`. */
export const TILT = /* glsl */ `
vec3 tilt(vec3 n, vec3 eye, vec2 at, vec2 by) {
  vec3 a = dFdx(eye), b = dFdy(eye);
  vec2 s = dFdx(at), t = dFdy(at);
  vec3 u = cross(b, n), v = cross(n, a);
  vec3 T = u * s.x + v * t.x, B = u * s.y + v * t.y;
  float most = max(dot(T, T), dot(B, B));
  if (most == 0.0) return n;
  float k = inversesqrt(most);
  return normalize(n - (T * by.x + B * by.y) * k * faceSign);
}`;

export function surfaced(material) {
  material.vertexColors = true;
  material.onBeforeCompile = (s) => {
    s.uniforms.grainMap = grain();
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 surf;\nattribute vec2 lay;\nvarying vec4 vSurf;\nvarying vec2 vLay;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSurf = surf;\nvLay = lay;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform sampler2D grainMap;\nvarying vec4 vSurf;\nvarying vec2 vLay;\n#define faceSign (gl_FrontFacing ? 1.0 : -1.0)\n${TILT}`)
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec4 fine = texture2D(grainMap, vLay);
        float smudge = texture2D(grainMap, vLay * 0.19 + 0.37).a - 0.5;
        diffuseColor.rgb *= 1.0 + smudge * mix(0.14, 0.2, vSurf.x) + (fine.a - 0.5) * 0.05;`,
      )
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(roughness * (vSurf.y + smudge * 0.22 * (0.4 + vSurf.y) + (fine.b - 0.5) * vSurf.w * 0.3), 0.05, 1.0);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vSurf.x;')
      .replace(
        '#include <normal_fragment_maps>',
        'normal = tilt(normal, -vViewPosition, vLay, (fine.rg - 0.5) * vSurf.z * vSurf.z * 0.32 + vec2(0.0, (fine.b - 0.5) * vSurf.w * 0.5));',
      );
  };
  return material;
}

export const mats = {
  surface: surfaced(new THREE.MeshStandardMaterial({ roughness: 1 })),
  // Lacquered: a clear, smooth coat over the paint.
  coated: surfaced(new THREE.MeshPhysicalMaterial({ roughness: 1, clearcoat: 0.6, clearcoatRoughness: 0.1 })),
  glass: new THREE.MeshPhysicalMaterial({ color: 0x0a0d14, metalness: 0, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.03 }),
  lamp: new THREE.MeshBasicMaterial({ vertexColors: true }),
};

export function mesh(geometry, material = mats.surface, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

let nth = 0;
/** Lay the grain on a piece: along its longest side, or in rings on round pieces. */
function layGrain(g, ring) {
  const p = g.attributes.position;
  g.computeBoundingBox();
  const size = g.boundingBox.getSize(new THREE.Vector3()).toArray();
  const long = size.indexOf(Math.max(...size));
  const out = new Float32Array(p.count * 2);
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const du = (nth * 0.618) % 1;
  const dv = (nth++ * 0.414) % 1;
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i);
    b.fromBufferAttribute(p, i + 1).sub(a);
    c.fromBufferAttribute(p, i + 2).sub(a);
    b.cross(c);
    const n = [Math.abs(b.x), Math.abs(b.y), Math.abs(b.z)];
    const face = n[1] >= n[0] && n[1] >= n[2] ? 1 : n[0] >= n[2] ? 0 : 2;
    let [u, v] = face === 0 ? [2, 1] : face === 1 ? [0, 2] : [0, 1];
    if (!ring && v === long) [u, v] = [v, u];
    for (let k = i; k < i + 3; k++) {
      const q = [p.getX(k), p.getY(k), p.getZ(k)];
      out[k * 2] = q[u] * GRAIN + du;
      out[k * 2 + 1] = (ring && face === 1 ? Math.hypot(q[0], q[2]) : q[v]) * GRAIN + dv;
    }
  }
  g.setAttribute('lay', new THREE.BufferAttribute(out, 2));
}

/** Give a geometry its surface and move it into place, ready to merge. */
export function part(geometry, surface, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const s = typeof surface === 'number' ? surf(surface) : surface;
  const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
  for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
  layGrain(g, geometry.userData.ring);
  if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  g.translate(x, y, z);
  const n = g.attributes.position.count;
  const colors = new Float32Array(n * 3);
  const about = new Uint8Array(n * 4);
  const { r, g: green, b } = s.color;
  const [m, o, k, w] = [s.metal, s.rough, s.grain, s.brush].map((v) => Math.round(clamp(v) * 255));
  for (let i = 0; i < n; i++) {
    colors[i * 3] = r;
    colors[i * 3 + 1] = green;
    colors[i * 3 + 2] = b;
    about[i * 4] = m;
    about[i * 4 + 1] = o;
    about[i * 4 + 2] = k;
    about[i * 4 + 3] = w;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.setAttribute('surf', new THREE.BufferAttribute(about, 4, true));
  return g;
}
export const merge = (parts) => mergeGeometries(parts, false);

/** A model made of many pieces and drawn as one, plus its lamps and its glass. */
export class Model {
  parts = [];
  lamps = [];
  panes = [];
  put(geometry, surface, x, y, z, rx, ry, rz) {
    this.parts.push(part(geometry, surface, x, y, z, rx, ry, rz));
    return this;
  }
  /** A piece that shines by itself. */
  glow(geometry, color, power, x, y, z, rx, ry, rz) {
    const s = surf(color);
    s.color.multiplyScalar(power);
    this.lamps.push(part(geometry, s, x, y, z, rx, ry, rz));
    return this;
  }
  pane(geometry, x, y, z, rx, ry, rz) {
    this.panes.push(part(geometry, S.hole, x, y, z, rx, ry, rz));
    return this;
  }
  box(surface, w, h, d, x, y, z, r = 0.012) {
    return this.put(bevelBox(w, h, d, r), surface, x, y, z);
  }
  /** A round bar with its middle at x, y, z. */
  rod(surface, r, length, x, y, z, axis = 'y', seg = 24, r2 = r) {
    return this.put(rod(r, length, seg, r2), surface, x, y, z, axis === 'z' ? Math.PI / 2 : 0, 0, axis === 'x' ? -Math.PI / 2 : 0);
  }
  /** Socket screw with its head standing on x, y, z and pointing along `axis` ('y', '-y', 'x' ...). */
  screw(x, y, z, axis = 'y', r = 0.022, surface = S.screw) {
    const [rx, rz] = { y: [0, 0], '-y': [Math.PI, 0], x: [0, -Math.PI / 2], '-x': [0, Math.PI / 2], z: [Math.PI / 2, 0], '-z': [-Math.PI / 2, 0] }[axis];
    this.put(screwHead(r), surface, x, y, z, rx, 0, rz);
    return this.put(screwSocket(r), S.hole, x, y, z, rx, 0, rz);
  }
  hose(surface, points, r = 0.02, seg = points.length * 7) {
    return this.put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), seg, r, 9), surface);
  }
  /** Corrugated conduit through the given points. */
  conduit(surface, points, r = 0.03, pitch = 0.028) {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    const rings = Math.max(4, Math.round(curve.getLength() / pitch) * 2);
    const g = new THREE.TubeGeometry(curve, rings, r, 12);
    const p = g.attributes.position;
    const c = new THREE.Vector3();
    const v = new THREE.Vector3();
    for (let i = 0; i <= rings; i += 2) {
      curve.getPointAt(i / rings, c);
      for (let k = i * 13; k < i * 13 + 13; k++) {
        v.fromBufferAttribute(p, k).lerp(c, 0.17);
        p.setXYZ(k, v.x, v.y, v.z);
      }
    }
    g.computeVertexNormals();
    return this.put(g, surface);
  }
  /** Make everything put so far bigger or smaller. */
  scale(k) {
    for (const list of [this.parts, this.lamps, this.panes]) for (const g of list) g.scale(k, k, k);
    return this;
  }
  add(other, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z);
    for (const list of ['parts', 'lamps', 'panes']) for (const g of other[list]) this[list].push(g.clone().applyMatrix4(m));
    return this;
  }
  get geometry() {
    return merge(this.parts);
  }
  mesh(material = mats.surface) {
    const all = mesh(this.geometry, material);
    for (const [list, m] of [[this.lamps, mats.lamp], [this.panes, mats.glass]]) {
      if (!list.length) continue;
      const extra = mesh(merge(list), m);
      extra.castShadow = false;
      all.add(extra);
    }
    return all;
  }
}

/** A loose part that falls, bounces a little and comes to rest. */
export class Fall {
  v = new THREE.Vector3();
  spin = new THREE.Vector3();
  to = new THREE.Vector3();
  turn = new THREE.Quaternion();
  hit = false;
  step(object, dt) {
    const p = object.position;
    this.v.y -= 9.8 * dt;
    p.addScaledVector(this.v, dt);
    const w = this.spin.length();
    if (w > 1e-4) object.quaternion.premultiply(Q.setFromAxisAngle(V.copy(this.spin).divideScalar(w), w * dt));
    if (p.y < this.to.y && this.v.y < 0) {
      p.y = this.to.y;
      this.v.multiplyScalar(0.45);
      this.v.y *= this.v.y < -0.6 ? -0.6 : 0;
      this.spin.multiplyScalar(0.3);
      this.hit = true;
    }
    if (!this.hit) return false;
    p.x = damp(p.x, this.to.x, 9, dt);
    p.z = damp(p.z, this.to.z, 9, dt);
    object.quaternion.slerp(this.turn, 1 - Math.exp(-13 * dt));
    return !this.v.y && object.quaternion.angleTo(this.turn) < 0.01;
  }
}
const V = new THREE.Vector3();
const Q = new THREE.Quaternion();

// Shapes ----------------------------------------------------------------------------

const ring = (g) => {
  g.userData.ring = true;
  return g;
};
export const rbox = (w, h, d, r = 0.02, seg = 2) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const rod = (r, h, seg = 32, r2 = r) => ring(new THREE.CylinderGeometry(r2, r, h, seg));

/** A box whose edges catch the light: 44 triangles. */
export function bevelBox(w, h, d, r = 0.012) {
  const half = [w / 2, h / 2, d / 2];
  const e = Math.min(r, w / 2.2, h / 2.2, d / 2.2);
  const pos = [];
  const nor = [];
  const at = (sign, face) => sign.map((s, i) => s * (i === face ? half[i] : half[i] - e));
  const tri = (list) => {
    const [a, b, c] = list.map(([s, f]) => at(s, f));
    const u = b.map((v, i) => v - a[i]);
    const v = c.map((q, i) => q - a[i]);
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const out = list[0][0].reduce((sum, s, i) => sum + n[i] * (at(...list[0])[i] + b[i] + c[i]), 0);
    for (const [s, f] of out < 0 ? [list[0], list[2], list[1]] : list) {
      pos.push(...at(s, f));
      nor.push(...[0, 1, 2].map((i) => (i === f ? s[i] : 0)));
    }
  };
  const quad = (a, b, c, q) => (tri([a, b, c]), tri([a, c, q]));
  for (let f = 0; f < 3; f++) {
    const [u, v] = [(f + 1) % 3, (f + 2) % 3];
    const corner = (s, su, sv) => {
      const k = [];
      k[f] = s;
      k[u] = su;
      k[v] = sv;
      return k;
    };
    for (const s of [-1, 1]) {
      quad([corner(s, -1, -1), f], [corner(s, 1, -1), f], [corner(s, 1, 1), f], [corner(s, -1, 1), f]);
      // The edge between this face and the next one runs along v.
      for (const t of [-1, 1]) quad([corner(s, t, -1), f], [corner(s, t, 1), f], [corner(s, t, 1), u], [corner(s, t, -1), u]);
    }
  }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) tri([[[x, y, z], 0], [[x, y, z], 1], [[x, y, z], 2]]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  return g;
}

/** A turned part. The profile lists [radius, height] from the bottom up; every step keeps a crisp edge. */
export function turned(profile, seg = 36) {
  const pos = [];
  const nor = [];
  for (let i = 1; i < profile.length; i++) {
    const [r0, y0] = profile[i - 1];
    const [r1, y1] = profile[i];
    const l = Math.hypot(r1 - r0, y1 - y0);
    if (!l) continue;
    const [nr, ny] = [(y1 - y0) / l, (r0 - r1) / l];
    for (let k = 0; k < seg; k++) {
      const [c0, s0, c1, s1] = [Math.cos((k / seg) * TAU), Math.sin((k / seg) * TAU), Math.cos(((k + 1) / seg) * TAU), Math.sin(((k + 1) / seg) * TAU)];
      const v = [[r0, y0, c0, s0], [r1, y1, c0, s0], [r1, y1, c1, s1], [r0, y0, c1, s1]];
      for (const q of r0 === 0 ? [0, 1, 2] : r1 === 0 ? [0, 1, 3] : [0, 1, 2, 0, 2, 3]) {
        const [r, y, c, s] = v[q];
        pos.push(c * r, y, s * r);
        nor.push(c * nr, ny, s * nr);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  return ring(g);
}

const once = (fn) => {
  const made = new Map();
  return (key) => made.get(key) ?? made.set(key, fn(key)).get(key);
};
const screwHead = once((r) => turned([[r, 0], [r, r * 0.95], [r * 0.88, r * 1.08], [0, r * 1.08]], 14));
const screwSocket = once((r) => new THREE.CylinderGeometry(r * 0.52, r * 0.52, r * 0.02, 6).translate(0, r * 1.09, 0));

/** Slotted aluminium profile standing along y. */
export function slotBar(size, length) {
  const a = size / 2;
  const [open, lip, wide, deep, cut] = [size * 0.1, size * 0.06, size * 0.2, size * 0.3, size * 0.05];
  const side = [[-a + cut, -a], [-open, -a], [-open, -a + lip], [-wide, -a + lip], [-wide, -a + deep * 0.6], [-open, -a + deep], [open, -a + deep], [wide, -a + deep * 0.6], [wide, -a + lip], [open, -a + lip], [open, -a], [a - cut, -a]];
  const s = new THREE.Shape();
  for (let k = 0; k < 4; k++) {
    const [c, n] = [[1, 0], [0, 1], [-1, 0], [0, -1]][k];
    side.forEach(([x, y], i) => s[k || i ? 'lineTo' : 'moveTo'](x * c - y * n, x * n + y * c));
  }
  s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: length, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, -length / 2, 0);
}

/** Outline with rounded corners. */
export function roundShape(w, h, r) {
  const s = new THREE.Shape();
  const [x, y] = [w / 2, h / 2];
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y).absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  s.lineTo(x, y - r).absarc(x - r, y - r, r, 0, Math.PI / 2);
  s.lineTo(-x + r, y).absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  s.lineTo(-x, -y + r).absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
/** Smooth body through cross-sections [height, half width, half depth, z, x]; `n` makes them squarer. */
export function loft(rows, seg = 28, n = 2.4) {
  const pos = [];
  const index = [];
  for (const [y, w, d, z = 0, x = 0] of rows) {
    for (let i = 0; i < seg; i++) {
      const [c, s] = [Math.cos((i / seg) * TAU), Math.sin((i / seg) * TAU)];
      const k = (Math.abs(c) ** n + Math.abs(s) ** n) ** (-1 / n);
      pos.push(c * k * w + x, y, s * k * d + z);
    }
  }
  const end = (rows.length - 1) * seg;
  for (const r of [0, rows.length - 1]) pos.push(rows[r][4] ?? 0, rows[r][0], rows[r][3] ?? 0);
  for (let i = 0; i < seg; i++) {
    const j = (i + 1) % seg;
    for (let r = 0; r < end; r += seg) index.push(r + i, r + seg + i, r + j, r + j, r + seg + i, r + seg + j);
    index.push(end + seg, i, j, end + seg + 1, end + j, end + i);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}
/** Outline of a lever with two round ends: r1 at the origin, r2 at `length` along x. */
export function lever(length, r1, r2, path = new THREE.Shape(), x = 0) {
  const a = Math.acos((r1 - r2) / length);
  path.absarc(x, 0, r1, a, TAU - a, false);
  path.absarc(x + length, 0, r2, -a, a, false);
  path.closePath();
  return path;
}
/** Plate cut from an outline, with small bevels. It lies in the xy plane and is centred on z. */
export function plate(shape, depth, bevel = 0.008, curveSegments = 14) {
  return new THREE.ExtrudeGeometry(shape, { depth: depth - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 1, curveSegments }).translate(0, 0, -depth / 2 + bevel);
}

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
  g.userData.ring = true;
  return g;
}
/** The same flange, turned from steel. */
export const machinedFlange = (options, surface = S.steel) => part(flangeGeometry(options), { ...surface, rough: 0.27, brush: 0.4 });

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
