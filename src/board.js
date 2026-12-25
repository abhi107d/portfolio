// Board inspection: a camera on an XY gantry photographs a circuit board tile by
// tile and compares every picture with the same view of a known good board.
import * as THREE from 'three';
import { TAU, COLORS, mats, mesh, box, cyl, merge, part, rbox, rod, canvasTexture, seeded, smooth, lerp, clamp } from './kit.js';
import { difference } from './vision.js';

const W = 3.2;
const D = 2.1;
const COLS = 4;
const ROWS = 3;
const TW = W / COLS;
const TD = D / ROWS;
const PX = 150; // tile picture width in pixels
const PY = Math.round((PX * TD) / TW);
const TABLE = 0.98;
const FACE = TABLE + 0.12;

const TIN = 0xaab1b6;
const BLACK = 0x1d2024;

function chip(w, d, h, pins, sides = 4) {
  const parts = [part(rbox(w, h, d, 0.012), BLACK, 0, h / 2 + 0.012, 0), part(rod(0.014, 0.004, 16), 0x6b737a, -w / 2 + 0.05, h + 0.013, -d / 2 + 0.05)];
  const pin = (x, z, along) => parts.push(part(new THREE.BoxGeometry(along ? 0.018 : 0.06, 0.014, along ? 0.06 : 0.018), TIN, x, 0.008, z));
  for (let i = 0; i < pins; i++) {
    const t = (i - (pins - 1) / 2) * ((w - 0.05) / pins);
    pin(t, d / 2 + 0.024, true);
    pin(t, -d / 2 - 0.024, true);
    if (sides === 4) {
      const s = (i - (pins - 1) / 2) * ((d - 0.05) / pins);
      pin(w / 2 + 0.024, s, false);
      pin(-w / 2 - 0.024, s, false);
    }
  }
  return merge(parts);
}

const KINDS = {
  cpu: () => chip(0.56, 0.56, 0.05, 12),
  flash: () => chip(0.34, 0.24, 0.045, 7, 2),
  soic: () => chip(0.2, 0.15, 0.04, 4, 2),
  resistor: () => merge([part(new THREE.BoxGeometry(0.075, 0.024, 0.05), BLACK, 0, 0.012, 0), part(new THREE.BoxGeometry(0.02, 0.026, 0.052), TIN, 0.038, 0.013, 0), part(new THREE.BoxGeometry(0.02, 0.026, 0.052), TIN, -0.038, 0.013, 0)]),
  capacitor: () => merge([part(new THREE.BoxGeometry(0.075, 0.04, 0.055), 0xb58a56, 0, 0.02, 0), part(new THREE.BoxGeometry(0.02, 0.042, 0.057), TIN, 0.038, 0.021, 0), part(new THREE.BoxGeometry(0.02, 0.042, 0.057), TIN, -0.038, 0.021, 0)]),
  electrolytic: () => merge([part(rbox(0.19, 0.03, 0.19, 0.01), BLACK, 0, 0.015, 0), part(rod(0.085, 0.2, 32), 0xd6dadd, 0, 0.12, 0), part(new THREE.CylinderGeometry(0.0855, 0.0855, 0.203, 20, 1, false, 0, 1.3), 0x2a3f8f, 0, 0.12, 0)]),
  inductor: () => merge([part(rbox(0.25, 0.12, 0.25, 0.03), 0x43484e, 0, 0.06, 0), part(rod(0.075, 0.004, 32), 0x5b6167, 0, 0.122, 0)]),
  crystal: () => merge([part(rbox(0.22, 0.05, 0.1, 0.024), TIN, 0, 0.028, 0)]),
  led: () => merge([part(new THREE.BoxGeometry(0.075, 0.03, 0.05), 0xf4f1df, 0, 0.015, 0), part(new THREE.BoxGeometry(0.03, 0.032, 0.03), 0xffc93d, 0, 0.017, 0)]),
  usb: () => merge([part(rbox(0.32, 0.12, 0.28, 0.03), TIN, 0, 0.06, 0), part(rbox(0.22, 0.05, 0.02, 0.01), 0x15181c, 0, 0.06, 0.135)]),
  header: () => {
    const p = [part(new THREE.BoxGeometry(0.8, 0.07, 0.16), 0x2a2d31, 0, 0.035, 0)];
    for (let i = 0; i < 10; i++) for (const z of [-0.04, 0.04]) p.push(part(new THREE.BoxGeometry(0.018, 0.2, 0.018), 0xd9b45c, -0.36 + i * 0.08, 0.12, z));
    return merge(p);
  },
  terminal: () => {
    const p = [part(rbox(0.6, 0.2, 0.24, 0.015), 0x2d8a57, 0, 0.1, 0)];
    for (let i = 0; i < 4; i++) p.push(part(rod(0.042, 0.01, 20), TIN, -0.21 + i * 0.14, 0.2, 0));
    return merge(p);
  },
};
const NAMES = { cpu: 'processor', flash: 'flash memory', soic: 'driver chip', resistor: 'resistor', capacitor: 'capacitor', electrolytic: 'electrolytic capacitor', inductor: 'inductor', crystal: 'crystal', led: 'LED', usb: 'USB connector', header: 'pin header', terminal: 'screw terminal' };

