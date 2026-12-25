// Inspection line: parts ride a belt over a backlight, a second camera photographs
// each one, vision.js measures that picture, and an air cylinder ejects the rejects.
import * as THREE from 'three';
import { TAU, COLORS, mats, mesh, box, cyl, merge, part, rbox, rod, flangeGeometry, canvasTexture, smooth, clamp } from './kit.js';
import { measurePart, judge } from './vision.js';

export const SPEC = { diameter: 48, tolerance: 0.8, holes: 7, maxDip: 0.07 };
const RADIUS = 0.34;
const MM = SPEC.diameter / (RADIUS * 2); // millimetres per scene unit
const SIZE = 256; // camera pixels
const VIEW = 0.92; // scene units the camera sees
const SPEED = 0.82;
const GAP = 1.62;
const BELT = 1.02;
const EJECT_X = 1.72;

export const DEFECTS = {
  hole: { label: 'Missing hole', geometry: { bolts: 5 } },
  small: { label: 'Too small', geometry: { radius: RADIUS * 0.955 } },
  chip: { label: 'Chipped edge', geometry: { chip: true } },
};

export function crate(color, w, d, h) {
  const t = 0.04;
  return mesh(
    merge([
      part(rbox(w, t, d), color, 0, t / 2, 0),
      part(rbox(w, h, t), color, 0, h / 2, d / 2 - t / 2),
      part(rbox(w, h, t), color, 0, h / 2, -d / 2 + t / 2),
      part(rbox(t, h, d), color, w / 2 - t / 2, h / 2, 0),
      part(rbox(t, h, d), color, -w / 2 + t / 2, h / 2, 0),
    ]),
    mats.tinted,
  );
}

