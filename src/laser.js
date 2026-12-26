// "Laser 3D camera on Linux": a laser sensor travels over machined parts and turns them into height maps.
import * as THREE from 'three';
import { Model, S, TAU, canvasTexture, clamp, lerp, mesh, plate, rod, roundShape, smooth, surf, surfaced, tone, turned } from './kit.js';
import { bar, dragChain, granite, gusset, stepper } from './things.js';
import { createView } from './studio.js';
import { C, box, dot, fill, line, note, panel, spot, tag, write } from './ink.js';

const BED = 0.24; // top of the pallets
const HIGH = 0.36; // the highest point of a part ...
const MM = 12 / HIGH; // ... is 12 millimetres
const END = 0.98; // the sensor travels from -END to END
const SCAN = 5.2; // seconds
const HOLD = 4.2;
const SHIFT = 1.9; // time in which the next pallet comes in
const APART = 4.6; // distance between two pallets
const LAMP = 1.62; // where the laser leaves the sensor
const RAMP = ['#2c4bff', '#19a6ea', '#22c98d', '#c9dc3a', '#ffb62e', '#ff5d36'];

// Parts ------------------------------------------------------------------------------------
const METAL = { ...S.alu, rough: 0.36, brush: 0.3, grain: 0.18 };
const hole = (x, y, r) => new THREE.Path().absarc(x, y, r, 0, TAU, true);
const flat = -Math.PI / 2;