const LAYOUT = [
  ['cpu', -0.28, -0.1], ['flash', 0.42, -0.2], ['crystal', -0.26, 0.42], ['header', -0.35, -0.86], ['usb', 1.36, 0.42, Math.PI / 2], ['terminal', -1.4, 0.2, Math.PI / 2],
  ['electrolytic', -1.02, 0.6], ['electrolytic', -0.8, 0.6], ['inductor', -0.92, 0.18], ['inductor', 0.98, -0.72], ['soic', -0.98, -0.28], ['soic', 0.98, -0.28], ['soic', 0.62, 0.42], ['soic', 0.62, 0.72],
  ['electrolytic', 0.62, -0.72], ['led', 1.42, -0.86], ['led', 1.42, -0.74], ['led', 1.42, -0.62],
  ...[-0.52, -0.38, -0.02, 0.12].map((x) => ['capacitor', x, 0.24]),
  ...[-0.62, -0.62, -0.62].map((x, i) => ['resistor', x - 0.02, -0.3 + i * 0.13, Math.PI / 2]),
  ...[0.12, 0.26, 0.4, 0.54].map((x) => ['resistor', x, -0.48]),
  ...[0.88, 1.0, 1.12].map((x) => ['resistor', x, 0.02, Math.PI / 2]),
  ...[-1.3, -1.16, -1.02].map((x) => ['capacitor', x, -0.62, Math.PI / 2]),
  ...[0.0, 0.14, 0.28].map((x, i) => [i % 2 ? 'resistor' : 'capacitor', x, 0.62]),
  ['resistor', 0.92, 0.42, Math.PI / 2], ['resistor', 1.04, 0.42, Math.PI / 2], ['capacitor', 0.92, 0.72, Math.PI / 2], ['capacitor', -0.5, 0.72], ['resistor', -0.36, 0.72],
];