export function createLine({ renderer }) {
  const group = new THREE.Group();
  const shapes = { good: flangeGeometry() };
  for (const [k, d] of Object.entries(DEFECTS)) shapes[k] = flangeGeometry(d.geometry);

  // Conveyor frame -----------------------------------------------------------
  const frame = [];
  for (const z of [-0.54, 0.54]) frame.push(part(rbox(9.1, 0.16, 0.07), 0xc6cbce, 0.1, BELT - 0.09, z));
  for (const x of [-4, -2, 0.0, 2.6, 4.3]) {
    for (const z of [-0.5, 0.5]) {
      frame.push(part(rbox(0.09, BELT - 0.16, 0.09), 0xc6cbce, x, (BELT - 0.16) / 2, z));
      frame.push(part(rod(0.08, 0.03), 0x262b31, x, 0.015, z));
    }
    frame.push(part(rbox(0.06, 0.06, 1), 0xc6cbce, x, 0.32, 0));
  }
  group.add(mesh(merge(frame), mats.tintedMetal));

  const weave = canvasTexture(64, 64, (c) => {
    c.fillStyle = '#33393f';
    c.fillRect(0, 0, 64, 64);
    c.fillStyle = '#3c434a';
    for (let i = 0; i < 64; i += 16) c.fillRect(i, 0, 2, 64);
    c.fillStyle = '#566069';
    c.fillRect(0, 29, 12, 6);
  });
  weave.wrapS = weave.wrapT = THREE.RepeatWrapping;
  const rubber = new THREE.MeshStandardMaterial({ map: weave, roughness: 0.85 });
  const belts = [];
  for (const [x0, x1] of [[-4.4, -0.52], [0.52, 4.6]]) {
    const w = x1 - x0;
    const top = mesh(new THREE.PlaneGeometry(w, 0.98), rubber.clone(), (x0 + x1) / 2, BELT, 0);
    top.rotation.x = -Math.PI / 2;
    top.castShadow = false;
    const tex = weave.clone();
    tex.repeat.set(w / 0.5, 1);
    top.material.map = tex;
    belts.push(tex);
    group.add(top);
    group.add(box(w, 0.05, 0.98, mats.dark, (x0 + x1) / 2, BELT - 0.027, 0, 0));
    for (const x of [x0, x1]) {
      const r = cyl(0.05, 1.0, mats.steel, x, BELT - 0.05, 0);
      r.rotation.x = Math.PI / 2;
      group.add(r);
    }
  }
  const light = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const plate = mesh(new THREE.BoxGeometry(0.94, 0.03, 0.98), light, 0, BELT - 0.018, 0);
  plate.castShadow = false;
  group.add(plate, box(0.98, 0.2, 1.04, mats.dark, 0, BELT - 0.14, 0));

  // Camera tower -------------------------------------------------------------
  const tower = [];
  for (const x of [-0.42, 0.42]) tower.push(part(rbox(0.09, 2.95, 0.09), 0xc6cbce, x, 1.475, -0.78));
  tower.push(part(rbox(1.0, 0.09, 0.09), 0xc6cbce, 0, 2.92, -0.78));
  tower.push(part(rbox(0.09, 0.09, 0.86), 0xc6cbce, 0, 2.82, -0.36));
  group.add(mesh(merge(tower), mats.tintedMetal));
  const cam = [];
  cam.push(part(rbox(0.26, 0.36, 0.26, 0.03), 0x262b31, 0, 2.58, 0));
  cam.push(part(rod(0.1, 0.24), 0x15181c, 0, 2.29, 0));
  cam.push(part(rod(0.115, 0.05), 0x2c55ff, 0, 2.36, 0));
  group.add(mesh(merge(cam), mats.tinted));
  const lens = mesh(new THREE.CircleGeometry(0.08, 32), mats.glass, 0, 2.165, 0);
  lens.rotation.x = Math.PI / 2;
  group.add(lens);

  // Monitor: shows the same canvas as the page panel --------------------------
  const view = document.createElement('canvas');
  view.width = view.height = 384;
  const g2 = view.getContext('2d');
  const screenTexture = new THREE.CanvasTexture(view);
  screenTexture.colorSpace = THREE.SRGBColorSpace;
  const monitor = new THREE.Group();
  monitor.add(box(0.98, 0.98, 0.07, mats.dark, 0, 0, 0, 0.03));
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: screenTexture, toneMapped: false }));
  screen.position.z = 0.037;
  monitor.add(screen);
  monitor.position.set(1.2, 2.32, -0.74);
  monitor.rotation.y = -0.16;
  group.add(monitor, box(0.5, 0.06, 0.06, mats.alu, 0.68, 2.32, -0.82));

  // Ejector and crates -------------------------------------------------------
  const ram = new THREE.Group();
  const barrel = cyl(0.09, 0.62, mats.alu, EJECT_X, BELT + 0.12, -1.02);
  barrel.rotation.x = Math.PI / 2;
  const rodMesh = cyl(0.028, 0.95, mats.steel, 0, 0, -0.42);
  rodMesh.rotation.x = Math.PI / 2;
  ram.add(rodMesh, box(0.46, 0.17, 0.05, mats.yellow, 0, 0, 0.05));
  ram.position.set(EJECT_X, BELT + 0.12, -0.66);
  group.add(barrel, ram, box(0.16, 1.0, 0.16, mats.dark, EJECT_X, 0.5, -1.02));
  const reject = crate(COLORS.ng, 1.15, 0.98, 0.5);
  reject.position.set(EJECT_X + 0.12, 0, 1.22);
  const good = crate(COLORS.blue, 1.0, 1.1, 0.62);
  good.position.set(5.22, 0, 0);
  group.add(reject, good);

  // Stack light --------------------------------------------------------------
  group.add(cyl(0.02, 0.5, mats.steel, -0.42, 3.15, -0.78));
  const lampOk = new THREE.MeshBasicMaterial({ color: COLORS.ok, toneMapped: false });
  const lampNg = new THREE.MeshBasicMaterial({ color: COLORS.ng, toneMapped: false });
  group.add(cyl(0.06, 0.13, lampOk, -0.42, 3.42, -0.78), cyl(0.06, 0.13, lampNg, -0.42, 3.56, -0.78));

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
  const inBin = [];
  const ringGeometry = new THREE.RingGeometry(0.4, 0.435, 64).rotateX(-Math.PI / 2);
  const ringOk = new THREE.MeshBasicMaterial({ color: COLORS.ok, toneMapped: false });
  const ringNg = new THREE.MeshBasicMaterial({ color: COLORS.ng, toneMapped: false });
  function take() {
    const it = free.pop() ?? { mesh: mesh(shapes.good, mats.steel), ring: new THREE.Mesh(ringGeometry, ringOk) };
    if (!it.mesh.parent) group.add(it.mesh, it.ring);
    it.mesh.visible = true;
    it.ring.visible = false;
    return it;
  }
  const release = (it) => {
    it.mesh.visible = it.ring.visible = false;
    free.push(it);
  };

  const queue = [];
  const count = { ok: 0, ng: 0 };
  const listeners = [];
  let sinceSpawn = GAP;
  let sinceBad = 0;
  let flash = 0;
  let push = 0;
  let lastOk = true;

  function spawn(x = -4.1) {
    let kind = 'good';
    if (queue.length) kind = queue.shift();
    else if (++sinceBad >= 6) kind = Object.keys(DEFECTS)[(Math.random() * 3) | 0];
    if (kind !== 'good') sinceBad = 0;
    const it = take();
    Object.assign(it, { kind, state: 'belt', seen: false, ok: true, vy: 0, vz: 0, spin: 0 });
    it.mesh.geometry = shapes[kind];
    it.mesh.rotation.set(0, Math.random() * TAU, 0);
    it.mesh.position.set(x, BELT, (Math.random() - 0.5) * 0.1);
    items.push(it);
  }
  for (let i = 0; i < 5; i++) spawn(-4.1 + (5 - i) * GAP - 0.5);
  items.forEach((it) => { if (it.mesh.position.x > 0) it.seen = true; });

  function update(dt) {
    sinceSpawn += dt * SPEED;
    if (sinceSpawn >= GAP) {
      sinceSpawn -= GAP;
      spawn();
    }
    for (const t of belts) t.offset.x -= (dt * SPEED) / 0.5;
    flash = Math.max(0, flash - dt * 5);
    light.color.setScalar(0.86 + flash * 0.9);

    let wantPush = false;
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      const p = it.mesh.position;
      if (it.state === 'belt') {
        const before = p.x;
        p.x += dt * SPEED;
        if (!it.seen && before < 0 && p.x >= 0) {
          it.seen = true;
          const result = photograph(it);
          it.ok = lastOk = result.verdict.ok;
          count[it.ok ? 'ok' : 'ng']++;
          it.ring.material = it.ok ? ringOk : ringNg;
          it.ring.visible = true;
          flash = 1;
          draw(result);
          listeners.forEach((fn) => fn({ ...result, count }));
        }
        if (!it.ok && p.x > EJECT_X - 0.12) {
          wantPush = true;
          if (push > 0.35) {
            const reach = -0.66 + 0.72 * push + 0.42;
            if (reach > p.z) p.z = reach;
          }
          if (p.z > 0.44) Object.assign(it, { state: 'fall', vz: 1.9, vy: 0.4, spin: 4 + Math.random() * 3 });
        }
        if (p.x > 4.62) Object.assign(it, { state: 'drop', vx: SPEED, vy: 0 });
      } else if (it.state === 'fall') {
        it.vy -= 7.5 * dt;
        p.y += it.vy * dt;
        p.z = Math.min(1.32, p.z + it.vz * dt);
        it.mesh.rotation.x += it.spin * dt;
        it.ring.visible = false;
        const floor = 0.1 + (inBin.length % 6) * 0.055;
        if (p.y < floor) {
          p.y = floor;
          p.x += (Math.random() - 0.5) * 0.24;
          p.z = 1.22 + (Math.random() - 0.5) * 0.2;
          it.mesh.rotation.set((Math.random() - 0.5) * 0.5, Math.random() * TAU, (Math.random() - 0.5) * 0.5);
          it.state = 'bin';
          items.splice(i, 1);
          inBin.push(it);
          if (inBin.length > 7) release(inBin.shift());
        }
      } else if (it.state === 'drop') {
        it.vy -= 7.5 * dt;
        p.x += it.vx * dt;
        p.y += it.vy * dt;
        it.mesh.rotation.z -= dt * 2.5;
        it.ring.visible = false;
        if (p.y < 0.15) {
          release(it);
          items.splice(i, 1);
        }
      }
      if (it.ring.visible) it.ring.position.set(p.x, BELT + 0.006, p.z);
    }
    push = clamp(push + (wantPush ? 6 : -3.2) * dt);
    ram.position.z = -0.66 + 0.72 * smooth(push);
    lampOk.color.setHex(lastOk ? 0x2bdc88 : 0x1c4a35);
    lampNg.color.setHex(lastOk ? 0x4d211b : 0xff5038);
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
  };
}
