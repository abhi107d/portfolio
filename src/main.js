import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { COLORS, mats, mesh, merge, part, rbox, canvasTexture, clamp, damp, lerp, smooth } from './kit.js';
import { hex } from './modbus.js';
import { createScan } from './scan.js';
import { createEye, fStop, PARTS } from './eye.js';
import { createLine, DEFECTS, SPEC } from './line.js';
import { createSort } from './sort.js';
import { createRobot } from './robot.js';
import { createBoard } from './board.js';
import { createHand } from './hand.js';
import { playClips } from './clips.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const canvas = $('#scene');
const flash = $('#flash');
const params = new URLSearchParams(location.search);
const small = Math.min(innerWidth, innerHeight) < 620;

let renderer;
try {
  if (params.has('nogl')) throw new Error('3D turned off');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch {
  document.body.classList.add('flat');
}
if (renderer) start();
playClips();

function start() {
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.localClippingEnabled = true;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 90);
  const scan = createScan({ renderer, environment, small });
  const eye = createEye({ renderer, small });
  let hall = null;

  // Where the camera stands ----------------------------------------------------
  // [position, target] at the start and end of each section, relative to its station.
  const X = { line: 0, sort: 10, robot: 19, board: 27.5, hand: 34 };
  const VIEWS = {
    scan: [[[3.4, 3.3, 5.6], [0, 0.95, 0]], [[-1.2, 4.4, 5.0], [0, 0.85, 0]]],
    line: [[[-2.6, 3.2, 8.2], [0.55, 1.5, 0]], [[3.8, 3.0, 6.9], [1.25, 1.3, 0.2]]],
    sort: [[[3.9, 3.3, 7.2], [0.0, 2.2, 0]], [[3.1, 2.5, 3.9], [0.2, 1.62, 0]]],
    robot: [[[-2.6, 2.9, 7.7], [0, 1.05, 0.3]], [[2.7, 3.1, 7.0], [0, 1.0, 0.4]]],
    board: [[[-2.2, 4.4, 6.2], [0, 1.1, 0]], [[1.7, 5.3, 5.0], [0, 1.0, 0.05]]],
    hand: [[[-1.5, 2.4, 6.9], [0, 1.9, 0]], [[1.5, 2.3, 6.2], [0, 1.9, 0]]],
  };
  // The inspection camera turns instead: heading, tilt, how far it is taken apart, and the room it needs [width, height].
  const EYE = {
    top: [{ yaw: 0.62, pitch: 0.16, apart: 0, w: 2.9, h: 3.05 }, { yaw: 0.2, pitch: 0.2, apart: 0.12, w: 3.0, h: 3.1 }],
    eye: [{ yaw: -0.74, pitch: 0.46, apart: 1, w: 6.5, h: 5.6 }, { yaw: -1.02, pitch: 0.36, apart: 1, w: 7.0, h: 5.4 }],
    contact: [{ yaw: -0.62, pitch: 0.14, apart: 0, w: 3.3, h: 3.4 }, { yaw: -0.5, pitch: 0.1, apart: 0, w: 3.3, h: 3.3 }],
  };
  const sections = $$('[data-view]').map((el) => ({ el, name: el.dataset.view, panel: el.querySelector('.panel'), seen: 1, a: 0, b: 0 }));
  let H = 1;
  let W = 1;
  let mobile = false;
  const LIFT = 0.1; // on phones the camera sits this much above the middle
  function measure() {
    W = innerWidth;
    H = innerHeight;
    mobile = W < 860;
    for (const s of sections) {
      const top = s.el.getBoundingClientRect().top + scrollY;
      const tall = s.panel.offsetHeight;
      // On phones the text is a card pinned to the bottom edge; `free` is the share of the screen above it.
      const room = mobile && s.name !== 'top' && s.name !== 'contact' ? H - tall : 0;
      s.panel.style.setProperty('--tall', `${tall}px`);
      s.a = top - room;
      s.b = Math.max(s.a, top + s.el.offsetHeight - H);
      s.free = clamp((room + s.panel.firstElementChild.offsetTop - 20) / H, 0.28, 1);
    }
    const last = sections.at(-1);
    const end = document.documentElement.scrollHeight - H;
    last.a = Math.min(last.a, end - 1);
    last.b = end;
    const lift = mobile ? LIFT : 0;
    eye.fitName({ distance: stand(EYE.top[0], 'top', 1), fov: camera.fov, aspect: W / H, height: H, top: 74, margin: mobile ? 0.05 : 0.034, high: lift, shift: mobile ? 0 : heroShift() });
    for (const el of cases) el.style.setProperty('--stick', `${Math.min(0, H - el.offsetHeight)}px`);
  }
  /** The first view sits a little right of the middle, more on narrow screens, to clear the words. */
  const heroShift = () => (W < 1280 ? 0.13 : 0.02);
  /** Distance at which the inspection camera fits its part of the screen. */
  function stand(e, place, free) {
    const tan = Math.tan((camera.fov * Math.PI) / 360) * 2;
    const wide = mobile ? (place === 'eye' ? 0.92 : 0.8) : place === 'eye' ? 0.6 : 0.46;
    const high = mobile ? (place === 'eye' ? free * 0.8 : 0.46) : place === 'eye' ? 0.86 : 0.8;
    return Math.max(e.w / (tan * (W / H) * wide), e.h / (tan * high));
  }
  const cases = $$('.case');
  const world = (name, i) => {
    const [p, t] = VIEWS[name][i];
    const x = X[name] ?? 0;
    return { p: new THREE.Vector3(p[0] + x, p[1], p[2]), t: new THREE.Vector3(t[0] + x, t[1], t[2]) };
  };
  const pose = { p: new THREE.Vector3(), t: new THREE.Vector3(), place: 'top', scene: 'eye', white: 0, shut: 0, dark: 0, shift: 1, free: 1, step: 0, yaw: 0, pitch: 0, apart: 0, far: 6 };
  const mixEye = (a, b, k, place, free) => {
    for (const key of ['yaw', 'pitch', 'apart']) pose[key] = lerp(a[key], b[key], k);
    pose.far = stand({ w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) }, place, free);
  };
  /** Texts fade out on leaving and in on arriving, so two never share the screen. */
  function fade(y) {
    sections.forEach((s, i) => {
      const before = sections[i - 1];
      const after = sections[i + 1];
      let o = 1;
      if (before && y < s.a) o = smooth(((y - before.b) / (s.a - before.b) - 0.5) * 2.4);
      else if (after && y > s.b && after.name !== 'contact') o = 1 - smooth(((y - s.b) / (after.a - s.b)) * 2.2);
      if (o === s.seen) return;
      s.seen = o;
      s.panel.style.setProperty('--o', o.toFixed(3));
      s.panel.style.visibility = o ? '' : 'hidden';
    });
  }
  /** Camera pose for one scroll position. */
  function poseAt(y) {
    let i = 0;
    while (i < sections.length - 1 && y >= sections[i + 1].a) i++;
    const s = sections[i];
    const next = sections[i + 1];
    pose.white = pose.shut = 0;
    pose.dark = s.name === 'top' ? 0 : 1;
    pose.shift = s.name === 'top' ? 0 : 1;
    pose.place = s.name;
    pose.free = next ? lerp(s.free, next.free, smooth(clamp((y - s.b) / (next.a - s.b)))) : 1;
    if (y <= s.b || !next) {
      const k = s.b > s.a ? clamp((y - s.a) / (s.b - s.a)) : 0;
      pose.step = k;
      if (EYE[s.name]) {
        // The first third of the walk-through finishes the turn, so the parts settle before the reading starts.
        mixEye(...EYE[s.name], k, s.name, s.free);
      } else {
        const a = world(s.name, 0);
        const b = world(s.name, 1);
        pose.p.lerpVectors(a.p, b.p, k);
        pose.t.lerpVectors(a.t, b.t, k);
      }
    } else {
      const k = clamp((y - s.b) / (next.a - s.b));
      const a = EYE[s.name] ? null : world(s.name, 1);
      const b = EYE[next.name] ? null : world(next.name, 0);
      if (s.name === 'scan') {
        // Fly into the projector; the white frame hides the change of scene.
        pose.white = smooth(1 - Math.abs(k - 0.5) / 0.32);
        if (k < 0.5) {
          const e = Math.pow(k * 2, 2.2);
          pose.p.lerpVectors(a.p, scan.lens, e * 0.86);
          pose.t.lerpVectors(a.t, scan.lens, smooth(k * 2.6));
        } else {
          const e = smooth((k - 0.5) * 2);
          pose.place = 'line';
          pose.p.copy(b.p).add(new THREE.Vector3(1.6 * (1 - e), 1.7 * (1 - e), -3.2 * (1 - e)));
          pose.t.copy(b.t);
        }
      } else if (next.name === 'contact') {
        // The project sheet covers the picture here, so the cut is never seen.
        if (k > 0.5) {
          pose.place = 'contact';
          mixEye(...EYE.contact, 0, 'contact', 1);
        } else {
          pose.p.copy(a.p);
          pose.t.copy(a.t);
        }
      } else if (s.name === 'top') {
        // Lights off, and the camera comes apart.
        const e = smooth(k);
        pose.dark = smooth(k * 1.7 - 0.15);
        pose.shift = e;
        mixEye(EYE.top[1], EYE.eye[0], e, 'eye', pose.free);
        pose.far = lerp(stand(EYE.top[1], 'top', s.free), stand(EYE.eye[0], 'eye', next.free), e);
        if (k > 0.45) pose.place = 'eye';
      } else if (s.name === 'eye') {
        // Back together, then into the lens as the aperture closes. It opens again on the scanner.
        if (k < 0.5) {
          const e = smooth(k * 2.3);
          mixEye(EYE.eye[1], { yaw: 0, pitch: 0, apart: 0, w: 3, h: 3 }, e, 'eye', pose.free);
          const near = Math.pow(clamp(k * 2.6 - 0.3), 2);
          pose.far = lerp(pose.far, 2.1, near);
          pose.shift = 1 - smooth(k * 2.2);
          pose.shut = smooth((k - 0.26) / 0.22);
          pose.step = 1;
        } else {
          const e = smooth((k - 0.5) * 2);
          pose.place = 'scan';
          pose.shut = 1 - smooth((k - 0.53) / 0.4);
          pose.p.copy(b.p).add(new THREE.Vector3(-1.4 * (1 - e), 2.2 * (1 - e), 1.2 * (1 - e)));
          pose.t.copy(b.t);
        }
      } else {
        const e = smooth(k);
        pose.p.lerpVectors(a.p, b.p, e);
        pose.t.lerpVectors(a.t, b.t, e);
        const far = Math.sin(Math.PI * e) * a.p.distanceTo(b.p) * 0.16;
        pose.p.y += far * 0.35;
        pose.p.z += far;
        if (k > 0.5) pose.place = next.name;
      }
    }
    pose.scene = EYE[pose.place] ? 'eye' : pose.place === 'scan' ? 'scan' : 'hall';
    return pose;
  }

  // The factory hall ---------------------------------------------------------------
  function buildHall() {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(COLORS.hall);
    scene.fog = new THREE.Fog(COLORS.hall, 13, 40);
    scene.environment = environment;
    scene.environmentIntensity = 0.62;
    const sun = new THREE.DirectionalLight(0xfff6ea, 2.5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
    Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 6, bottom: -6, near: 2, far: 30 });
    sun.shadow.bias = -0.0003;
    sun.shadow.normalBias = 0.02;
    sun.shadow.radius = 5;
    scene.add(sun, sun.target);
    const sky = new THREE.HemisphereLight(0xffffff, 0xaab2b6, 0.55);
    scene.add(sky);

    const floorMaterial = new THREE.MeshStandardMaterial({ color: COLORS.floor, roughness: 0.62, metalness: 0.02 });
    const floor = mesh(new THREE.PlaneGeometry(160, 100), floorMaterial, 12, 0, 0);
    floor.rotation.x = -Math.PI / 2;
    floor.castShadow = false;
    scene.add(floor);

    // Walkway lines and names painted on the floor.
    const paint = (w, d, x, z, material) => {
      const m = mesh(new THREE.PlaneGeometry(w, d), material, x, 0.004, z);
      m.rotation.x = -Math.PI / 2;
      m.castShadow = false;
      scene.add(m);
    };
    const yellow = new THREE.MeshStandardMaterial({ color: 0xe9b325, roughness: 0.7 });
    paint(56, 0.09, 17, 2.9, yellow);
    paint(56, 0.09, 17, 4.9, yellow);
    const words = { line: 'INSPECTION LINE', sort: 'GRAIN SORTER', robot: 'ROBOT CELL', board: 'BOARD INSPECTION', hand: 'SIGN-BRIDGE' };
    for (const [k, text] of Object.entries(words)) {
      const map = canvasTexture(1024, 128, (c) => {
        c.fillStyle = '#ffffff';
        c.font = '800 92px "Archivo Variable", sans-serif';
        if ('fontStretch' in c) c.fontStretch = 'expanded';
        c.textAlign = 'center';
        c.fillText(text, 512, 98, 1000);
      });
      paint(5.6, 0.7, X[k] + 0.2, 3.9, new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.7, opacity: 0.92 }));
    }

    // Columns and light strips along the back.
    const frame = [];
    for (let x = -14; x <= 49; x += 7) {
      frame.push(part(rbox(0.34, 6.6, 0.34), 0xb7bfc3, x, 3.3, -6.6));
      frame.push(part(rbox(0.6, 0.12, 0.6), 0x8f989d, x, 0.06, -6.6));
    }
    frame.push(part(rbox(68, 0.36, 0.24), 0xb7bfc3, 17, 6.4, -6.6));
    scene.add(mesh(merge(frame), mats.tinted));
    const strip = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, fog: false });
    for (let x = -10.5; x <= 46; x += 7) {
      const s = mesh(new THREE.BoxGeometry(4.6, 0.07, 0.14), strip, x, 6.1, -6.45);
      s.castShadow = false;
      scene.add(s);
    }

    const stations = { line: createLine({ renderer }), sort: createSort(), robot: createRobot(), board: createBoard({ renderer }), hand: createHand() };
    for (const [k, s] of Object.entries(stations)) {
      s.group.position.x = X[k];
      scene.add(s.group);
    }

    /** Keep the sun and its shadow over the station in view. */
    function light(x) {
      const snapped = Math.round(x * 20) / 20;
      sun.target.position.set(snapped, 0.8, 0);
      sun.position.set(snapped - 4.5, 11, 7);
    }
    return { scene, light, ...stations };
  }

  // Read-outs and controls ------------------------------------------------------------
  function wire() {
    const { line, sort, robot, board, hand } = hall;

    $('#line-view').append(line.view);
    line.view.setAttribute('role', 'img');
    line.view.setAttribute('aria-label', 'Picture from the inspection camera with the measured outline');
    line.onResult(({ m, verdict, count }) => {
      $('#line-size').textContent = `${m.diameter.toFixed(1)} mm`;
      $('#line-holes').textContent = `${m.holes} of ${SPEC.holes}`;
      $('#line-why').textContent = verdict.reason;
      const v = $('#line-verdict');
      v.textContent = verdict.ok ? 'OK' : 'NG';
      v.dataset.ok = verdict.ok;
      $('#line-count').textContent = `${count.ok} passed, ${count.ng} rejected`;
    });
    $$('[data-defect]').forEach((b) =>
      b.addEventListener('click', () => {
        play();
        line.send(b.dataset.defect);
        $('#line-note').textContent = `${DEFECTS[b.dataset.defect].label}: on its way to the camera.`;
      }),
    );

    $('#sort-view').append(sort.view);
    sort.view.setAttribute('role', 'img');
    sort.view.setAttribute('aria-label', 'Line-scan picture of the falling grains, with the bad ones boxed in red');
    const names = { dark: 'discoloured grains', broken: 'broken grains', stone: 'stones' };
    $$('[data-grain]').forEach((b) =>
      b.addEventListener('click', () => {
        play();
        sort.drop(b.dataset.grain);
        $('#sort-note').textContent = `A handful of ${names[b.dataset.grain]} is on its way down the feeder.`;
      }),
    );
    sort.onCount(({ count, last }) => {
      if (place !== 'sort') return;
      $('#sort-checked').textContent = count.checked.toLocaleString('en-IN');
      $('#sort-removed').textContent = count.removed.toLocaleString('en-IN');
      $('#sort-lost').textContent = count.lost.toLocaleString('en-IN');
      if (last) $('#sort-last').textContent = `${last.reason}, nozzle ${last.nozzle}`;
    });

    const drive = $('#drive');
    drive.addEventListener('click', () => {
      play();
      robot.setManual(!robot.manual);
      drive.setAttribute('aria-pressed', robot.manual);
      drive.textContent = robot.manual ? 'Back to automatic' : 'Drive the arm';
      $('#robot-note').textContent = robot.manual
        ? matchMedia('(hover: none)').matches ? 'Tap a part to pick it up, then tap an empty place.' : 'Move over the table. Click a part to pick it up, click an empty place to put it down.'
        : 'The arm is running its own pick-and-place job.';
    });
    const cells = $$('#joints dd');
    setInterval(() => {
      if (place !== 'robot' || document.hidden) return;
      robot.joints().forEach((a, i) => (cells[i].textContent = `${a.toFixed(1)}°`));
      $('#frame').textContent = hex(robot.frame());
    }, 110);

    $('#board-view').append(board.view);
    board.view.setAttribute('role', 'img');
    board.view.setAttribute('aria-label', 'Board picture stitched from the camera tiles, with differences boxed in red');
    board.onTile(({ index, tiles, found }) => {
      $('#board-tile').textContent = `${index + 1} of ${tiles}`;
      const v = $('#board-verdict');
      v.textContent = found ? 'NG' : 'OK';
      v.dataset.ok = !found;
    });
    const note = $('#board-note');
    const remove = (c) => {
      play();
      board.toggle(c);
      note.textContent = `You removed ${/^[aeiouL]/.test(c.name) ? 'an' : 'a'} ${c.name}. The camera finds it on its next pass.`;
      $('#board-restore').hidden = false;
    };
    $('#board-random').addEventListener('click', () => {
      const left = board.components.filter((c) => c.present);
      if (left.length) remove(left[(Math.random() * left.length) | 0]);
    });
    $('#board-restore').addEventListener('click', (e) => {
      board.restore();
      e.target.hidden = true;
      note.textContent = 'All components are back.';
    });

    const signs = $$('[data-sign]');
    signs.forEach((b) =>
      b.addEventListener('click', () => {
        play();
        hand.show(b.dataset.sign);
        signs.forEach((o) => o.setAttribute('aria-pressed', o === b));
      }),
    );
    hand.onRead(({ label, fingers }) => {
      $('#sign-label').textContent = label;
      $$('#fingers i').forEach((el, i) => (el.dataset.up = fingers[i]));
    });

    // Pointer on the 3D picture itself.
    const ray = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const hit = new THREE.Vector3();
    const cast = (e) => {
      mouse.set((e.clientX / W) * 2 - 1, 1 - (e.clientY / H) * 2);
      ray.setFromCamera(mouse, camera);
    };
    const aim = () => {
      ray.ray.origin.x -= X.robot;
      const ok = ray.ray.intersectPlane(robot.plane, hit);
      ray.ray.origin.x += X.robot;
      if (ok) robot.aim(hit);
      return ok;
    };
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      if (place === 'robot' && robot.manual) {
        cast(e);
        aim();
      }
      if (place === 'board') {
        cast(e);
        canvas.style.cursor = e.target === canvas && board.pick(ray) ? 'pointer' : '';
      } else canvas.style.cursor = place === 'robot' && robot.manual ? 'crosshair' : '';
    });
    canvas.addEventListener('click', (e) => {
      cast(e);
      if (place === 'robot' && robot.manual && aim()) robot.press();
      if (place === 'board') {
        const c = board.pick(ray);
        if (c) remove(c);
      }
    });
  }

  // The aperture slider, with the picture it gives.
  const [sharp, soft] = $$('#shot canvas');
  const opening = $('#aperture');
  function expose() {
    const f = fStop(+opening.value / 100);
    eye.open = +opening.value / 100;
    const light = ((4 / f) ** 2) ** (1 / 2.2); // one stop is twice the light, shown on a gamma curve
    $('#shot').style.setProperty('--light', light.toFixed(2));
    $('#shot').style.setProperty('--blur', `${Math.max(0, 11 / f - 1.4).toFixed(2)}px`);
    $('#stop').textContent = `f/${f < 9.95 ? f.toFixed(1) : f.toFixed(0)}`;
    $('#stop-note').textContent = f < 2.4 ? 'Too bright, and the parts behind are blurred.' : f < 3.2 ? 'Bright. The parts behind are soft.' : f < 6.3 ? 'Good light, and the depth is sharp enough.' : f < 9.5 ? 'All sharp, but getting dark.' : 'All sharp, but too dark to measure.';
  }
  opening.addEventListener('input', expose);
  eye.photograph(sharp, soft);
  expose();
  canvas.addEventListener('click', () => {
    if (place !== 'top' && place !== 'contact') return;
    play();
    eye.snap();
  });

  // Labels that follow the parts.
  const tags = PARTS.filter((p) => p.tag).map((p) => ({ part: p, el: $(`#parts [data-part="${p.name}"]`) }));
  const spot = new THREE.Vector3();
  function label3d(p) {
    const o = p.place === 'eye' && p.scene === 'eye' ? smooth((p.apart - 0.93) / 0.07) * (p.dark > 0.98) : 0;
    $('#parts').style.opacity = o;
    $('#parts').style.visibility = o ? 'visible' : '';
    if (!o) return;
    const now = Math.min(tags.length - 1, Math.floor(p.step * tags.length));
    tags.forEach(({ part, el }, i) => {
      eye.anchor(part, spot).project(camera);
      el.style.translate = `${(((spot.x + 1) / 2) * W).toFixed(1)}px ${(((1 - spot.y) / 2) * H).toFixed(1)}px`;
      el.toggleAttribute('data-now', i === now);
    });
  }

  // Motion on and off --------------------------------------------------------------------
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = calm.matches;
  const motion = $('#motion');
  const label = () => {
    motion.textContent = paused ? 'Play motion' : 'Pause motion';
    document.body.dataset.still = paused;
  };
  function play() {
    if (!paused) return;
    paused = false;
    label();
  }
  motion.hidden = false;
  motion.addEventListener('click', () => {
    paused = !paused;
    label();
  });
  label();

  // Frame loop --------------------------------------------------------------------------
  let place = 'top';
  let was = scrollY;
  const marks = $$('#ruler a');
  let marked = '';
  /** Show on the ruler which part of the page is in view. */
  function mark(covered) {
    let now = place;
    if (covered.top < H * 0.5 && covered.bottom > H * 0.5) now = $('#experience').getBoundingClientRect().top < H * 0.6 ? 'experience' : 'work';
    if (now === marked) return;
    marked = now;
    for (const a of marks) a.toggleAttribute('data-here', a.hash === `#${now}`);
  }
  let y = scrollY;
  let ratio = Math.min(devicePixelRatio || 1, small ? 1.6 : 2);
  const best = ratio;
  let slow = 0;
  let frames = 0;
  function resize() {
    measure();
    renderer.setPixelRatio(ratio);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    scan.setPointScale(H * ratio);
  }
  addEventListener('resize', resize);
  if (document.fonts) document.fonts.ready.then(measure);
  new ResizeObserver(measure).observe(document.body);

  function frame(dt) {
    y = calm.matches || Math.abs(scrollY - y) > H * 5 ? scrollY : damp(y, scrollY, 7, dt);
    if (Math.abs(scrollY - y) < 0.4) y = scrollY;
    const p = poseAt(y);
    fade(scrollY);
    if (p.scene === 'hall' && !hall) build();
    place = p.place;
    document.body.dataset.place = place;
    flash.style.opacity = p.white;

    // Keep the picture clear of the text: right of it on wide screens, above it on phones.
    const aspect = W / H;
    const wide = mobile ? 0 : lerp(heroShift(), p.place === 'eye' || (p.place === 'top' && p.shift) ? 0.212 : 0.2, p.shift);
    const high = mobile ? (p.place === 'top' || p.place === 'contact' ? LIFT : 0.5 - (p.free + 56 / H) / 2) : 0;
    if (p.scene === 'eye') {
      camera.position.set(0, 0, p.far);
      camera.lookAt(0, 0, 0);
    } else {
      const fit = mobile ? clamp(0.86 / aspect, 1, 1.75) : clamp(1.72 / aspect, 0.92, 1.4);
      camera.position.copy(p.p).sub(p.t).multiplyScalar(p.white > 0 && p.scene === 'scan' ? 1 : fit).add(p.t);
      camera.lookAt(p.t);
    }
    camera.setViewOffset(W, H, -wide * W, high * H, W, H);
    iris(p.shut, W / 2 + wide * W, H / 2 - high * H);

    const covered = cover.getBoundingClientRect();
    document.body.classList.toggle('sheeted', covered.top <= 50 && covered.bottom > 60);
    if (Math.abs(scrollY - was) > 6) {
      document.body.classList.toggle('down', scrollY > was);
      was = scrollY;
    }
    mark(covered);
    if (p.scene !== 'eye') $('#parts').style.visibility = '';
    if (covered.top <= 0 && covered.bottom >= H) return;
    const step = paused ? 0 : dt;
    if (p.scene === 'eye') {
      eye.scene.background.lerpColors(daylight, night, p.dark);
      eye.name.visible = p.dark < 1;
      eye.name.material.opacity = 1 - p.dark;
      eye.update(step, { yaw: p.yaw, pitch: p.pitch, apart: p.apart, dark: p.dark, aim, follow: p.place === 'eye' ? 0.25 : 1, tight: smooth(p.shut * 1.6) });
      camera.updateMatrixWorld();
      eye.body.updateMatrixWorld();
      renderer.render(eye.scene, camera);
      label3d(p);
    } else if (p.scene === 'scan') {
      scan.update(step);
      renderer.render(scan.scene, camera);
    } else {
      for (const k of Object.keys(X)) {
        const s = hall[k];
        s.group.visible = Math.abs(X[k] - p.t.x) < 9;
        if (s.group.visible) s.update(step);
      }
      hall.light(p.t.x);
      renderer.render(hall.scene, camera);
    }
  }
  const daylight = new THREE.Color(COLORS.hall);
  const night = new THREE.Color(0x0c1017);

  // The inspection camera looks at the pointer.
  let aim = null;
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'touch') aim = { x: (e.clientX / W) * 2 - 1, y: 1 - (e.clientY / H) * 2 };
  });
  document.documentElement.addEventListener('pointerleave', () => (aim = null));

  /** Nine blades closing over the screen. */
  const blind = $('#iris');
  function iris(shut, x, y) {
    blind.style.visibility = shut ? 'visible' : '';
    if (!shut) return;
    const r = Math.hypot(W, H) * 0.8 * (1 - shut);
    const turn = shut * 1.5;
    const points = Array.from({ length: 10 }, (_, i) => {
      const a = turn - ((i % 9) / 9) * Math.PI * 2;
      return `${(x + Math.cos(a) * r).toFixed(1)}px ${(y + Math.sin(a) * r).toFixed(1)}px`;
    });
    blind.style.clipPath = `polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${points.join(', ')}, 0 0)`;
  }

  const cover = $('#work');

  function build() {
    if (hall) return;
    hall = buildHall();
    wire();
    // With motion off, run ahead a little so every station shows a result.
    if (paused) for (const k of Object.keys(X)) for (let t = 0; t < 9; t += 1 / 30) hall[k].update(1 / 30);
  }

  // A graphics driver can drop the picture at any time: fall back to the plain page.
  let lost = false;
  canvas.addEventListener('webglcontextlost', () => {
    lost = true;
    document.body.classList.add('flat');
    for (const s of sections) s.panel.removeAttribute('style');
  });

  let last = performance.now();
  function loop(now) {
    if (lost) return;
    const real = now - last;
    last = now;
    frame(Math.min(real / 1000, 0.05));
    // Lower the resolution on slow graphics cards, raise it again when there is room.
    if (real < 200 && !document.hidden) {
      slow += real;
      if (++frames === 45) {
        const mean = slow / frames;
        const want = mean > 27 ? Math.max(0.65, ratio * 0.82) : mean < 17.5 && ratio < best ? Math.min(best, ratio * 1.1) : ratio;
        if (Math.abs(want - ratio) > 0.02) {
          ratio = want;
          resize();
        }
        slow = frames = 0;
      }
    }
    requestAnimationFrame(loop);
  }

  // The name is drawn with the page's own font, so wait for it.
  const font = document.fonts?.load('800 100px "Archivo Variable"') ?? Promise.resolve();
  Promise.race([font, new Promise((done) => setTimeout(done, 1500))]).then(() => {
    eye.fontReady();
    resize();
    frame(0.016);
    document.body.classList.add('ready');
    requestAnimationFrame(loop);
  });
  // Build the hall once the first picture is up, and warm up its shaders.
  const later = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 250));
  Promise.resolve(document.fonts?.ready).then(() =>
    later(() => {
      build();
      renderer.compileAsync?.(scan.scene, camera);
      renderer.compileAsync?.(hall.scene, camera);
    }, { timeout: 1200 }),
  );

  if (params.has('test')) {
    // Hooks for the automated checks: advance time without waiting for it.
    window.site = {
      run(seconds, to = scrollY) {
        scrollTo({ top: to, behavior: 'instant' });
        y = to;
        for (let t = 0; t < seconds; t += 1 / 30) frame(1 / 30);
        return { place, ratio, calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
      },
      at: (name, k = 0) => {
        const s = sections.find((o) => o.name === name);
        return Math.round(lerp(s.a, s.b, k));
      },
      get hall() {
        return hall;
      },
      camera,
      X,
      eye,
      aim: (x, y) => (aim = x == null ? null : { x, y }),
    };
  }
}