const boardTexture = () =>
  canvasTexture(1600, 1050, (c, w, h) => {
    const r = seeded(11);
    const sx = (x) => ((x + W / 2) / W) * w;
    const sy = (z) => ((z + D / 2) / D) * h;
    c.fillStyle = '#155043';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#1f6a58';
    c.lineCap = c.lineJoin = 'round';
    for (const [, x, z] of LAYOUT) {
      for (let k = 0; k < 3; k++) {
        c.lineWidth = r() < 0.2 ? 9 : 4;
        let px = sx(x) + (r() - 0.5) * 50;
        let py = sy(z) + (r() - 0.5) * 50;
        c.beginPath();
        c.moveTo(px, py);
        const horizontal = r() < 0.5;
        for (let i = 0; i < 3; i++) {
          const run = (r() - 0.5) * 330;
          if ((i + horizontal) % 2) px += run;
          else py += run;
          c.lineTo(px, py);
          const d = 18 * (r() < 0.5 ? -1 : 1);
          px += d;
          py += Math.abs(d);
          c.lineTo(px, py);
        }
        c.stroke();
        c.fillStyle = '#c7a24a';
        c.beginPath();
        c.arc(px, py, 6, 0, TAU);
        c.fill();
        c.fillStyle = '#0c2f27';
        c.beginPath();
        c.arc(px, py, 2.6, 0, TAU);
        c.fill();
      }
    }
    // Empty pads and outlines: what the camera sees when a component is missing.
    const size = { cpu: [0.66, 0.66], flash: [0.36, 0.36], soic: [0.24, 0.26], electrolytic: [0.22, 0.22], inductor: [0.28, 0.28], crystal: [0.25, 0.13], usb: [0.34, 0.3], header: [0.84, 0.2], terminal: [0.64, 0.28] };
    for (const [kind, x, z, turn = 0] of LAYOUT) {
      const [a, b] = size[kind] ?? [0.13, 0.08];
      c.save();
      c.translate(sx(x), sy(z));
      c.rotate(-turn);
      const pw = (a / W) * w;
      const ph = (b / D) * h;
      c.fillStyle = '#d2b468';
      if (pw < 80) {
        c.fillRect(-pw / 2 + 6, -ph / 2 + 5, pw * 0.27, ph - 10);
        c.fillRect(pw / 2 - 6 - pw * 0.27, -ph / 2 + 5, pw * 0.27, ph - 10);
      } else {
        for (let i = 0; i < 6; i++) {
          c.fillRect(-pw / 2 + 12 + (i * (pw - 24)) / 6, -ph / 2 + 3, 8, 16);
          c.fillRect(-pw / 2 + 12 + (i * (pw - 24)) / 6, ph / 2 - 19, 8, 16);
        }
      }
      c.strokeStyle = '#dfe7e2';
      c.lineWidth = 2;
      c.strokeRect(-pw / 2, -ph / 2, pw, ph);
      c.restore();
    }
    for (const x of [-1.5, 1.5]) for (const z of [-0.95, 0.95]) {
      c.fillStyle = '#c7a24a';
      c.beginPath();
      c.arc(sx(x), sy(z), 30, 0, TAU);
      c.fill();
      c.fillStyle = '#0b1512';
      c.beginPath();
      c.arc(sx(x), sy(z), 17, 0, TAU);
      c.fill();
    }
    c.fillStyle = '#dfe7e2';
    c.font = '700 34px "Archivo Variable", sans-serif';
    c.fillText('AC-107D', sx(-1.32), sy(0.95));
  });