/** Bearing bracket: a plate with a slot, a pad and a bored boss with ribs. */
function bracket() {
  const m = new Model();
  const [bx, corners] = [0.36, [[-0.7, -0.38], [-0.7, 0.38], [0.7, -0.38], [0.7, 0.38]]];
  const outline = () => {
    const s = roundShape(1.74, 1.08, 0.16);
    for (const [x, y] of corners) s.holes.push(hole(x, y, 0.066));
    return s;
  };
  const low = outline();
  m.put(plate(low, 0.05, 0.006, 12), METAL, 0, 0.025, 0, flat);
  const top = outline();
  const slot = roundShape(0.42, 0.2, 0.0999);
  top.holes.push(new THREE.Path(slot.getPoints(10).map((p) => p.add(new THREE.Vector2(-0.4, 0))).reverse()), hole(bx, 0, 0.15));
  m.put(plate(top, 0.08, 0.008, 14), METAL, 0, 0.09, 0, flat);
  const pad = roundShape(0.86, 0.9, 0.12);
  pad.holes.push(hole(0, 0, 0.15));
  m.put(plate(pad, 0.11, 0.042, 14), METAL, bx, 0.159, 0, flat);
  m.put(turned([[0.29, 0.2], [0.272, 0.222], [0.272, HIGH - 0.016], [0.256, HIGH], [0.176, HIGH], [0.15, HIGH - 0.026], [0.15, 0.05]], 56), { ...METAL, rough: 0.28 }, bx);
  for (let i = 0; i < 4; i++) {
    const rib = new THREE.Shape([[0.25, 0], [0.41, 0], [0.41, 0.014], [0.25, 0.12]].map(([x, y]) => new THREE.Vector2(x, y)));
    m.put(plate(rib, 0.05, 0.005, 1), METAL, bx, 0.212, 0, 0, Math.PI / 4 + (i * Math.PI) / 2, 0);
  }
  // Two round-headed buttons
  for (const z of [-0.33, 0.33]) m.put(turned([[0.105, 0.125], [0.105, 0.15], ...Array.from({ length: 9 }, (_, i) => [Math.cos(((i + 1) * Math.PI) / 18) * 0.105, 0.15 + Math.sin(((i + 1) * Math.PI) / 18) * 0.1])], 36), S.steel, -0.34, 0, z);
  for (const [x, z] of corners) m.screw(x, 0.045, z, 'y', 0.05, S.steel);
  return m;
}
/** Spur gear with a light web and a keyed hub. */
function gear() {
  const m = new Model();
  const N = 28;
  const teeth = new THREE.Shape();
  for (let i = 0; i < N; i++) {
    for (const [f, r] of [[0, 0.63], [0.2, 0.645], [0.34, 0.735], [0.62, 0.735], [0.76, 0.645], [0.96, 0.63]]) {
      const a = ((i + f) / N) * TAU;
      teeth[i || f ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
  }
  teeth.closePath();
  teeth.holes.push(hole(0, 0, 0.53));
  m.put(plate(teeth, 0.23, 0.01, 40), { ...S.steel, rough: 0.32, brush: 0.2 }, 0, 0.115, 0, flat);
  const web = new THREE.Shape().absarc(0, 0, 0.54, 0, TAU, false);
  for (let i = 0; i < 6; i++) web.holes.push(hole(Math.cos((i * TAU) / 6) * 0.37, Math.sin((i * TAU) / 6) * 0.37, 0.088));
  web.holes.push(hole(0, 0, 0.12));
  m.put(plate(web, 0.09, 0.01, 40), { ...S.steel, rough: 0.4 }, 0, 0.1, 0, flat);
  const hub = new THREE.Shape().absarc(0, 0, 0.225, 0, TAU, false);
  const bore = new THREE.Path();
  const k = Math.asin(0.03 / 0.11);
  bore.moveTo(0.145, 0.03);
  bore.lineTo(0.145, -0.03);
  bore.lineTo(Math.cos(k) * 0.11, -0.03);
  bore.absarc(0, 0, 0.11, -k, k - TAU, true);
  bore.closePath();
  hub.holes.push(bore);
  m.put(plate(hub, HIGH, 0.014, 40), { ...S.steel, rough: 0.27 }, 0, HIGH / 2, 0, flat);
  return m;
}
/** Heat sink: rows of fins, and a flat pad with four screws in the middle. */
function sink() {
  const m = new Model();
  const metal = { ...METAL, rough: 0.42 };
  m.put(plate(roundShape(1.66, 1.1, 0.05), 0.08, 0.008, 5), metal, 0, 0.04, 0, flat);
  for (let i = 0; i < 12; i++) {
    const z = -0.495 + i * 0.09;
    const h = HIGH - 0.08 - 0.1 * ((i - 5.5) / 5.5) ** 2;
    if (i < 3 || i > 8) m.box(metal, 1.6, h, 0.032, 0, 0.08 + h / 2, z, 0.006);
    else for (const s of [-1, 1]) m.box(metal, 0.42, h, 0.032, s * 0.59, 0.08 + h / 2, z, 0.006);
  }
  m.put(plate(roundShape(0.62, 0.42, 0.04), 0.05, 0.008, 5), tone(metal, 0xd4d8da), 0, 0.105, 0, flat);
  for (const x of [-0.22, 0.22]) for (const z of [-0.13, 0.13]) m.put(turned([[0.045, 0.12], [0.045, 0.19], [0.037, 0.2], [0.018, 0.2], [0.018, 0.14], [0, 0.14]], 24), S.steel, x, 0, z);
  return m;
}
// Each part, the two places across it between which the step is measured, and the profile to show at the end
const PARTS = [[bracket, -0.49, 0.2, 0.36], [gear, -0.58, 0.16, 0], [sink, -0.225, 0, 0.62]];

/** Heights of a part on a grid, taken from a picture of it from above. */
const [NX, NZ, WX, WZ] = [260, 180, 1.95, 1.35];
function heights(renderer, model) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0);
  scene.add(new THREE.Mesh(model.geometry, new THREE.ShaderMaterial({
    vertexShader: 'varying float y; void main() { y = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying float y; void main() { float v = clamp(y * 2.0, 0.0, 0.999) * 255.0; gl_FragColor = vec4(floor(v) / 255.0, fract(v), 0.0, 1.0); }',
  })));
  const eye = new THREE.OrthographicCamera(-WX / 2, WX / 2, WZ / 2, -WZ / 2, 0.1, 5);
  eye.position.y = 2;
  eye.up.set(0, 0, -1);
  eye.lookAt(0, 0, 0);
  const target = new THREE.WebGLRenderTarget(NX, NZ, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const data = new Uint8Array(NX * NZ * 4);
  renderer.setRenderTarget(target);
  renderer.render(scene, eye);
  renderer.readRenderTargetPixels(target, 0, 0, NX, NZ, data);
  renderer.setRenderTarget(null);
  target.dispose();
  scene.children[0].geometry.dispose();
  scene.children[0].material.dispose();
  const out = new Float32Array(NX * NZ);
  for (let i = 0; i < out.length; i++) out[i] = (data[i * 4] + data[i * 4 + 1] / 255) / 510;
  /** Height at x, z from the middle of the part. */
  return (x, z) => {
    const i = Math.round((x / WX + 0.5) * NX - 0.5);
    const k = Math.round((0.5 - z / WZ) * NZ - 0.5); // the first row of the picture is the one nearest to us
    return i < 0 || k < 0 || i >= NX || k >= NZ ? 0 : out[k * NX + i];
  };
}

// The machine ------------------------------------------------------------------------------
/** Laser sensor. The light leaves it at the origin, straight down; its camera looks at the line from the side. */
function sensor() {
  const m = new Model();
  const shell = surf(0xd3d8db, 0.05, 0.4, 0.4);
  const skirt = surf(0x23272d, 0.2, 0.42, 0.4);
  const side = new THREE.Shape([[-0.17, 0.02], [-0.15, 0], [0.13, 0], [0.33, 0.13], [0.67, 0], [0.76, 0.07], [0.76, 0.5], [0.7, 0.56], [-0.12, 0.56], [-0.17, 0.51]].map(([x, y]) => new THREE.Vector2(x, y)));
  m.put(plate(side, 0.36, 0.014, 1), shell);
  // Front and back covers, fins on top
  const cover = new THREE.Shape([[-0.12, 0.06], [0.1, 0.06], [0.32, 0.19], [0.66, 0.065], [0.71, 0.1], [0.71, 0.47], [0.67, 0.51], [-0.08, 0.51], [-0.12, 0.47]].map(([x, y]) => new THREE.Vector2(x, y)));
  for (const s of [-1, 1]) {
    m.put(plate(cover, 0.016, 0.005, 1), skirt, 0, 0, s * 0.186);
    for (const [x, y] of [[-0.085, 0.1], [-0.085, 0.47], [0.67, 0.12], [0.67, 0.47], [0.32, 0.47]]) m.screw(x, y, s * 0.193, s > 0 ? 'z' : '-z', 0.011, S.steel);
  }
  for (let i = 0; i < 9; i++) m.box(skirt, 0.42, 0.05, 0.012, 0.16, 0.585, -0.14 + i * 0.035, 0.003);
  // Windows
  m.box(S.black, 0.1, 0.016, 0.25, 0, -0.004, 0, 0.004);
  const tilt = Math.atan2(0.13, 0.34);
  m.put(new THREE.BoxGeometry(0.26, 0.012, 0.22), S.black, 0.497, 0.062, 0, 0, 0, -tilt);
  m.pane(new THREE.BoxGeometry(0.2, 0.004, 0.17), 0.494, 0.054, 0, 0, 0, -tilt);
  m.glow(new THREE.BoxGeometry(0.03, 0.003, 0.17), 0xff2a18, 3.4, 0, -0.0135, 0);
  // Lamps, plugs
  m.glow(rod(0.009, 0.006, 12), 0x35ff9d, 2.6, 0.6, 0.4, 0.196, Math.PI / 2).glow(rod(0.009, 0.006, 12), 0xffb43a, 1.6, 0.55, 0.4, 0.196, Math.PI / 2);
  for (const x of [0.5, 0.63]) m.put(turned([[0.034, 0.55], [0.034, 0.6], [0.028, 0.606], [0.028, 0.66], [0.017, 0.68], [0.017, 0.72]], 20), x > 0.6 ? S.black : S.steel, x, 0, 0);
  return m;
}
const warning = () =>
  canvasTexture(256, 160, (c, w, h) => {
    c.fillStyle = '#e9ecee';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffc61a';
    c.strokeStyle = '#14181d';
    c.lineWidth = 9;
    c.lineJoin = 'round';
    c.beginPath();
    for (const [x, y] of [[74, 18], [136, 130], [12, 130]]) c.lineTo(x, y);
    c.closePath();
    c.fill();
    c.stroke();
    c.lineWidth = 4;
    c.beginPath();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      c.moveTo(74, 94);
      c.lineTo(74 + Math.cos(a) * 21, 94 + Math.sin(a) * 21);
    }
    c.moveTo(74, 94);
    c.lineTo(118, 94);
    c.stroke();
    c.fillStyle = '#14181d';
    c.font = '700 30px "Archivo Variable", sans-serif';
    c.fillText('LASER', 146, 62);
    c.font = '500 21px "Archivo Variable", sans-serif';
    c.fillText('Class 2M', 146, 94);
    c.fillRect(146, 112, 88, 6);
    c.fillRect(146, 126, 60, 6);
  });

