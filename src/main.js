import * as THREE from 'three';
import { Spring, clamp, lerp, smooth } from './kit.js';
import { hallLight, softenShadows } from './light.js';
import { createPicture } from './picture.js';
import { createHall } from './hall.js';
import { track } from './path.js';
import { hex } from './modbus.js';
import { createScan } from './scan.js';
import { createEye, fStop, TAGS } from './eye.js';
import { createLine, DEFECTS, SPEC } from './line.js';
import { createSort } from './sort.js';
import { createRobot } from './robot.js';
import { createBoard } from './board.js';
import { createHand } from './hand.js';
import { createGauge } from './gauge.js';
import { RESTS, restOf, stackOf, stepAt } from './years.js';
import { createMe, towards } from './me.js';
import { playClips } from './clips.js';
import { startDemos } from './demos.js';
import { along, createStops, spread, through } from './stops.js';
import { startTools } from './tools.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const canvas = $('#scene');
const veil = $('#veil');
const params = new URLSearchParams(location.search);
const small = Math.min(innerWidth, innerHeight) < 620;

let renderer;
try {
  if (params.has('nogl')) throw new Error('3D turned off');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, depth: false, powerPreference: 'high-performance' });
} catch {
  document.body.classList.add('flat');
}
const demos = startDemos(renderer ? start() : undefined);
playClips();
startTools();

function grade(gl) {
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  if (/swiftshader|llvmpipe|software|basic render/i.test(name)) return 0;
  return small || /intel|mali|adreno|powervr|videocore/i.test(name) ? 1 : 2;
}