export function createBoard({ renderer }) {
  const group = new THREE.Group();
  const texture = boardTexture();

  // Machine bed and board ------------------------------------------------------
  group.add(box(4.6, 0.16, 3.1, mats.paint, 0, TABLE - 0.08, 0, 0.03), box(4.3, 0.72, 2.8, mats.dark, 0, 0.46, 0, 0.03), box(3.42, 0.06, 2.32, mats.alu, 0, TABLE + 0.03, 0, 0.02));
  for (const x of [-1.9, 1.9]) for (const z of [-1.2, 1.2]) group.add(cyl(0.11, 0.1, mats.dark, x, 0.05, z));
  const pcb = new THREE.Group();
  pcb.position.y = FACE;
  group.add(pcb);
  const substrate = box(W, 0.05, D, new THREE.MeshStandardMaterial({ color: 0x0f3d33, roughness: 0.5 }), 0, -0.026, 0, 0.02);
  const face = mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshStandardMaterial({ map: texture, roughness: 0.42, metalness: 0.1 }), 0, 0.001, 0);
  face.rotation.x = -Math.PI / 2;
  face.castShadow = false;
  pcb.add(substrate, face);

  // The camera's own scene: same board, flat light, no machine in the way.
  const shot = new THREE.Scene();
  shot.background = new THREE.Color(0x0f3d33);
  const flat = new THREE.MeshBasicMaterial({ vertexColors: true });
  const flatFace = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ map: texture }));
  flatFace.rotation.x = -Math.PI / 2;
  shot.add(flatFace);

  const geometry = {};
  const components = LAYOUT.map(([kind, x, z, turn = 0], i) => {
    geometry[kind] ??= KINDS[kind]();
    const m = mesh(geometry[kind], mats.tinted, x, 0, z);
    m.rotation.y = turn;
    const twin = new THREE.Mesh(geometry[kind], flat);
    twin.position.copy(m.position);
    twin.rotation.y = turn;
    pcb.add(m);
    shot.add(twin);
    const c = { id: i, kind, name: NAMES[kind], mesh: m, twin, present: true, lift: 0 };
    m.userData.component = c;
    return c;
  });

  // Gantry -----------------------------------------------------------------------
  const RAIL = 1.72;
  for (const x of [-2.05, 2.05]) {
    group.add(box(0.16, 0.66, 0.16, mats.alu, x, TABLE + 0.33, -1.32), box(0.16, 0.66, 0.16, mats.alu, x, TABLE + 0.33, 1.32));
    group.add(box(0.2, 0.12, 2.9, mats.alu, x, RAIL, 0), box(0.06, 0.04, 2.86, mats.steel, x, RAIL + 0.08, 0, 0));
  }
  const bridge = new THREE.Group();
  bridge.add(box(4.34, 0.2, 0.16, mats.blue, 0, RAIL + 0.26, 0, 0.03), box(4.0, 0.035, 0.04, mats.steel, 0, RAIL + 0.3, 0.095, 0), box(4.0, 0.035, 0.04, mats.steel, 0, RAIL + 0.2, 0.095, 0));
  for (const x of [-2.05, 2.05]) bridge.add(box(0.26, 0.12, 0.34, mats.dark, x, RAIL + 0.14, 0));
  const carriage = new THREE.Group();
  carriage.add(mesh(merge([
    part(rbox(0.32, 0.36, 0.1, 0.02), 0x262b31, 0, RAIL + 0.25, 0.16),
    part(rbox(0.22, 0.42, 0.2, 0.03), 0xeceeec, 0, RAIL + 0.24, 0.3),
    part(rod(0.075, 0.2, 32), 0x15181c, 0, RAIL - 0.04, 0.3),
  ]), mats.tinted));
  const glow = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const ring = mesh(new THREE.TorusGeometry(0.17, 0.032, 12, 48), glow, 0, RAIL - 0.18, 0.3);
  ring.rotation.x = Math.PI / 2;
  ring.castShadow = false;
  carriage.add(ring);
  bridge.add(carriage);
  group.add(bridge);
  // The camera hangs 0.3 in front of the bridge.
  const place = (x, z) => {
    carriage.position.x = x;
    bridge.position.z = z - 0.3;
  };

  const window_ = new THREE.Mesh(new THREE.PlaneGeometry(TW, TD), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  window_.rotation.x = -Math.PI / 2;
  window_.position.y = FACE + 0.26;
  group.add(window_);
  const outline = (w, d, t) => {
    const s = new THREE.Shape().moveTo(-w / 2, -d / 2).lineTo(w / 2, -d / 2).lineTo(w / 2, d / 2).lineTo(-w / 2, d / 2).closePath();
    s.holes.push(new THREE.Path().moveTo(-w / 2 + t, -d / 2 + t).lineTo(-w / 2 + t, d / 2 - t).lineTo(w / 2 - t, d / 2 - t).lineTo(w / 2 - t, -d / 2 + t).closePath());
    return new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2);
  };
  const marks = new THREE.Group();
  marks.position.y = FACE + 0.012;
  group.add(marks);
  const red = new THREE.MeshBasicMaterial({ color: COLORS.ng, toneMapped: false, transparent: true });

  // Inspection --------------------------------------------------------------------
  const eye = new THREE.OrthographicCamera(-TW / 2, TW / 2, TD / 2, -TD / 2, 0.1, 6);
  eye.up.set(0, 0, -1);
  const target = new THREE.WebGLRenderTarget(PX, PY);
  const tiles = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const col = r % 2 ? COLS - 1 - c : c;
      tiles.push({ col, row: r, x: (col + 0.5) * TW - W / 2, z: (r + 0.5) * TD - D / 2, golden: null, found: [], mark: [] });
    }
  }
  function photograph(tile) {
    const pixels = new Uint8Array(PX * PY * 4);
    eye.position.set(tile.x, 3, tile.z);
    eye.lookAt(tile.x, 0, tile.z);
    const keep = renderer.getRenderTarget();
    renderer.setRenderTarget(target);
    renderer.render(shot, eye);
    renderer.readRenderTargetPixels(target, 0, 0, PX, PY, pixels);
    renderer.setRenderTarget(keep);
    return pixels;
  }
  for (const c of components) c.twin.updateMatrixWorld();
  for (const t of tiles) t.golden = photograph(t);

  const view = document.createElement('canvas');
  view.width = COLS * PX;
  view.height = ROWS * PY;
  const g = view.getContext('2d');
  g.fillStyle = '#10141b';
  g.fillRect(0, 0, view.width, view.height);
  const toRgb = (v) => Math.round(255 * Math.pow(v / 255, 1 / 2.2));
  function draw(tile, pixels) {
    const im = g.createImageData(PX, PY);
    for (let y = 0; y < PY; y++) {
      for (let x = 0; x < PX; x++) {
        const from = ((PY - 1 - y) * PX + x) * 4;
        const to = (y * PX + x) * 4;
        for (let k = 0; k < 3; k++) im.data[to + k] = toRgb(pixels[from + k]);
        im.data[to + 3] = 255;
      }
    }
    const ox = tile.col * PX;
    const oy = tile.row * PY;
    g.putImageData(im, ox, oy);
    g.strokeStyle = 'rgba(255,255,255,0.28)';
    g.lineWidth = 1;
    g.strokeRect(ox + 0.5, oy + 0.5, PX - 1, PY - 1);
    g.strokeStyle = '#ff5a40';
    g.lineWidth = 3;
    for (const f of tile.found) g.strokeRect(ox + f.x0 - 5, oy + (PY - 1 - f.y1) - 5, f.x1 - f.x0 + 10, f.y1 - f.y0 + 10);
  }
  function markDefects(tile) {
    for (const m of tile.mark) {
      m.geometry.dispose();
      marks.remove(m);
    }
    tile.mark = tile.found.map((f) => {
      const w = ((f.x1 - f.x0 + 1) / PX) * TW + 0.08;
      const d = ((f.y1 - f.y0 + 1) / PY) * TD + 0.08;
      const m = new THREE.Mesh(outline(w, d, 0.025), red);
      m.position.set(tile.x - TW / 2 + (((f.x0 + f.x1) / 2 + 0.5) / PX) * TW, 0, tile.z + TD / 2 - (((f.y0 + f.y1) / 2 + 0.5) / PY) * TD);
      marks.add(m);
      return m;
    });
  }

  const listeners = [];
  const MOVE = 0.42;
  const HOLD = 0.24;
  let index = 0;
  let t = 0;
  let from = { x: tiles[0].x, z: tiles[0].z };
  let taken = false;
  let time = 0;
  place(from.x, from.z);

  function update(dt) {
    time += dt;
    t += dt;
    const tile = tiles[index];
    const k = smooth(t / MOVE);
    place(lerp(from.x, tile.x, k), lerp(from.z, tile.z, k));
    if (t >= MOVE && !taken) {
      taken = true;
      const pixels = photograph(tile);
      tile.found = difference(tile.golden, pixels, PX, PY, { threshold: 70, minArea: 18 });
      draw(tile, pixels);
      markDefects(tile);
      window_.position.set(tile.x, FACE + 0.26, tile.z);
      window_.material.opacity = 0.75;
      const missing = components.filter((c) => !c.present).length;
      listeners.forEach((fn) => fn({ index, tiles: tiles.length, found: tiles.reduce((a, b) => a + (b.found.length ? 1 : 0), 0), missing, done: index === tiles.length - 1 }));
    }
    if (t >= MOVE + HOLD) {
      from = { x: tile.x, z: tile.z };
      index = (index + 1) % tiles.length;
      t = 0;
      taken = false;
    }
    window_.material.opacity = Math.max(0, window_.material.opacity - dt * 3);
    glow.color.setScalar(0.9 + window_.material.opacity);
    red.opacity = 0.7 + 0.3 * Math.sin(time * 7);
    for (const c of components) {
      const want = c.present ? 0 : 1;
      if (c.lift === want) continue;
      c.lift = clamp(c.lift + (want ? 2.6 : -2.6) * dt);
      const e = smooth(c.lift);
      c.mesh.position.y = e * 0.62;
      c.mesh.scale.setScalar(Math.max(0.0001, 1 - smooth(c.lift * 1.6 - 0.6)));
      c.mesh.visible = c.lift < 1;
    }
  }

  return {
    group,
    update,
    view,
    components,
    onTile: (fn) => listeners.push(fn),
    toggle(c) {
      c.present = !c.present;
      c.twin.visible = c.present;
      c.mesh.visible = true;
      return c;
    },
    restore() {
      for (const c of components) if (!c.present) this.toggle(c);
    },
    pick(raycaster) {
      const hit = raycaster.intersectObjects(components.filter((c) => c.present).map((c) => c.mesh), false)[0];
      return hit ? hit.object.userData.component : null;
    },
  };
}