function gantry() {
  const m = new Model();
  const [z, y] = [-1.16, 2.28];
  for (const x of [-2.5, 2.5]) {
    bar(m, 0.16, y - 0.1, x, (y - 0.1) / 2 + 0.03, z);
    m.box(S.alu, 0.34, 0.03, 0.34, x, 0.015, z, 0.006);
    for (const dx of [-0.125, 0.125]) for (const dz of [-0.125, 0.125]) m.screw(x + dx, 0.03, z + dz, 'y', 0.02, S.steel);
    const s = x < 0 ? 1 : -1;
    m.add(gusset, x + s * 0.08, y - 0.1, z, Math.PI, x < 0 ? 0 : Math.PI, 0);
  }
  // Linear axis: profile, rail with its screws, ball screw, motor
  bar(m, 0.2, 5.2, 0, y, z, 'x');
  m.box(S.steel, 5.0, 0.075, 0.03, 0, y + 0.055, z + 0.115, 0.004);
  for (let x = -2.4; x <= 2.41; x += 0.3) m.put(rod(0.013, 0.004, 12), S.hole, x, y + 0.055, z + 0.131, Math.PI / 2);
  m.rod(S.chrome, 0.019, 5.0, 0, y - 0.055, z + 0.15, 'x', 14);
  for (const x of [-2.48, 2.48]) m.box(S.charcoal, 0.09, 0.2, 0.17, x, y - 0.03, z + 0.17, 0.01);
  m.add(stepper(0.19, 0.24), 2.6, y - 0.055, z + 0.15, 0, 0, Math.PI / 2);
  m.box(S.charcoal, 2.9, 0.016, 0.13, -1.05, y + 0.112, z, 0.004);
  return m;
}
/** What moves: carriage, arm and sensor, with its cables. */
function slider() {
  const m = new Model();
  const [z, y] = [-1.16, 2.28];
  m.box(S.alu, 0.46, 0.27, 0.07, 0.24, y - 0.005, z + 0.185, 0.008).box(S.steel, 0.34, 0.12, 0.05, 0.24, y + 0.055, z + 0.135, 0.006);
  for (const dx of [-0.17, 0.17]) for (const dy of [-0.09, 0.09]) m.screw(0.24 + dx, y + dy, z + 0.22, 'z', 0.017, S.steel);
  m.box(S.alu, 0.46, 0.05, 1.12, 0.24, y - 0.075, z + 0.76, 0.008);
  for (const s of [-1, 1]) {
    const web = new THREE.Shape([[0, 0], [0.62, 0], [0.62, 0.02], [0.03, 0.15], [0, 0.15]].map(([a, b]) => new THREE.Vector2(a, b)));
    m.put(plate(web, 0.024, 0.004, 1), S.alu, 0.24 + s * 0.2, y - 0.055, z + 0.21, 0, -Math.PI / 2, 0);
  }
  for (const dx of [-0.14, 0.14]) for (const dz of [-0.09, 0.09]) m.screw(0.24 + dx, y - 0.05, dz, 'y', 0.018, S.steel);
  m.add(sensor(), 0, LAMP, 0);
  const lead = (x, color, r) => m.hose(color, [[x, LAMP + 0.72, 0], [x, LAMP + 0.8, -0.04], [x + 0.02, LAMP + 0.86, -0.2], [x, LAMP + 0.83, -0.6], [x - 0.05, LAMP + 0.84, -0.95], [0.42, LAMP + 0.9, -1.13], [0.3, LAMP + 0.94, -1.16]], r);
  lead(0.5, S.black, 0.018);
  lead(0.63, surf(0xe07818, 0, 0.45), 0.014);
  return m;
}
function pallet() {
  const m = new Model();
  const s = roundShape(2.16, 1.5, 0.06);
  m.put(plate(s, 0.08, 0.008, 5), tone(S.slate, 0x39424c), 0, BED - 0.04, 0, flat);
  for (let i = -4; i <= 4; i++) for (const z of [-0.66, 0.66]) m.put(rod(0.017, 0.002, 12), S.hole, i * 0.23, BED + 0.001, z);
  for (const x of [-1, 1]) {
    for (const z of [-0.66, 0.66]) m.put(turned([[0.045, 0], [0.045, 0.01], [0.026, 0.01], [0.026, -0.01], [0, -0.01]], 20), S.brass, x * 0.98, BED, z);
    m.box(surf(0xd8a21a, 0, 0.45), 0.06, 0.05, 0.3, x * 1.05, BED - 0.07, 0, 0.008);
  }
  m.box(S.black, 0.2, 0.03, 0.12, 0.72, BED + 0.012, 0.66, 0.008);
  return m;
}
/** Rails with rollers that carry the pallets. */
function track() {
  const m = new Model();
  const y = BED - 0.08;
  for (const z of [-0.6, 0.6]) {
    m.box(S.alu, 11, y - 0.035, 0.11, 0, (y - 0.035) / 2, z, 0.008).box(S.charcoal, 11, 0.05, 0.03, 0, y - 0.01, z + Math.sign(z) * 0.075, 0.006);
    for (let x = -5.4; x <= 5.4; x += 0.2) m.rod(S.steel, 0.034, 0.075, x, y - 0.034, z, 'z', 12);
  }
  // Stop pin that holds a pallet in its place
  m.box(S.charcoal, 0.14, 0.1, 0.2, -1.22, 0.05, 0.3, 0.01).rod(S.chrome, 0.03, 0.09, -1.22, 0.13, 0.3, 'y', 16);
  return m;
}