function start() {
  // 2: all effects. 1: no mirror in the floor, simpler shade. 0: plain picture, for computers without a graphics card.
  const quality = params.has('q') ? +params.get('q') : grade(renderer.getContext());
  softenShadows([5, 9, 14][quality]);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.localClippingEnabled = true;
  renderer.info.autoReset = false;
  const picture = createPicture(renderer, { quality });
  const environment = hallLight(renderer);

  const FOV = 34;
  const CLOSE = 24; // the VizBot camera is seen from further away, so it keeps its true proportions
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.25, 80);
  const scan = createScan({ renderer, environment, small });
  const eye = createEye({ renderer, small });
  const years = stackOf();
  let gauge = null; // both are built after the first picture is up
  let hall = null;

  // Where the camera stands ----------------------------------------------------
  // [position, target] at the start and end of each section, relative to its station.
  const X = { line: 0, sort: 10, robot: 19, board: 27.5, hand: 34 };
  const VIEWS = {
    scan: [[[3.9, 2.9, 6.6], [0.05, 1.62, 0.1]], [[1.6, 3.6, 5.0], [0, 0.85, 0]]],
    line: [[[-2.6, 3.2, 8.2], [0.55, 1.5, 0]], [[3.8, 3.0, 6.9], [1.25, 1.3, 0.2]]],
    sort: [[[4.0, 3.5, 8.0], [-0.12, 2.32, 0]], [[3.3, 2.65, 4.45], [0.06, 1.7, 0]]],
    robot: [[[-3.0, 2.9, 8.1], [-0.35, 1.05, 0.3]], [[2.3, 3.2, 7.9], [-0.5, 1.0, 0.4]]],
    board: [[[-2.4, 4.6, 6.6], [-0.1, 1.1, 0]], [[1.7, 5.6, 5.4], [-0.1, 1.0, 0.05]]],
    hand: [[[-1.5, 2.4, 6.9], [0, 1.9, 0]], [[1.5, 2.3, 6.2], [0, 1.9, 0]]],
  };
  // The height gauge: where the camera looks at, and from where, for each step of the list. The first two follow the top of the stack.
  const YEARS = {
    from: [[0.1, 0.3, 0], [-1.9, 1.6, 7.6]],
    steps: [
      [[-0.06, -0.12, 0], [-1.1, 1.15, 5.9], [-0.6, 0.95, 5.5]],
      [[-0.02, -0.16, 0], [0.5, 0.88, 6.1], [1.0, 0.74, 5.9]],
      [[-0.06, 4.4, 0], [-0.3, 1.25, 5.8], [0.25, 1.1, 5.6]],
      [[0, 2.2, 0.2], [0.5, 2.75, 5.95], [1.1, 2.4, 5.8]],
      [[0.1, 2.82, 0], [-1.7, 1.7, 11.1], [-2.4, 1.9, 11.2]],
    ],
  };
  // The inspection camera turns instead: heading, tilt, how far it is taken apart, and the room it needs [width, height].
  const EYE = {
    top: [{ yaw: -0.7, pitch: 0.1, apart: 0, w: 2.62, h: 2.64 }, { yaw: -0.82, pitch: 0.18, apart: 0.12, w: 2.6, h: 2.7 }],
    eye: [{ yaw: -0.98, pitch: 0.36, apart: 1, w: 5.95, h: 4.6 }, { yaw: -1.16, pitch: 0.28, apart: 1, w: 6.4, h: 4.4 }],
    contact: [{ yaw: -0.6, pitch: 0.12, apart: 0, w: 2.1, h: 2.6 }, { yaw: -0.46, pitch: 0.08, apart: 0, w: 2.1, h: 2.55 }],
  };
  // A phone is tall and narrow: the open camera stands more upright, and both trays have to fit beside the robot.
  const PHONE = {
    eye: [{ yaw: -0.66, pitch: 0.78, apart: 1, w: 4.7, h: 5.3 }, { yaw: -0.82, pitch: 0.7, apart: 1, w: 5.1, h: 5.1 }],
    robot: [[[-2.2, 3.5, 8.9], [0, 1.0, 0.4]], [[1.8, 3.7, 8.8], [-0.06, 0.95, 0.5]]],
    years: {
      from: [[0.1, 0.2, 0], [-1.9, 1.8, 8.4]],
      steps: [
        [[0.03, -0.1, 0], [-1.2, 1.42, 7.6], [-0.65, 1.18, 7.4]],
        [[0.03, -0.1, 0], [0.5, 1.2, 7.6], [1.0, 1.05, 7.4]],
        [[0.08, 4.35, 0], [-0.4, 1.5, 7.2], [0.3, 1.3, 7.0]],
        [[0.1, 2.2, 0.2], [0.6, 3.4, 7.7], [1.2, 3.0, 7.6]],
        [[0.1, 2.95, 0], [-1.7, 1.8, 11.8], [-2.4, 2.0, 11.9]],
      ],
    },
  };
  const sections = $$('[data-view]').map((el) => ({
    el, name: el.dataset.view, panel: el.querySelector('.panel'), seen: 1, a: 0, b: 0,
    pages: !!el.querySelector('.show'), // on phones its words come in two steps
    covered: !!el.nextElementSibling?.matches('.cover'), // the plain part of the page slides over it
  }));
  const covers = $$('.cover');
  const jobs = $$('.jobs li').map((el) => ({ el, more: el.querySelector('.more') }));
  let H = 1;
  let W = 1;
  let narrow = false; // a phone or a small tablet: the words come in two steps, on the lower edge
  let mobile = false; // ... and it is held upright, so the picture goes above them
  let paged = false; // a phone with a touch screen: every swipe ends on the next view
  const touch = matchMedia('(pointer: coarse)');
  const stops = createStops();
  const holder = $('#avatar');
  const portrait = { size: 0, drawn: 0 };
  const HEAD = 56; // height of the menu
  const NAME = 116; // ... and of the big name, on phones
  const SHUT = 0.15; // the part of a screen in which the open camera starts to close, before the next section comes
  function measure() {
    W = innerWidth;
    H = innerHeight;
    narrow = W < 860;
    mobile = narrow && H > W * 0.9;
    paged = touch.matches && (narrow || H < 560);
    // Room for the longest step, so the list keeps its place while its steps open and close.
    const list = jobs[0].el.parentElement;
    const tall = jobs.map((j) => j.more.firstElementChild.scrollHeight);
    if (narrow) list.style.removeProperty('--most');
    else list.style.setProperty('--most', `${jobs.reduce((sum, j) => sum + j.el.offsetHeight - j.more.offsetHeight, 0) + Math.max(...tall)}px`);
    for (const s of sections) {
      s.a = s.el.getBoundingClientRect().top + scrollY;
      s.b = Math.max(s.a, s.a + s.el.offsetHeight - H);
      // On phones the text lies on the lower edge; `free` is the share of the screen above it.
      const first = Math.min(...[...s.panel.children].map((el) => el.offsetTop));
      s.text = s.panel.offsetHeight - first;
      s.free = mobile ? clamp(first / H, 0.35, 1) : 1;
      s.panel.style.setProperty('--text', `${s.text}px`);
      const top = s.name === 'top' || s.name === 'contact' ? NAME : HEAD;
      s.high = mobile ? 0.5 - (s.free + top / H) / 2 : s.name === 'top' ? -0.03 : 0;
    }
    const last = sections.at(-1);
    const end = document.body.offsetHeight - H; // not scrollHeight: words that are still to rise make that too long
    last.a = Math.min(last.a, end - 1);
    last.b = end;
    const { free, high } = sections[0];
    eye.fitName({ distance: stand(EYE.top[0], 'top', free), fov: CLOSE, aspect: W / H, height: H, top: 74, margin: mobile ? 0.05 : 0.034, high, shift: mobile ? 0 : heroShift() });
    portrait.size = holder.offsetWidth;
    stack();
    plan();
    stops.set(paged ? views() : []);
  }
  /**
   * Every view of the page on a phone, from top to bottom, as the scroll position where it is complete. None of them
   * depends on the browser's own bars, which come and go while the page scrolls.
   */
  function views() {
    const [room, full] = [stops.room(), stops.full()];
    const list = [];
    const add = (name, ...at) => at.forEach((y, i) => list.push({ name: `${name} ${i + 1}`, y }));
    const box = (el) => {
      let top = 0;
      for (let o = el; o; o = o.offsetParent) top += o.offsetTop; // where it is without its entrance
      return { top, bottom: top + el.offsetHeight };
    };
    const scenes = (from, to) => {
      for (const s of sections.slice(sections.findIndex((o) => o.name === from), sections.findIndex((o) => o.name === to) + 1)) {
        const h = s.el.offsetHeight;
        if (s.name === 'top' || s.name === 'contact') add(s.name, s.a);
        else if (s.name === 'experience') add(s.name, ...RESTS.map((_, i) => s.a + (h - (room + full) / 2) * [0.01, restOf(1), restOf(2), restOf(3), 0.99][i]));
        else add(s.name, ...spread(s.a, s.a + h - full * (s.name === 'eye' ? 1 + SHUT : 1), room * 1.25)); // the words, then what to try
      }
    };
    scenes('top', 'hand');
    add('work', box(covers[0]).top);
    deck.forEach((c, i) => {
      const end = c.top - c.stick;
      add(`case ${i + 1}`, ...(c.stick < 8 ? spread(c.top - c.line, end, room) : [end])); // a card taller than the screen is two views
    });
    scenes('experience', 'experience');
    const rows = new Map(); // cards side by side are one view
    for (const { top, bottom } of $$('.cards li').map(box)) rows.set(top, Math.max(bottom, rows.get(top) ?? 0));
    const [first, ...others] = [...rows].map(([top, bottom]) => ({ top, bottom }));
    add('more', Math.min(Math.max(box($('#more-h')).top - 64, first.bottom + 14 - room), first.top - 14));
    others.forEach((b, i) => add(`more ${i + 2}`, ...through(b.top, b.bottom, room)));
    const map = box($('.map'));
    add('tools', ...along($$('.node').map(box), box($('#tools-h')).top - 64, map.bottom + 20 - room, room, HEAD + $('.picks').offsetHeight));
    scenes('contact', 'contact');
    return list;
  }
  /** The first view sits between the words on the left and the portrait on the right; on narrow screens both are left. */
  const heroShift = () => (W < 1280 ? 0.15 : 0.02);
  /** Distance at which the inspection camera fits its part of the screen. */
  function stand(e, place, free) {
    const tan = Math.tan((CLOSE * Math.PI) / 360) * 2;
    const wide = mobile ? (place === 'eye' ? 0.92 : 0.8) : place === 'eye' ? 0.6 : 0.46;
    const high = mobile ? (place === 'eye' ? free * 0.84 : (free - NAME / H) * 0.94) : place === 'eye' ? 0.86 : 0.8;
    return Math.max(e.w / (tan * (W / H) * wide), e.h / (tan * high));
  }
  /** One continuous move per scene, through every view, at the scroll position where it belongs. */
  let path = {};
  function plan() {
    const at = Object.fromEntries(sections.map((s) => [s.name, s]));
    const between = (a, b, k) => lerp(at[a].b, at[b].a, k);
    const view = (name, i) => ((mobile && PHONE[name]) || VIEWS[name])[i].map(([x, y, z]) => [x + (X[name] ?? 0), y, z]).flat();
    const from = (v, d) => v.map((c, i) => c + (d[i] ?? 0));
    const turn = (e, place, free, more, follow) => [e.yaw, e.pitch, e.apart, stand(e, place, free), more, follow];
    const open = mobile ? PHONE.eye : EYE.eye;
    const shut = { yaw: 0, pitch: 0, apart: 0, w: 3, h: 3 };
    const inside = turn(shut, 'eye', at.eye.free, 0, 0.25);
    inside[3] = 2.1;
    const flight = view('scan', 1);
    const core = [...scan.core.toArray(), ...scan.core.toArray()];
    const close = at.eye.b - H * (paged ? SHUT : 0.3); // the camera starts to go back together
    at.eye.last = close;
    const early = H * 0.13; // between two stations the walk starts a little before the words are gone
    const hall = [[between('scan', 'line', 0.5), from(view('line', 0), [1.6, 1.7, -3.2])]];
    const stations = ['line', 'sort', 'robot', 'board', 'hand'];
    stations.forEach((name, i) => {
      hall.push([at[name].a + (i ? early : 0), view(name, 0)], [at[name].b - (stations[i + 1] ? early : 0), view(name, 1)]);
      const next = stations[i + 1];
      if (!next) return;
      // Step back between two stations, so both are in view for a moment.
      const [a, b] = [view(name, 1), view(next, 0)];
      const d = Math.abs(b[0] - a[0]);
      hall.push([between(name, next, 0.5), a.map((v, k) => (v + b[k]) / 2 + [0, d * 0.05, d * 0.16, 0, 0, 0][k])]);
    });
    path = {
      eye: track([
        [at.top.a, turn(EYE.top[0], 'top', at.top.free, 0, 1)],
        [at.top.b, turn(EYE.top[1], 'top', at.top.free, 0, 1)],
        [at.eye.a, turn(open[0], 'eye', at.eye.free, 1, 0.25)],
        [close, turn(open[1], 'eye', at.eye.free, 1, 0.25)],
        [between('eye', 'scan', 0.34), turn(shut, 'eye', at.eye.free, 0.12, 0.25)],
        [between('eye', 'scan', 0.5), inside],
      ]),
      scan: track([
        [between('eye', 'scan', 0.5), from(view('scan', 0), [-1.4, 2.2, 1.2])],
        [at.scan.a, view('scan', 0)],
        [at.scan.b, flight],
        [between('scan', 'line', 0.24), flight.map((v, k) => lerp(v, core[k], k < 3 ? 0.2 : 0.7))],
        [between('scan', 'line', 0.52), flight.map((v, k) => lerp(v, core[k], k < 3 ? 0.8 : 1))],
      ]),
      hall: track(hall),
      gauge: track(climb()),
      contact: track([
        // The section is hardly taller than the screen, so the camera turns while it comes up.
        [at.contact.a - H * 0.8, turn(EYE.contact[0], 'contact', at.contact.free, 1, 1)],
        [at.contact.b, turn(EYE.contact[1], 'contact', at.contact.free, 1, 1)],
      ]),
    };
  }
  /** The camera's way along the height gauge: it rests with the gauge on every step of the list. */
  function climb() {
    const { a, b } = sections.find((s) => s.name === 'experience');
    const { top } = years;
    const { from, steps } = (mobile && PHONE.years) || YEARS;
    const view = ([t, d], lift) => [t[0] + d[0], t[1] + lift + d[1], t[2] + d[2], t[0], t[1] + lift, t[2]];
    const keys = [[a - H, view(from, top)]];
    steps.forEach(([t, d, e], i) => {
      const lift = i < 2 ? years.steps[i].to : 0;
      keys.push([lerp(a, b, RESTS[i][0]), view([t, d], lift)], [lerp(a, b, RESTS[i][1]), view([t, e], lift)]);
    });
    return keys;
  }
  const pose = { p: new THREE.Vector3(), t: new THREE.Vector3(), place: 'top', scene: 'eye', veil: 0, shut: 0, dark: 0, shift: 1, high: 0, follow: 1, step: 0, year: -1, yaw: 0, pitch: 0, apart: 0, far: 6 };
  /** Texts fade out on leaving and in on arriving, so two never share the screen. */
  function fade(y) {
    sections.forEach((s, i) => {
      const before = sections[i - 1];
      const after = sections[i + 1];
      let o = 1;
      if (before && y < s.a) o = smooth(((y - before.b) / (s.a - before.b) - 0.5) * 2.4);
      else if (after && y > s.b) o = 1 - smooth(s.covered ? ((y - s.b) / H) * 1.7 - 0.25 : ((y - s.b) / (after.a - s.b)) * 2.2);
      // On phones a section shows its words first, then what there is to watch and try.
      const page = narrow && s.pages && s.b > s.a ? smooth(((y - s.a) / (s.b - s.a) - 0.42) / 0.16) : 0;
      if (page !== s.page) {
        s.page = page;
        s.panel.style.setProperty('--page', page.toFixed(3));
        s.panel.dataset.page = page > 0.5 ? 2 : 1;
      }
      if (o === s.seen) return;
      s.seen = o;
      s.panel.style.setProperty('--o', o.toFixed(3));
      s.panel.style.visibility = o ? '' : 'hidden';
    });
  }
  const sceneOf = (name) => (EYE[name] ? 'eye' : name === 'scan' ? 'scan' : name === 'experience' ? 'gauge' : 'hall');
  /** Everything the picture depends on, for one scroll position. */
  function poseAt(y) {
    let i = 0;
    while (i < sections.length - 1 && y >= sections[i + 1].a) i++;
    const s = sections[i];
    const next = sections[i + 1];
    const k = next ? clamp((y - s.b) / (next.a - s.b)) : 0; // how far on the way to the next section
    pose.place = k > 0.5 ? next.name : s.name;
    pose.step = k > 0.5 ? 0 : s.b > s.a ? clamp((y - s.a) / ((s.last ?? s.b) - s.a)) : 0;
    pose.high = next ? lerp(s.high, next.high, smooth(k)) : s.high;
    pose.veil = pose.shut = 0;
    pose.dark = pose.shift = 1;
    if (s.name === 'top') {
      // Lights off, and the camera comes apart.
      pose.dark = smooth(k * 1.7 - 0.15);
    } else if (s.name === 'eye' && k) {
      // Back together, then into the lens as the aperture closes. It opens again on the scanner.
      pose.shut = k < 0.5 ? smooth((k - 0.24) / 0.23) : 1 - smooth((k - 0.53) / 0.36);
    } else if (s.name === 'scan' && k) {
      // Dive towards the part; a dark frame hides the change of scene.
      pose.veil = smooth(1 - Math.abs(k - 0.5) / 0.3);
    }
    pose.scene = sceneOf(pose.place);
    if (pose.scene === 'gauge') {
      const own = sections.find((o) => o.name === 'experience');
      pose.year = y < own.a ? clamp((y - own.a) / (H * 0.62) + 1) - 1 : stepAt((y - own.a) / (own.b - own.a));
    }
    if (pose.scene === 'eye') [pose.yaw, pose.pitch, pose.apart, pose.far, pose.shift, pose.follow] = (pose.place === 'contact' ? path.contact : path.eye)(y);
    else {
      const v = path[pose.scene](y);
      pose.p.fromArray(v);
      pose.t.fromArray(v, 3);
    }
    return pose;
  }

  // The factory hall ---------------------------------------------------------------
  const SIGNS = { line: 'INSPECTION LINE', sort: 'GRAIN SORTER', robot: 'ROBOT CELL', board: 'BOARD INSPECTION', hand: 'SIGN-BRIDGE' };
  const MAKE = {
    room: () => createHall({ X, names: SIGNS, quality, small }),
    line: () => createLine({ renderer }),
    sort: createSort,
    robot: createRobot,
    board: () => createBoard({ renderer }),
    hand: () => createHand({ renderer, quality }),
  };
  const made = {};
  const make = (name) => (made[name] ??= MAKE[name]());
  function buildHall() {
    const { room, ...stations } = Object.fromEntries(Object.keys(MAKE).map((name) => [name, make(name)]));
    room.scene.environment = environment;
    room.scene.environmentIntensity = 0.62;
    for (const [k, s] of Object.entries(stations)) {
      s.group.position.x = X[k];
      room.scene.add(s.group);
    }
    return { room, scene: room.scene, ...stations };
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
  expose();
  canvas.addEventListener('click', () => {
    if (place !== 'top' && place !== 'contact') return;
    play();
    eye.snap();
  });

  // Labels that follow the parts.
  const tags = TAGS.map((tag) => ({ tag, el: $(`#parts [data-part="${tag.name}"]`) }));
  const spot = new THREE.Vector3();
  function label3d(p) {
    const o = p.place === 'eye' && p.scene === 'eye' ? smooth((p.apart - 0.93) / 0.07) * (p.dark > 0.98) : 0;
    $('#parts').style.opacity = o;
    $('#parts').style.visibility = o ? 'visible' : '';
    if (!o) return;
    const now = Math.min(tags.length - 1, Math.floor(p.step * tags.length));
    const floor = mobile ? sections[1].free * H - 52 : H; // a label must not run into the text on a phone
    tags.forEach(({ tag, el }, i) => {
      eye.anchor(tag, spot, mobile).project(camera);
      const y = ((1 - spot.y) / 2) * H;
      el.style.translate = `${(((spot.x + 1) / 2) * W).toFixed(1)}px ${y.toFixed(1)}px`;
      el.style.opacity = y > floor ? 0 : '';
      el.toggleAttribute('data-now', i === now);
    });
  }

  // Motion on and off --------------------------------------------------------------------
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = calm.matches;
  const motion = $('#motion');
  const label = () => {
    motion.title = paused ? 'Play motion' : 'Pause motion';
    motion.setAttribute('aria-label', motion.title);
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
  const sheets = $$('.sheet');
  /** Show on the ruler which part of the page is in view. */
  function mark(covered, cover) {
    let now = place;
    if (covered.top < H * 0.5 && covered.bottom > H * 0.5) now = cover.id || sheets.findLast((el, i) => !i || el.getBoundingClientRect().top < H * 0.6).id;
    if (now === marked) return;
    marked = now;
    for (const a of marks) a.toggleAttribute('data-here', a.hash === `#${now}`);
  }
  const deck = $$('.case').map((el) => ({ el }));
  /** The project cards stop below one another, like a deck. A card taller than the screen stops when its end is in view. */
  function stack() {
    const [base, step] = narrow ? [54, 7] : [62, 10];
    const pile = deck[0].el.parentElement;
    pile.style.removeProperty('--tall');
    if (!narrow) pile.style.setProperty('--tall', `${Math.max(...deck.map((c) => c.el.offsetHeight))}px`);
    const gap = parseFloat(getComputedStyle(pile).rowGap);
    const room = paged ? stops.room() : H;
    let y = pile.getBoundingClientRect().top + scrollY;
    deck.forEach((c, i) => {
      const tall = c.el.offsetHeight;
      c.top = y;
      c.line = base + i * step;
      c.stick = Math.min(c.line, room - tall - 14);
      c.el.style.setProperty('--stick', `${c.stick}px`);
      y += tall + gap;
    });
  }
  /** How far each card has come in, and how many lie on top of it. */
  function deal() {
    let depth = 0;
    for (const c of deck.toReversed()) {
      const come = clamp((H - c.top + scrollY) / (H - c.line));
      if (come !== c.come) c.el.style.setProperty('--in', (c.come = come).toFixed(3));
      if (depth !== c.depth) c.el.style.setProperty('--depth', (c.depth = depth).toFixed(3));
      depth += come;
    }
  }

  const roll = new Spring(scrollY, 8.5);
  const leap = new Spring(0, 17);
  let leaping = false;
  let before = scrollY;
  /** The picture follows the page with some weight. A jump across many screens goes dark instead of racing through them. */
  function follow(dt) {
    if (calm.matches) roll.set(scrollY);
    else if (Math.abs(scrollY - roll.value) > H * 2.5) leaping = true;
    if (leaping && leap.value > 0.97) {
      roll.set(scrollY);
      leaping = Math.abs(scrollY - before) > H * 0.02;
    }
    if (!leaping) roll.step(dt, scrollY);
    before = scrollY;
    document.body.classList.toggle('leap', leaping);
    return leap.step(dt, leaping ? 1 : 0);
  }
  const look = { x: new Spring(0, 4.5), y: new Spring(0, 4.5) };
  let clock = 0;

  // Settings from best to plain: sharpness, mirror in the floor, shaded corners. Each scene keeps the best one
  // this computer can draw 60 times a second.
  const GEARS = [
    [[1, 0, 0], [0.75, 0, 0], [0.55, 0, 0]],
    [[1, 0, 1], [0.85, 0, 1], [0.72, 0, 1], [0.66, 0, 0], [0.5, 0, 0]],
    [[1, 1, 1], [0.84, 1, 1], [0.84, 0, 1], [0.7, 0, 1], [0.62, 0, 0]],
  ][quality];
  const best = Math.min(devicePixelRatio || 1, [1, 1.25, 1.5][quality]);
  const middle = quality > 1 ? 0 : 1;
  const held = { eye: middle, scan: middle, hall: middle, gauge: middle };
  let gear = middle;
  const retry = { eye: 1, scan: 1, hall: 1, gauge: 1 };
  let drawn = 'eye'; // the scene on the screen
  let warm = 40; // frames to wait before judging the speed
  let slow = 0;
  let frames = 0;
  let good = 0;
  function fit() {
    renderer.setPixelRatio(best * GEARS[gear][0]);
    renderer.setSize(W, H, false);
    picture.resize(canvas.width, canvas.height);
    hall?.room.resize(canvas.width, canvas.height);
    picture.finish.uShade.value = GEARS[gear][2];
    camera.aspect = W / H;
    scan.setPointScale(canvas.height);
  }
  function resize() {
    measure();
    fit();
  }
  function use(n) {
    [slow, frames, good, warm] = [0, 0, 0, 12];
    if (n === gear) return;
    gear = n;
    fit();
  }
  /** Watch the time between frames, and shift down as soon as they come too late. */
  function judge(real) {
    if (real > 200 || document.hidden || warm-- > 0) return;
    slow += real;
    if (++frames < 30) return;
    const mean = slow / frames;
    slow = frames = 0;
    good = mean < 17.4 ? good + 1 : 0;
    if (mean > 23 && gear < GEARS.length - 1) use((held[drawn] = Math.min(GEARS.length - 1, gear + (mean > 40 ? 2 : 1))));
    else if (gear && good > 15 && retry[drawn]) {
      retry[drawn]--;
      use((held[drawn] = gear - 1));
    }
  }
  const dot = new Uint8Array(4);
  /**
   * Draw a section out of sight. The first time loads its shaders and textures, so nothing stalls while the page
   * scrolls. With `timed`, also find the setting that suits this computer.
   */
  function rehearse(name, timed) {
    const s = sections.find((o) => o.name === name);
    const gl = renderer.getContext();
    let least = Infinity;
    const start = performance.now();
    for (let i = 0; i < (timed ? 7 : 1) && performance.now() - start < 160; i++) {
      const t = performance.now();
      const p = poseAt((s.a + s.b) / 2);
      stage(p);
      draw(p, 0.001);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, dot); // waits for the graphics card
      least = Math.min(least, performance.now() - t);
    }
    warm = Math.max(warm, 2);
    if (!timed) return;
    const now = GEARS[gear][0];
    const n = GEARS.findIndex(([size]) => least * (size / now) ** 2 <= 14.5);
    held[sceneOf(name)] = n < 0 ? GEARS.length - 1 : n;
  }
  addEventListener('resize', resize);
  if (document.fonts) document.fonts.ready.then(measure);
  new ResizeObserver(measure).observe(document.body);

  const up = new THREE.Vector3(0, 1, 0);
  const boom = new THREE.Vector3();
  const side = new THREE.Vector3();
  function frame(dt) {
    const dark = follow(dt);
    const p = poseAt(Math.abs(scrollY - roll.value) < 0.3 ? scrollY : roll.value);
    fade(scrollY);
    if (p.scene === 'hall' && !hall) build();
    if (p.scene === 'gauge') measureYears();
    if (place !== p.place || !document.body.style.length) document.body.style.setProperty('--text', `${sections.find((s) => s.name === p.place).text}px`);
    place = p.place;
    document.body.dataset.place = place;
    veil.style.opacity = Math.max(p.veil, dark);
    const step = paused ? 0 : dt;
    clock += step;
    const free = calm.matches || narrow ? 0 : place === 'robot' && hall.robot.manual ? 0.25 : 1;
    look.x.step(dt, (aim?.x ?? 0) * free);
    look.y.step(dt, (aim?.y ?? 0) * free);

    if (p.scene !== drawn) {
      drawn = p.scene;
      use(held[drawn]);
    }
    const [x, y] = stage(p);
    iris(p.shut, x, y);
    if (me && sections[0].seen && (step || portrait.drawn !== portrait.size)) {
      portrait.drawn = portrait.size;
      const at = aim && free ? towards(holder.getBoundingClientRect(), ((aim.x + 1) / 2) * W, ((1 - aim.y) / 2) * H) : null;
      me.update(step, at, portrait.size, Math.min(devicePixelRatio || 1, 2));
    }

    const boxes = covers.map((el) => el.getBoundingClientRect());
    const over = Math.max(0, boxes.findIndex((r) => r.top < H && r.bottom > 0)); // the plain part in view, if any
    const covered = boxes[over];
    document.body.classList.toggle('sheeted', covered.top <= 50 && covered.bottom > 60);
    if (Math.abs(scrollY - was) > 6) {
      document.body.classList.toggle('down', scrollY > was);
      was = scrollY;
    }
    mark(covered, covers[over]);
    if (p.scene === 'gauge') open(stepOn(p.year));
    if (p.scene !== 'eye') $('#parts').style.visibility = '';
    if (!over && covered.top < H && covered.bottom > 0) deal();
    if (covered.top <= 0 && covered.bottom >= H) return;
    draw(p, step);
    if (p.scene === 'eye') label3d(p);
  }

  /** Point the camera, and return where the middle of its picture is on the screen. */
  function stage(p) {
    // Keep the picture clear of the text: right of it on wide screens, above it on phones.
    const aspect = W / H;
    const wide = mobile ? 0 : lerp(heroShift(), p.scene === 'eye' ? (p.place === 'contact' ? 0.24 : 0.2) : 0.2, p.shift);
    const high = p.high;
    if (p.scene === 'eye') {
      camera.position.set(0, 0, p.far);
      camera.lookAt(0, 0, 0);
    } else {
      const fit = mobile ? clamp(0.86 / aspect, 1, 1.75) : clamp(1.72 / aspect, 0.92, 1.4);
      boom.copy(p.p).sub(p.t).multiplyScalar(fit);
      // The pointer and a slow drift move the viewpoint a little, which shows how deep the scene is.
      boom.applyAxisAngle(up, look.x.value * 0.055 + Math.sin(clock * 0.23) * 0.01);
      side.crossVectors(boom, up).normalize();
      boom.applyAxisAngle(side, look.y.value * 0.032 + Math.sin(clock * 0.17 + 1) * 0.006);
      camera.position.copy(boom).add(p.t);
      camera.lookAt(p.t);
    }
    camera.fov = p.scene === 'eye' ? CLOSE : FOV;
    camera.setViewOffset(W, H, -wide * W, high * H, W, H);
    return [W / 2 + wide * W, H / 2 - high * H];
  }

  function draw(p, step) {
    renderer.info.reset();
    if (p.scene === 'eye') {
      eye.update(step, { yaw: p.yaw, pitch: p.pitch, apart: p.apart, dark: p.dark, look, follow: p.follow, tight: smooth(p.shut * 1.6), cover: p.place === 'contact' });
      camera.updateMatrixWorld();
      eye.body.updateMatrixWorld();
      picture.draw(eye.scene, camera);
    } else if (p.scene === 'scan') {
      scan.update(step);
      picture.draw(scan.scene, camera);
    } else if (p.scene === 'gauge') {
      gauge.update(p.year, p.t.y);
      picture.draw(gauge.scene, camera);
    } else {
      for (const k of Object.keys(X)) {
        const s = hall[k];
        s.group.visible = Math.abs(X[k] - p.t.x) < 9;
        if (s.group.visible) s.update(step);
      }
      hall.room.light(p.t.x);
      camera.updateMatrixWorld();
      if (GEARS[gear][1]) hall.room.reflect(renderer, camera);
      picture.draw(hall.scene, camera);
    }
  }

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

  /** The portrait has its own small canvas; the still picture stays until that is ready. */
  let me = null;
  async function meet() {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.addEventListener('webglcontextlost', () => {
      me = null;
      holder.classList.remove('live');
    });
    const made = createMe(canvas);
    await made.compile();
    made.update(0, null, portrait.size, Math.min(devicePixelRatio || 1, 2));
    holder.append(canvas);
    holder.classList.add('live');
    me = made;
  }

  const measureYears = () => (gauge ??= createGauge({ environment, small, stack: years }));
  /** The step of the list that is being measured. */
  const stepOn = (year) => clamp(Math.round(year), 0, jobs.length - 1);
  let opened = 0;
  function open(n) {
    if (n === opened) return;
    jobs[opened].el.removeAttribute('data-on');
    jobs[(opened = n)].el.setAttribute('data-on', '');
  }
  jobs.forEach(({ el }, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.append(...el.querySelector('h3').childNodes);
    b.addEventListener('click', () => {
      const s = sections.find((o) => o.name === 'experience');
      scrollTo({ top: lerp(s.a, s.b, restOf(i)), behavior: calm.matches ? 'auto' : 'smooth' });
    });
    el.querySelector('h3').append(b);
  });

  function build() {
    if (hall) return;
    hall = buildHall();
    hall.room.resize(canvas.width, canvas.height);
    warm = 60;
    wire();
    // With motion off, run ahead a little so every station shows a result.
    if (paused) for (const k of Object.keys(X)) for (let t = 0; t < 9; t += 1 / 30) hall[k].update(1 / 30);
  }

  // A graphics driver can drop the picture at any time: fall back to the plain page.
  let lost = false;
  canvas.addEventListener('webglcontextlost', () => {
    lost = true;
    stops.off();
    document.body.classList.add('flat');
    for (const s of sections) s.panel.removeAttribute('style');
  });

  let last = performance.now();
  let pace = 16.7;
  function loop(now) {
    if (lost) return;
    const real = now - last;
    last = now;
    // The time between two frames jitters even when the screen does not, so ease towards it.
    pace = real > 100 ? 16.7 : lerp(pace, real, 0.25);
    frame(Math.min(pace / 1000, 0.05));
    judge(real);
    requestAnimationFrame(loop);
  }

  // The name is drawn with the page's own font, so wait for it.
  const font = document.fonts?.load('800 100px "Archivo Variable"') ?? Promise.resolve();
  /** Let the graphics driver translate the shaders of some scenes in the background, several at a time. */
  function compile(...scenes) {
    renderer.setRenderTarget(picture.scene);
    const all = scenes.map((s) => renderer.compileAsync(s, camera));
    renderer.setRenderTarget(null);
    return Promise.race([Promise.all(all), wait(6000)]);
  }
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  Promise.race([font, wait(1500)]).then(async () => {
    eye.fontReady();
    resize();
    await Promise.all([compile(eye.scene), picture.compile()]);
    frame(0.016);
    document.body.classList.add('ready');
    requestAnimationFrame(loop);
    prepare();
  });
  // Build the hall once the first picture is up, then prepare one section after the other, between two frames.
  const later = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 250));
  const idle = () => new Promise((done) => later(done, { timeout: 1200 }));
  async function prepare() {
    await idle();
    meet().catch(() => {});
    await idle();
    eye.photograph(sharp, soft);
    for (const name of Object.keys(MAKE)) {
      await idle();
      make(name);
    }
    build();
    await idle();
    measureYears();
    await compile(scan.scene, hall.scene, gauge.scene);
    const load = ['eye', 'scan', 'line', 'sort', 'robot', 'board', 'hand', 'experience', 'contact'].map((name) => [name, false]);
    for (const [name, timed] of [...load, ['top', true], ['scan', true], ['board', true], ['experience', true]]) {
      await idle();
      if (lost) return;
      if (drawn !== 'eye' || document.hidden) continue; // already on the way through the page
      rehearse(name, timed);
      use(held.eye);
      frame(0.001);
    }
    if (!small) demos.prepare(); // on phones they get ready when the page comes near them
  }

  if (params.has('test')) {
    // Hooks for the automated checks: advance time without waiting for it.
    window.site = {
      run(seconds, to = scrollY) {
        stops.off();
        scrollTo({ top: to, behavior: 'instant' });
        roll.set(to);
        leap.set(0);
        leaping = false;
        before = to;
        for (let t = 0; t < seconds; t += 1 / 30) frame(1 / 30);
        return { place, quality, gear, held: { ...held }, calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
      },
      at: (name, k = 0) => {
        const s = sections.find((o) => o.name === name);
        return Math.round(lerp(s.a, s.b, k));
      },
      get demos() {
        return demos;
      },
      get hall() {
        return hall;
      },
      get stops() {
        return stops.list;
      },
      camera,
      pose,
      tags: TAGS,
      X,
      eye,
      picture,
      renderer,
      scan,
      get gauge() {
        return gauge;
      },
      gear: use,
      held,
      aim: (x, y) => (aim = x == null ? null : { x, y }),
    };
  }
  return quality;
}