/** Marks a surface with the laser line, and paints it by height where the laser has been. */
function scanned(material, uniforms) {
  const before = material.onBeforeCompile;
  material.onBeforeCompile = (s, r) => {
    before.call(material, s, r);
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOn;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvOn = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vOn;
        uniform float uScan, uPaint, uLaser;
        uniform vec3 uRamp[${RAMP.length}];
        vec3 ramp(float h) {
          float k = clamp(h, 0.0, 1.0) * ${(RAMP.length - 1).toFixed(1)};
          vec3 c = uRamp[0];
          for (int i = 1; i < ${RAMP.length}; i++) c = mix(c, uRamp[i], clamp(k - float(i - 1), 0.0, 1.0));
          return c;
        }`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        {
          float past = uScan - vOn.x;
          float h = (vOn.y - ${BED.toFixed(3)}) / ${HIGH.toFixed(3)};
          float on = smoothstep(0.0, 0.02, past) * uPaint * step(-0.01, h);
          // One fine line for every profile
          float row = vOn.x * 60.0, wide = fwidth(row);
          float comb = mix(0.62 + 0.38 * smoothstep(0.2, 0.45, abs(fract(row) - 0.5)), 0.86, smoothstep(0.25, 0.7, wide));
          vec3 hue = ramp(h) * comb;
          diffuseColor.rgb = mix(diffuseColor.rgb, hue * 0.8, on);
          metalnessFactor *= 1.0 - on;
          roughnessFactor = mix(roughnessFactor, 0.62, on);
          totalEmissiveRadiance += hue * on * (0.2 + 1.6 * exp(-max(past, 0.0) * 16.0));
          float grit = 0.72 + 0.9 * abs(fine.a - 0.5) + 0.5 * fine.b;
          float core = exp(-past * past / 0.00011), halo = exp(-abs(past) / 0.045);
          totalEmissiveRadiance += (vec3(9.0, 0.75, 0.42) * core * grit + vec3(0.42, 0.02, 0.012) * halo) * uLaser * step(-0.35, h);
        }`,
      );
  };
  material.customProgramCacheKey = () => 'scanned';
  return material;
}

export function createLaser({ renderer, stage }) {
  const { scene, rim, soft } = stage({ key: [-3.1, 5.4, 3.6], reach: 2.7, near: 6.5, far: 12, floor: -0.34, env: 0.5, power: 2.6, back: [0.4, 1.6, -6, 17, 10] });
  rim.intensity = 0.7;
  soft.intensity = 0.35;
  const { camera, set } = createView({ fov: 25 });

  const slab = granite(9, 0.34, 3.3);
  slab.material.envMapIntensity = 0.4;
  slab.material.color.setScalar(0.72);
  Object.assign(slab.material, { roughness: 0.85, clearcoat: 0 }); // no mirror of the lamp behind it
  slab.position.set(0, -0.17, -0.2);
  const head = slider().mesh();
  const chain = dragChain(2.9, { from: -0.4, r: 0.075, width: 0.11, pitch: 0.055 });
  chain.position.set(0, 2.4, -1.16);
  const label = mesh(new THREE.PlaneGeometry(0.24, 0.15), new THREE.MeshStandardMaterial({ map: warning(), roughness: 0.5 }), 0.18, LAMP + 0.36, 0.1975);
  label.castShadow = false;
  head.add(label);
  scene.add(slab, gantry().mesh(), track().mesh(), head, chain);

  const uniforms = { uScan: { value: -9 }, uPaint: { value: 1 }, uLaser: { value: 0 }, uRamp: { value: RAMP.map((v) => new THREE.Color(v)) } };
  const skin = scanned(surfaced(new THREE.MeshStandardMaterial({ roughness: 1 })), uniforms);
  const bed = pallet().geometry;
  const parts = PARTS.map(([make, a, b, cut]) => {
    const model = make();
    const group = new THREE.Group();
    const top = mesh(model.geometry, skin, 0, BED, 0);
    group.add(top, mesh(bed, skin));
    scene.add(group);
    return { group, height: heights(renderer, model), a, b, cut };
  });

  // The fan of light between the sensor and the part
  const fan = new THREE.Mesh(
    new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, LAMP, -0.07, 0, LAMP, 0.07, 0, BED, 0.82, 0, LAMP, -0.07, 0, BED, 0.82, 0, BED, -0.82], 3)),
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      uniforms: { uPower: uniforms.uLaser, uTime: { value: 0 } },
      vertexShader: 'varying vec3 vAt; void main() { vAt = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec3 vAt; uniform float uPower, uTime;
        float wave(float x) { return sin(x * 23.0 + uTime * 0.7) * sin(x * 41.0 - uTime * 1.1) + 0.6 * sin(x * 97.0 + uTime * 0.4); }
        void main() {
          float down = (${LAMP.toFixed(3)} - vAt.y) / ${(LAMP - BED).toFixed(3)};
          float side = vAt.z / mix(0.07, 0.82, down);
          float k = (0.5 + 0.1 * wave(side)) * mix(1.5, 0.42, down) * smoothstep(1.0, 0.82, abs(side));
          gl_FragColor = vec4(vec3(1.0, 0.1, 0.055) * k * uPower * 0.62, 1.0);
        }`,
    }),
  );
  fan.frustumCulled = false;
  scene.add(fan);

  let [t, now, x] = [0.35, 0, -END];
  const cycle = SCAN + HOLD + SHIFT;
  const back = new THREE.Vector3();
  const ray = new THREE.Raycaster();
  const at = new THREE.Vector2();
  let picked = null;
  let show = 0; // how far the view has moved in to show the result

  /** Follow the pointer's ray down to the surface of the part. */
  function pick(pointer, w, h) {
    ray.setFromCamera(at.set((pointer.x / w) * 2 - 1, 1 - (pointer.y / h) * 2), camera);
    const { origin: o, direction: d } = ray.ray;
    const part = parts[now];
    const top = BED + HIGH + 0.01;
    for (let s = (top - o.y) / d.y, end = (BED - o.y) / d.y; s < end; s += 0.006) {
      back.copy(d).multiplyScalar(s).add(o);
      const y = part.height(back.x - part.group.position.x, back.z);
      if (y > 0.012 && back.y <= BED + y) return { point: back.clone().setY(BED + y), y };
    }
    return null;
  }
  const view = (w, h) => {
    const wide = w > 560;
    const k = smooth(show);
    return {
      wide,
      at: [wide ? 0.02 : 0, lerp(wide ? 0.92 : 0.84, 0.42, k), 0],
      turn: lerp(-0.62, -0.34, k),
      tilt: lerp(0.5, 0.78, k),
      far: wide ? lerp(6.3, 5.0, k) : lerp(6.9, 5.7, k) * clamp(1.42 / (w / h), 0.92, 1.3),
      shift: wide ? [-0.125, 0.02] : [0, lerp(-0.1, -0.075, k)],
    };
  };

  return {
    scene,
    camera,
    ahead: 3.4,
    step(dt, pointer, w, h) {
      // Look at the finished part for as long as the pointer is on it.
      if (!(picked && t > SCAN + 0.4 && t < SCAN + HOLD - 0.4)) t += dt;
      if (t >= cycle) {
        t -= cycle;
        now = (now + 1) % parts.length;
      }
      const scanning = t < SCAN;
      const p = clamp(t / SCAN);
      // Even speed over the part, softly up and down at the ends; then back while the result is shown
      const run = p < 0.08 ? (p * p) / 0.16 : p > 0.92 ? 0.92 - ((1 - p) * (1 - p)) / 0.16 + 0 : p - 0.04;
      const home = smooth((t - SCAN - 1.0) / 2.6);
      x = lerp(-END, END, scanning ? run / 0.92 : 1 - home);
      const go = smooth((t - SCAN - HOLD) / SHIFT);
      parts.forEach((q, i) => {
        const turn = (i - now + parts.length) % parts.length;
        q.group.visible = turn < 2;
        q.group.position.x = (turn === 0 ? 0 : APART) - go * APART;
      });
      head.position.x = x;
      chain.set(x + 0.3);
      uniforms.uLaser.value = scanning ? smooth(t / 0.3) * smooth((SCAN - t) / 0.25) : 0;
      uniforms.uScan.value = scanning ? x : go > 0 ? 9 : END + 0.2;
      uniforms.uPaint.value = 1 - smooth((t - SCAN - HOLD + 0.75) / 0.75);
      fan.position.x = x;
      fan.visible = scanning;
      fan.material.uniforms.uTime.value += dt;
      show = clamp(show + dt * (t > SCAN + 0.1 && t < SCAN + HOLD - 0.35 ? 0.5 : -0.62), 0, 1);
      const v = view(w, h);
      set(v, w, h, dt, pointer, picked ? 0.35 : 1);
      picked = pointer.on && t < SCAN + HOLD - 0.3 ? pick(pointer, w, h) : null;
    },
    draw(c, w, h, pointer) {
      const { wide } = view(w, h);
      const part = parts[now];
      const scanning = t < SCAN;
      const px = clamp(x, -0.84, 0.84);
      const cut = scanning ? px : part.cut;
      const z0 = part.height(cut, part.a);
      const z1 = part.height(cut, part.b);
      const [pw, ph] = wide ? [Math.min(w * 0.31, 250), h * 0.44] : [w - 20, Math.min(84, h * 0.3)];
      const [x0, y0] = wide ? [w - pw - 16, 16] : [10, h - ph - 10];
      panel(c, x0, y0, pw, ph + (wide ? 62 : 0));
      const [left, right, low, high] = wide ? [x0 + 14, x0 + pw - 14, y0 + ph - 12, y0 + 44] : [x0 + 12, x0 + pw - 104, y0 + ph - 12, y0 + 14];
      if (wide) write(c, scanning ? 'Live profile' : 'Profile', x0 + 14, y0 + 24, { size: 14, weight: 600, color: C.ink });
      const X = (z) => lerp(left, right, z / 1.3 + 0.5);
      const Y = (v) => lerp(low, high, v / (HIGH * 1.04));
      for (let i = 0; i <= 3; i++) line(c, [[left, Y((i / 3) * HIGH)], [right, Y((i / 3) * HIGH)]], 'rgb(190 208 230 / 0.1)', 1);
      const points = [];
      for (let i = 0; i <= 150; i++) points.push([lerp(left, right, i / 150), Y(part.height(cut, (i / 150 - 0.5) * 1.3))]);
      c.beginPath();
      c.moveTo(left, low);
      for (const q of points) c.lineTo(...q);
      c.lineTo(right, low);
      const g = c.createLinearGradient(0, low, 0, high);
      RAMP.forEach((v, i) => g.addColorStop(i / (RAMP.length - 1), `${v}55`));
      fill(c, g);
      c.lineJoin = 'round';
      line(c, points, scanning ? '#ff6a58' : C.ink, 2);
      // The two places between which the step is measured
      for (const [z, y] of [[part.a, z0], [part.b, z1]]) {
        c.setLineDash([3, 3]);
        line(c, [[X(z), high - 4], [X(z), low]], 'rgb(143 168 255 / 0.55)', 1);
        c.setLineDash([]);
        dot(c, X(z), Y(y), 3.6, C.blue);
      }
      const step = `${(Math.abs(z1 - z0) * MM).toFixed(1)} mm`;
      const done = scanning ? Math.round(clamp((x + END) / (2 * END)) * 100) : 100;
      if (wide) {
        write(c, 'Step', x0 + 14, y0 + ph + 21);
        write(c, step, x0 + pw - 14, y0 + ph + 21, { size: 17, weight: 700, color: C.ink, align: 'right' });
        box(c, x0 + 14, y0 + ph + 39, pw - 28, 5, 2.5);
        fill(c, 'rgb(190 208 230 / 0.16)');
        box(c, x0 + 14, y0 + ph + 39, Math.max(5, ((pw - 28) * done) / 100), 5, 2.5);
        fill(c, scanning ? '#ff6a58' : C.green);
      } else {
        write(c, 'Step', x0 + pw - 90, y0 + ph * 0.36, { size: 13 });
        write(c, step, x0 + pw - 90, y0 + ph * 0.36 + 21, { size: 18, weight: 700, color: C.ink });
        write(c, scanning ? `${done} % scanned` : 'Scanned', x0 + pw - 90, y0 + ph * 0.36 + 39, { size: 12 });
      }
      if (picked) {
        const [sx, sy] = spot(picked.point, camera, w, h);
        dot(c, sx, sy, 5, 'rgb(255 255 255 / 0.28)');
        dot(c, sx, sy, 2.8, '#fff');
        line(c, [[sx, sy - 4], [sx, sy - 20]], '#fff', 1.4);
        tag(c, w, `${(picked.y * MM).toFixed(1)} mm`, sx, sy - 20);
      } else if (!scanning && t < SCAN + HOLD - 0.4) {
        c.globalAlpha = smooth((t - SCAN - 0.8) / 0.5) * smooth((SCAN + HOLD - 0.5 - t) / 0.4);
        note(c, pointer.last === 'touch' || !wide ? 'Touch the part to read its height' : 'Move over the part to read its height', wide ? 16 : 10, wide ? h - 29 : 23);
        c.globalAlpha = 1;
      }
    },
  };
}
