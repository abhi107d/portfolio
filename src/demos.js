// Small working drawings for "More projects". Each one runs only while it is on the screen.
import { aim, armTo } from './arm.js';
import { clamp, damp, lerp, smooth } from './kit.js';

const C = { back: '#0a1017', deep: '#121b26', ink: '#eef2f5', soft: '#aebac6', dim: '#6b7889', line: '#263343', blue: '#7c9dff', orange: '#ff8a45', green: '#45d190', red: '#ff6150', brass: '#e3b14a' };
const SANS = '"Archivo Variable", system-ui, sans-serif';

function write(c, text, x, y, { size = 14, weight = 500, color = C.soft, align = 'left' } = {}) {
  c.font = `${weight} ${size}px ${SANS}`;
  c.textAlign = align;
  c.textBaseline = 'alphabetic';
  c.fillStyle = color;
  c.fillText(text, x, y);
}
function box(c, x, y, w, h, r) {
  c.beginPath();
  if (c.roundRect) c.roundRect(x, y, w, h, r);
  else c.rect(x, y, w, h);
}
const fill = (c, style) => {
  c.fillStyle = style;
  c.fill();
};
const stroke = (c, style, width = 1.5) => {
  c.strokeStyle = style;
  c.lineWidth = width;
  c.stroke();
};
const dot = (c, x, y, r, style) => {
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  fill(c, style);
};
const shade = (c, x0, y0, x1, y1, ...stops) => {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  stops.forEach((s, i) => g.addColorStop(Array.isArray(s) ? s[0] : i / (stops.length - 1), Array.isArray(s) ? s[1] : s));
  return g;
};
/** A short text on a dark tag, kept inside the picture. */
function tag(c, w, text, x, y, color = C.ink) {
  c.font = `640 14px ${SANS}`;
  const wide = c.measureText(text).width + 18;
  const left = clamp(x - wide / 2, 6, w - wide - 6);
  box(c, left, y - 26, wide, 26, 7);
  fill(c, 'rgb(5 9 14 / 0.88)');
  stroke(c, 'rgb(238 242 245 / 0.2)', 1);
  write(c, text, left + 9, y - 8, { weight: 640, color });
}

// 1. A laser line walks over a part and builds its height map -------------------------------
const inside = (d, edge = 0.025) => clamp(0.5 - d / edge);
const slab = (x, y, cx, cy, hw, hh, r) => {
  const [dx, dy] = [Math.abs(x - cx) - hw + r, Math.abs(y - cy) - hh + r];
  return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - r;
};
const disc = (x, y, cx, cy, r) => Math.hypot(x - cx, y - cy) - r;
const PARTS = [
  { at: [-0.7, 0.1], z(x, y) {
    let z = 0.32 * inside(slab(x, y, 0, 0, 0.84, 0.52, 0.12));
    z = Math.max(z, 0.62 * inside(slab(x, y, 0.36, 0, 0.36, 0.38, 0.08)));
    z = Math.max(z, inside(disc(x, y, 0.36, 0, 0.26)));
    z = Math.min(z, 1 - 0.92 * inside(disc(x, y, 0.36, 0, 0.14)));
    for (const hy of [-0.33, 0.33]) z *= 1 - inside(disc(x, y, -0.62, hy, 0.085));
    return z * (1 - 0.8 * inside(slab(x, y, -0.36, 0, 0.17, 0.09, 0.09)));
  } },
  { at: [-0.44, 0.02], z(x, y) {
    const r = Math.hypot(x, y);
    const a = Math.atan2(y, x);
    let z = 0.52 * inside(r - 0.6 - 0.055 * clamp(Math.sin(a * 18) * 2.4, -1, 1));
    if (r < 0.47) z = lerp(0.24, z, clamp((r - 0.42) / 0.03));
    for (let i = 0; i < 5; i++) z *= 1 - inside(disc(x, y, 0.32 * Math.cos(i * 1.2566 + 0.3), 0.32 * Math.sin(i * 1.2566 + 0.3), 0.075));
    z = Math.max(z, 0.94 * inside(r - 0.2));
    return z * (1 - inside(Math.min(r - 0.095, slab(x, y, 0.09, 0, 0.055, 0.03, 0.005))));
  } },
];
const HIGH = 12; // millimetres at full height
const RAMP = [[0, '#223057'], [0.04, '#3d5cff'], [0.3, '#22b8e0'], [0.55, '#57d86b'], [0.78, '#ffd23e'], [1, '#ff6a3c']];
const DEPTH = 0.74;
function laser({ pointer }) {
  const map = document.createElement('canvas');
  const m = map.getContext('2d');
  let [w, h, ratio, which, row, rows, hold] = [0, 0, 1, 0, 0, 90, 0];
  const wide = () => w > 560;
  const middle = () => (wide() ? w * 0.355 : w * 0.5);
  const half = (v) => (wide() ? w * 0.3 : w * 0.43) * (0.8 + 0.2 * v);
  const base = (v) => h * (0.5 + 0.43 * v);
  const lift = (v) => h * 0.25 * (0.84 + 0.16 * v);
  const part = () => PARTS[which];
  const trace = (c, v, n = 170) => {
    const y = (v * 2 - 1) * DEPTH;
    c.beginPath();
    for (let j = 0; j <= n; j++) {
      const x = (j / n) * 2 - 1;
      c.lineTo(middle() + x * half(v), base(v) - part().z(x, y) * lift(v));
    }
  };
  function line(v) {
    const [mid, r, b, k] = [middle(), half(v), base(v), lift(v)];
    m.setTransform(ratio, 0, 0, ratio, 0, 0);
    const g = shade(m, 0, b, 0, b - k, ...RAMP);
    trace(m, v);
    m.lineTo(mid + r, b + 1.5);
    m.lineTo(mid - r, b + 1.5);
    m.closePath();
    fill(m, C.back); // hides what lies behind
    m.globalAlpha = 0.2;
    fill(m, g);
    m.globalAlpha = 1;
    trace(m, v);
    stroke(m, g, 1.35);
  }
  const clear = () => m.clearRect(0, 0, map.width, map.height);
  function restart(next = 0) {
    which = (which + next) % PARTS.length;
    row = hold = 0;
    clear();
  }
  /** The point of the surface under the pointer, seen from the front. */
  function pick() {
    for (let v = Math.min(1, row / rows); v >= 0; v -= 0.01) {
      const x = (pointer.x - middle()) / half(v);
      if (Math.abs(x) > 1) continue;
      const z = part().z(x, (v * 2 - 1) * DEPTH);
      if (base(v) - z * lift(v) <= pointer.y) return pointer.y <= base(v) + 6 ? { x: pointer.x, y: base(v) - z * lift(v), z } : null;
    }
    return null;
  }
  return {
    ahead: 5.4,
    resize(nw, nh, nr) {
      const done = row;
      [w, h, ratio] = [nw, nh, nr];
      rows = h < 260 ? 70 : 90;
      map.width = w * ratio;
      map.height = h * ratio;
      for (let i = 0; i < Math.min(done, rows); i++) line(i / rows);
    },
    step(dt) {
      if (row >= rows) {
        hold += dt;
        if (hold > (pointer.on ? 9 : 4.5)) restart(1);
        return;
      }
      const to = Math.min(rows, row + dt * 19);
      for (let i = Math.ceil(row); i < to; i++) line(i / rows);
      row = to;
    },
    draw(c) {
      const v = Math.min(1, row / rows);
      const scanning = row < rows;
      c.save();
      c.globalAlpha = hold > 4.1 && !pointer.on ? clamp((4.5 - hold) / 0.4) : 1;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.drawImage(map, 0, 0);
      c.restore();
      if (scanning) {
        const [mid, r, b] = [middle(), half(v), base(v)];
        const top = b - h * 0.43;
        // The fan of light and the line it draws on the part
        c.beginPath();
        c.moveTo(mid - 3, top + 12);
        c.lineTo(mid - r, b);
        c.lineTo(mid + r, b);
        c.lineTo(mid + 3, top + 12);
        fill(c, shade(c, 0, top, 0, b, 'rgb(255 70 55 / 0.3)', 'rgb(255 70 55 / 0.05)'));
        trace(c, v);
        stroke(c, 'rgb(255 70 55 / 0.35)', 7);
        trace(c, v);
        stroke(c, '#ff5546', 2.2);
        // The camera head
        const size = clamp(w * 0.12, 46, 74);
        box(c, mid - size, top - 13, size * 2, 27, 6);
        fill(c, shade(c, 0, top - 13, 0, top + 14, '#3a4655', '#1b232d'));
        stroke(c, 'rgb(238 242 245 / 0.18)', 1);
        dot(c, mid, top + 8, 4.5, '#ff5546');
        dot(c, mid + size * 0.62, top + 1, 7.5, '#080c12');
        dot(c, mid + size * 0.62 - 2, top - 1, 2.4, '#5f7cff');
      }
      // The live profile, with the step between two places on it
      const [a, b] = part().at;
      const y = (Math.min(v, 0.999) * 2 - 1) * DEPTH;
      const step = Math.abs(part().z(b, y) - part().z(a, y)) * HIGH;
      if (wide()) {
        const [x0, y0, pw, ph] = [w * 0.7, 20, w * 0.3 - 20, h * 0.44];
        write(c, scanning ? 'Live profile' : 'Last profile', x0, y0 + 11);
        const [px, py, ph2] = [x0, y0 + 22, ph - 22];
        box(c, px, py, pw, ph2, 6);
        fill(c, C.deep);
        const [low, high] = [py + ph2 - 14, ph2 - 34];
        const at = (x) => px + 10 + ((x + 1) / 2) * (pw - 20);
        const show = scanning ? y : -0.02;
        c.beginPath();
        for (let j = 0; j <= 120; j++) c.lineTo(at((j / 120) * 2 - 1), low - part().z((j / 120) * 2 - 1, show) * high);
        stroke(c, '#ff5546', 2);
        const real = Math.abs(part().z(b, show) - part().z(a, show)) * HIGH;
        c.setLineDash([3, 4]);
        for (const x of [a, b]) {
          c.beginPath();
          c.moveTo(at(x), py + 8);
          c.lineTo(at(x), low);
          stroke(c, 'rgb(124 157 255 / 0.7)', 1.2);
        }
        c.setLineDash([]);
        for (const x of [a, b]) dot(c, at(x), low - part().z(x, show) * high, 3.4, C.blue);
        const next = py + ph2 + 34;
        write(c, 'Step', x0, next);
        write(c, `${real.toFixed(1)} mm`, x0 + pw, next, { size: 17, weight: 680, color: C.ink, align: 'right' });
        write(c, 'Scanned', x0, next + 28);
        write(c, `${Math.round(v * 100)} %`, x0 + pw, next + 28, { size: 17, weight: 680, color: C.ink, align: 'right' });
      } else {
        write(c, scanning ? `Step ${step.toFixed(1)} mm` : 'Touch the part to read its height', 14, 26, { weight: 600, color: C.ink });
        if (scanning) write(c, `${Math.round(v * 100)} %`, w - 14, 26, { align: 'right' });
      }
      const p = pointer.on && pick();
      if (p) {
        c.beginPath();
        c.moveTo(p.x, p.y);
        c.lineTo(p.x, p.y - 26);
        stroke(c, C.ink, 1.5);
        dot(c, p.x, p.y, 4, C.ink);
        tag(c, w, `${(p.z * HIGH).toFixed(1)} mm`, p.x, p.y - 26);
      } else if (wide() && !scanning) write(c, 'Move over the part to read its height', 20, 31);
    },
  };
}

// 2. A simulated machine with faults, and the log analyser that follows every part ------------
const EVERY = 1.35; // seconds between two parts
function faults({ button }) {
  let [w, h, now, next, id, wish, idle] = [0, 0, 0, 0.2, 1041, null, 0];
  let parts = [];
  let found = null;
  const ask = (kind) => () => {
    wish = kind;
    idle = -6;
  };
  button('Double trigger', ask('double'));
  button('Lose a picture', ask('lost'));
  button('Slow link', ask('slow'));
  const RESULT = {
    double: (n) => [`Part ${n}: triggered twice, one picture belongs to no part`, C.brass],
    lost: (n) => [`Part ${n}: lost after the trigger, no picture came`, C.red],
    slow: (n) => [`Part ${n}: the answer to the PLC came too late`, C.brass],
  };
  return {
    ahead: 9,
    resize(nw, nh) {
      [w, h] = [nw, nh];
    },
    step(dt) {
      now += dt;
      idle += dt;
      if (now >= next) {
        const kind = wish ?? (idle > 5 ? ['lost', 'double', 'slow'][id % 3] : 'fine');
        if (kind !== 'fine' && !wish) idle = 0;
        wish = null;
        parts.push({ id: id++, t: now, kind, bad: id % 7 === 0 });
        next = now + EVERY;
      }
      for (const p of parts) {
        if (p.told || now < p.t + (p.kind === 'slow' ? 1.5 : 1.1)) continue;
        p.told = true;
        if (p.kind !== 'fine') found = { at: now, line: RESULT[p.kind](p.id) };
      }
      parts = parts.filter((p) => now - p.t < 12);
    },
    draw(c) {
      const small = w < 480;
      const left = small ? 66 : 96;
      const foot = 46;
      const lane = (h - foot - 26) / 3;
      const y = [0, 1, 2].map((i) => 26 + lane * (i + 0.62));
      const speed = small ? 62 : 96;
      const k = small ? 1 : 1.35;
      const edge = w - 26;
      const at = (t) => edge - (now - t) * speed;
      ['Trigger', 'Picture', 'Answer'].forEach((s, i) => write(c, s, small ? 14 : 18, y[i] + 4, { size: small ? 13 : 14 }));
      c.save();
      c.beginPath();
      c.rect(left, 0, w - left, h - foot);
      c.clip();
      for (const i of [0, 2]) {
        c.beginPath();
        c.moveTo(left, y[i] + 12);
        c.lineTo(w, y[i] + 12);
        stroke(c, C.line, 1.5);
      }
      const pulse = (x, i, color, size = 10) => {
        c.beginPath();
        c.moveTo(x, y[i] + 12);
        c.lineTo(x, y[i] + 12 - 24 * k);
        c.lineTo(x + size, y[i] + 12 - 24 * k);
        c.lineTo(x + size, y[i] + 12);
        stroke(c, color, 2.4);
      };
      const picture = (x, color, p, empty) => {
        box(c, x + 16 - 20 * k, y[1] - 1 - 14 * k, 40 * k, 28 * k, 5);
        if (empty) c.setLineDash([4, 4]);
        fill(c, empty ? 'rgb(255 97 80 / 0.08)' : '#1c2836');
        stroke(c, color, empty ? 1.8 : 1.4);
        c.setLineDash([]);
        if (empty) return write(c, '?', x + 16, y[1] - 1 + 7 * k, { size: 18 * k, weight: 700, color, align: 'center' });
        c.beginPath();
        c.arc(x + 16, y[1] - 1, 8.5 * k, 0, 7);
        stroke(c, '#b9c4cf', 4 * k);
        if (p.bad) dot(c, x + 16 + 7 * k, y[1] - 1 - 4 * k, 2.8 * k, C.red);
      };
      for (const p of parts) {
        const age = now - p.t;
        const x = at(p.t);
        if (x < left - 190) continue;
        const [seen, answer] = [0.42, p.kind === 'slow' ? 1.42 : 0.92];
        const [px, ax] = [at(p.t + seen), at(p.t + answer)];
        const wrong = p.kind === 'fine' ? null : p.kind === 'lost' ? C.red : C.brass;
        // The way of this part through the machine, as the analyser follows it
        const way = [[x + 5, y[0] + 14]];
        if (age > seen) way.push([px + 16, y[1] - 2 - 14 * k]);
        c.beginPath();
        for (const q of way) c.lineTo(...q);
        stroke(c, wrong ?? 'rgb(124 157 255 / 0.55)', 1.5);
        if (age > answer && p.kind !== 'lost') {
          c.beginPath();
          c.moveTo(px + 16, y[1] + 14 * k);
          c.lineTo(ax + 7, y[2] + 10 - 24 * k);
          stroke(c, p.kind === 'slow' ? C.brass : 'rgb(124 157 255 / 0.55)', 1.5);
        }
        pulse(x, 0, C.blue);
        if (p.kind === 'double' && age > 0.2) pulse(at(p.t + 0.2), 0, C.brass);
        write(c, p.id, x + 5, y[0] + 4 - 24 * k, { size: small ? 12.5 : 13.5, align: 'center', color: wrong ?? C.dim, weight: wrong ? 680 : 500 });
        if (age > seen) picture(px, p.kind === 'lost' ? C.red : '#4d5d70', p, p.kind === 'lost');
        if (p.kind === 'double' && age > 0.94) picture(at(p.t + 0.94), C.brass, p);
        if (age > answer && p.kind !== 'lost') pulse(ax, 2, p.kind === 'slow' ? C.brass : p.bad ? C.red : C.green, 14);
      }
      c.fillStyle = shade(c, left, 0, left + 46, 0, C.back, 'rgb(10 16 23 / 0)');
      c.fillRect(left, 0, 46, h - foot);
      c.restore();
      // What the analyser found
      const fresh = found && now - found.at < 5.5;
      const [line, color] = fresh ? found.line : ['Log analyser: every part followed from trigger to answer', C.green];
      c.fillStyle = C.deep;
      c.fillRect(0, h - foot, w, foot);
      dot(c, 22, h - foot / 2, 4.5, color);
      c.font = `560 14px ${SANS}`;
      const room = w - 46;
      const size = Math.min(14.5, (14 * room) / Math.max(room, c.measureText(line).width));
      write(c, line, 36, h - foot / 2 + 5, { size, weight: 560, color: fresh ? C.ink : C.soft });
    },
  };
}

// 3. A new version goes out to the chosen machines -----------------------------------------
function update({ button, pointer }) {
  let [w, h, t, rest] = [0, 0, -1, 0];
  const machines = Array.from({ length: 6 }, (_, i) => ({ chosen: i !== 2, i }));
  let weak = 4; // this one will not start with the new version
  const send = () => {
    const chosen = machines.filter((q) => q.chosen);
    if (!chosen.length) return;
    chosen.forEach((q, n) => (q.at = n * 0.38));
    if (!machines[weak].chosen) weak = chosen[chosen.length - 1].i;
    t = 0;
  };
  button('Send version 2.4', send);
  button('Start again', () => {
    t = -1;
    rest = -4;
  });
  const slim = () => w < 520;
  function place(i) {
    const [col, row] = [i % 3, Math.floor(i / 3)];
    if (slim()) {
      const g = 10;
      const mw = (w - 28 - g * 2) / 3;
      const mh = (h - 122) / 2 - g;
      return [14 + col * (mw + g), 108 + row * (mh + g), mw, mh];
    }
    const [x0, g] = [w * 0.33, 14];
    const mw = (w - x0 - 20 - g * 2) / 3;
    const mh = (h - 40 - g) / 2;
    return [x0 + col * (mw + g), 20 + row * (mh + g), mw, mh];
  }
  /** What a machine is doing: [state, how far]. */
  function state(m) {
    if (t < 0 || !m.chosen) return ['old', 1];
    const s = t - m.at;
    if (s < 0) return ['old', 1];
    if (s < 1.5) return ['load', s / 1.5];
    if (s < 2.1) return ['check', (s - 1.5) / 0.6];
    if (s < 2.8) return ['start', (s - 2.1) / 0.7];
    if (m.i !== weak) return ['new', clamp((s - 2.8) / 0.4)];
    if (s < 4.2) return ['crash', (s - 2.8) / 1.4];
    if (s < 5) return ['back', (s - 4.2) / 0.8];
    return ['kept', 1];
  }
  const TEXT = { old: 'Running', load: 'Downloading', check: 'Checking', start: 'Restarting', new: 'Updated', crash: 'Crashed', back: 'Going back', kept: 'Old version back' };
  const LIGHT = { old: C.dim, load: C.blue, check: C.blue, start: C.brass, new: C.green, crash: C.red, back: C.brass, kept: C.brass };
  return {
    ahead: 8,
    resize(nw, nh) {
      [w, h] = [nw, nh];
    },
    tap() {
      const hit = machines.find(({ i }) => {
        const [x, y, mw, mh] = place(i);
        return pointer.x > x && pointer.x < x + mw && pointer.y > y && pointer.y < y + mh;
      });
      if (!hit || (t >= 0 && t < 9)) return;
      if (t >= 9) t = -1;
      hit.chosen = !hit.chosen;
      rest = -5;
    },
    step(dt) {
      if (t < 0) {
        rest += dt;
        if (rest > 1.6) send();
        return;
      }
      t += dt;
      if (t > 15) {
        t = -1;
        rest = -1.5;
      }
    },
    draw(c) {
      const thin = slim();
      // The server
      const [sx, sy, sw, sh] = thin ? [14, 16, w - 28, 62] : [20, h * 0.24, w * 0.19, h * 0.52];
      box(c, sx, sy, sw, sh, 9);
      fill(c, shade(c, 0, sy, 0, sy + sh, '#26323f', '#18212b'));
      stroke(c, 'rgb(238 242 245 / 0.16)', 1);
      if (thin) {
        write(c, 'Server', sx + 14, sy + 26, { weight: 640, color: C.ink, size: 15 });
        write(c, 'Django, GitLab CI/CD', sx + 14, sy + 46, { size: 12.5 });
        write(c, '2.4', sx + sw - 16, sy + 41, { size: 26, weight: 740, color: C.blue, align: 'right' });
      } else {
        write(c, 'Server', sx + 14, sy + 25, { weight: 640, color: C.ink, size: 15 });
        write(c, '2.4', sx + 14, sy + 62, { size: 30, weight: 740, color: C.blue });
        for (let i = 0; i < 3; i++) {
          const y = sy + sh - 20 - i * 17;
          if (y < sy + 72) break;
          box(c, sx + 12, y - 5, sw - 24, 11, 3);
          fill(c, '#0e151d');
          dot(c, sx + 22, y + 0.5, 2.4, t >= 0 && Math.sin(t * 9 + i * 2) > 0 ? C.green : '#2c6b4d');
        }
      }
      // The lines to the machines, and the packages on them
      for (const m of machines) {
        const [x, y, mw, mh] = place(m.i);
        const [s, k] = state(m);
        const from = thin ? [x + mw / 2, sy + sh] : [sx + sw, sy + sh * (m.i < 3 ? 0.36 : 0.64)];
        const way = thin ? [from, [x + mw / 2, y]] : [from, [w * 0.27, from[1]], [w * 0.27, y + mh * 0.5], [x, y + mh * 0.5]];
        if (m.i < 3 && thin ? true : !thin && m.i % 3 === 0) {
          c.beginPath();
          for (const q of way) c.lineTo(...q);
          stroke(c, C.line, 2);
        }
        if (s === 'load') {
          const total = way.slice(1).reduce((d, q, n) => d + Math.hypot(q[0] - way[n][0], q[1] - way[n][1]), 0);
          for (let n = 0; n < 4; n++) {
            let d = ((k * 2.2 + n / 4) % 1) * total;
            for (let j = 1; j < way.length; j++) {
              const long = Math.hypot(way[j][0] - way[j - 1][0], way[j][1] - way[j - 1][1]);
              if (d <= long) {
                const f = long ? d / long : 0;
                dot(c, lerp(way[j - 1][0], way[j][0], f), lerp(way[j - 1][1], way[j][1], f), 3, C.blue);
                break;
              }
              d -= long;
            }
          }
        }
      }
      for (const m of machines) {
        const [x, y, mw, mh] = place(m.i);
        const [s, k] = state(m);
        box(c, x, y, mw, mh, 9);
        fill(c, shade(c, 0, y, 0, y + mh, m.chosen ? '#202b38' : '#151d27', m.chosen ? '#171f29' : '#10171f'));
        stroke(c, s === 'crash' ? C.red : m.chosen ? 'rgb(124 157 255 / 0.65)' : 'rgb(238 242 245 / 0.12)', s === 'crash' ? 2 : 1.4);
        dot(c, x + mw - 14, y + 15, 4.2, s === 'crash' && Math.sin(t * 20) < 0 ? '#5a231d' : LIGHT[s]);
        const shown = s === 'new' ? '2.4' : s === 'crash' ? '2.4' : s === 'start' ? '' : '2.3';
        const size = clamp(mh * 0.27, 17, 27);
        write(c, shown, x + 12, y + 14 + size * 0.72, { size, weight: 740, color: s === 'new' ? C.green : s === 'crash' ? C.red : m.chosen ? C.ink : C.dim });
        const word = m.chosen ? TEXT[s] : 'Not chosen';
        c.font = `520 13px ${SANS}`;
        write(c, word, x + 12, y + mh - 13, { size: Math.min(13.5, (13 * (mw - 20)) / c.measureText(word).width), weight: 520, color: s === 'old' || !m.chosen ? C.dim : LIGHT[s] });
        // A small belt that runs while the machine works
        const by = y + mh - 38;
        if (by > y + 26 + size * 0.7) {
          const run = ((t < 0 ? rest + 9 : t) * 26) % 30;
          const works = s === 'old' || s === 'new' || s === 'kept';
          const tone = s === 'new' ? C.green : m.chosen ? '#8794a3' : '#4a5766';
          if (by - y - size > 52) {
            const mid = x + mw / 2;
            const [cw, top] = [clamp(mw * 0.12, 9, 15), by - 41];
            if (works) {
              c.beginPath();
              c.moveTo(mid - 3, top + 12);
              c.lineTo(mid - 15, by - 1);
              c.lineTo(mid + 15, by - 1);
              c.lineTo(mid + 3, top + 12);
              fill(c, shade(c, 0, top, 0, by, s === 'new' ? 'rgb(69 209 144 / 0.32)' : 'rgb(124 157 255 / 0.28)', 'rgb(124 157 255 / 0.03)'));
            }
            box(c, mid - cw, top, cw * 2, 12, 3);
            fill(c, works ? '#5a6879' : '#36424f');
            box(c, mid - 4, top + 11, 8, 4, 1);
            fill(c, '#0c1219');
            c.save();
            box(c, x + 12, by - 12, mw - 24, 13, 0);
            c.clip();
            for (let q = -30 + (works ? run : 11); q < mw; q += 30) {
              box(c, x + 14 + q, by - 9, 11, 9, 2);
              fill(c, tone);
            }
            c.restore();
          }
          box(c, x + 12, by, mw - 24, 7, 3.5);
          fill(c, '#0c1219');
          if (s === 'load') {
            box(c, x + 12, by, Math.max(7, (mw - 24) * k), 7, 3.5);
            fill(c, C.blue);
          } else if (works) {
            c.save();
            box(c, x + 12, by, mw - 24, 7, 3.5);
            c.clip();
            for (let q = -30 + run; q < mw; q += 15) dot(c, x + 14 + q, by + 3.5, 1.8, '#3d4a5a');
            c.restore();
          }
        }
      }
    },
  };
}

// 4. Two sensors check what the camera cannot see ------------------------------------------
function sensors({ button }) {
  let [w, h, now, next, wish, count] = [0, 0, 0, 0, null, 0];
  let parts = [];
  const log = [[], []];
  button('Wrong material', () => (wish = 'metal'));
  button('Wrong height', () => (wish = 'tall'));
  const spots = [0.27, 0.53, 0.76]; // eddy current, depth, air nozzle
  const signal = (i) => parts.reduce((sum, p) => sum + (p.gone > 0.02 ? 0 : [p.kind === 'metal' ? 0.95 : 0.58, p.kind === 'tall' ? 0.96 : 0.58][i] * Math.exp(-(((p.x - spots[i]) / 0.034) ** 2))), 0.07);
  return {
    ahead: 7.4,
    resize(nw, nh) {
      [w, h] = [nw, nh];
    },
    step(dt) {
      now += dt;
      if (now > next) {
        const kind = wish ?? (++count % 5 === 3 ? (count % 2 ? 'metal' : 'tall') : 'fine');
        wish = null;
        parts.push({ x: -0.06, kind, gone: 0 });
        next = now + 1.45;
      }
      for (const p of parts) {
        if (p.kind !== 'fine' && p.x > spots[2]) p.gone += dt;
        else p.x += dt * 0.125;
      }
      parts = parts.filter((p) => p.x < 1.08 && p.gone < 1);
      for (const i of [0, 1]) {
        log[i].push(signal(i) + (Math.sin(now * 61 + i) + Math.sin(now * 97)) * 0.006);
        if (log[i].length > 260) log[i].shift();
      }
    },
    draw(c) {
      const top = h * 0.53; // the belt
      const r = clamp(w * 0.036, 15, 30);
      const k = r / 13;
      // Nozzle behind the belt
      const nx = spots[2] * w;
      const blow = parts.find((p) => p.gone > 0 && p.gone < 0.3);
      const ny = top - r * 2.5;
      box(c, nx - 9 * k, ny - 26 * k, 18 * k, 24 * k, 4);
      fill(c, shade(c, nx - 9 * k, 0, nx + 9 * k, 0, '#5b6876', '#2a333e'));
      c.beginPath();
      c.moveTo(nx - 6 * k, ny - 2 * k);
      c.lineTo(nx + 6 * k, ny - 2 * k);
      c.lineTo(nx + 3 * k, ny + 7 * k);
      c.lineTo(nx - 3 * k, ny + 7 * k);
      fill(c, '#8895a3');
      if (blow) {
        c.globalAlpha = 1 - blow.gone / 0.3;
        for (let i = -1; i < 2; i++) {
          c.beginPath();
          c.moveTo(nx + i * 3 * k, ny + 9 * k);
          c.lineTo(nx + i * 8 * k, top - r * 0.6);
          stroke(c, '#dce8ff', 2);
        }
        c.globalAlpha = 1;
      }
      // Belt
      box(c, -20, top, w + 40, 13, 6);
      fill(c, shade(c, 0, top, 0, top + 13, '#3a4654', '#1a222c'));
      for (let x = (now * w * 0.125) % 26; x < w; x += 26) {
        c.beginPath();
        c.moveTo(x, top + 3);
        c.lineTo(x - 5, top + 10);
        stroke(c, 'rgb(255 255 255 / 0.1)', 1.5);
      }
      for (const p of parts) {
        const tall = r * (p.kind === 'tall' ? 1.75 : 1.12);
        const g = p.gone;
        c.save();
        c.translate(p.x * w + g * w * 0.05, top + g * g * h * 0.9);
        c.rotate(g * 3.4);
        c.globalAlpha = 1 - smooth((g - 0.55) / 0.35);
        const tones = p.kind === 'metal' ? ['#8a6420', '#f3cd74', '#a87a2c'] : ['#59646f', '#dfe5ea', '#737e89'];
        box(c, -r, -tall, r * 2, tall, 3);
        fill(c, shade(c, -r, 0, r, 0, ...tones));
        c.beginPath();
        c.ellipse(0, -tall, r, r * 0.3, 0, 0, 7);
        fill(c, p.kind === 'metal' ? '#f7dc98' : '#eef2f5');
        c.beginPath();
        c.ellipse(0, -tall, r * 0.45, r * 0.13, 0, 0, 7);
        fill(c, '#2a323c');
        c.restore();
      }
      // Eddy current probe: a coil just above the parts
      const ex = spots[0] * w;
      const over = top - r * 2.3;
      box(c, ex - 11 * k, over - 44 * k, 22 * k, 26 * k, 4);
      fill(c, shade(c, ex - 11 * k, 0, ex + 11 * k, 0, '#48545f', '#1f2730'));
      for (let i = 0; i < 4; i++) {
        c.beginPath();
        c.ellipse(ex, over + (i * 5 - 15) * k, 15 * k, 4 * k, 0, 0, 7);
        stroke(c, i % 2 ? '#c87c3c' : '#eda565', 3 * k);
      }
      const near = signal(0);
      if (near > 0.2) {
        c.globalAlpha = clamp(near * 0.7);
        for (let i = 1; i < 3; i++) {
          c.beginPath();
          c.ellipse(ex, over + 6 * k, (15 + i * 8) * k, (4 + i * 3.4) * k, 0, 0.15, Math.PI - 0.15);
          stroke(c, C.blue, 1.5);
        }
        c.globalAlpha = 1;
      }
      // Depth sensor and its beam
      const dx = spots[1] * w;
      const hit = parts.find((p) => !p.gone && Math.abs(p.x * w - dx) < r);
      const low = hit ? top - r * (hit.kind === 'tall' ? 1.75 : 1.12) : top;
      c.beginPath();
      c.moveTo(dx, over - 21 * k);
      c.lineTo(dx, low);
      stroke(c, 'rgb(255 85 70 / 0.85)', 2);
      dot(c, dx, low, 3.5, '#ff7a6d');
      box(c, dx - 19 * k, over - 46 * k, 38 * k, 25 * k, 5);
      fill(c, shade(c, 0, over - 46 * k, 0, over - 21 * k, '#2f6bd8', '#173a80'));
      dot(c, dx, over - 27 * k, 3 * k, '#ff5546');
      // What they measure
      const gap = 14;
      const pw = (w - 28 - gap) / 2;
      const py = top + 38;
      const ph = h - py - 14;
      ['Eddy current: material', 'Depth sensor: height'].forEach((name, i) => {
        const x = 14 + i * (pw + gap);
        const label = w < 420 ? name.split(': ')[1] : name;
        write(c, label[0].toUpperCase() + label.slice(1), x, py + 2, { size: 13 });
        const [gy, gh] = [py + 12, ph - 12];
        box(c, x, gy, pw, gh, 6);
        fill(c, C.deep);
        const Y = (v) => gy + gh - 6 - v * (gh - 14);
        c.fillStyle = 'rgb(69 209 144 / 0.16)';
        c.fillRect(x, Y(0.7), pw, Y(0.46) - Y(0.7));
        c.save();
        box(c, x, gy, pw, gh, 6);
        c.clip();
        c.beginPath();
        const n = log[i].length;
        let worst = 0;
        for (let j = 0; j < n; j++) {
          const v = log[i][n - 1 - j];
          c.lineTo(x + pw - (j / 259) * pw, Y(v));
          if (j < 60) worst = Math.max(worst, v);
        }
        stroke(c, worst > 0.74 ? C.red : C.blue, 2);
        c.restore();
        write(c, worst > 0.74 ? 'Outside the limits' : worst > 0.46 ? 'OK' : '', x + pw - 9, gy + 18, { size: 13, weight: 640, color: worst > 0.74 ? C.red : C.green, align: 'right' });
      });
    },
  };
}

// 5. A small servo arm that goes where the hand goes ----------------------------------------
// The 21 points of the hand, open and closed, as MediaPipe numbers them.
const OPEN = [[0, 0], [-0.3, -0.14], [-0.52, -0.36], [-0.66, -0.56], [-0.79, -0.74], [-0.24, -0.72], [-0.3, -1.04], [-0.33, -1.26], [-0.35, -1.45], [-0.02, -0.77], [-0.02, -1.14], [-0.02, -1.38], [-0.02, -1.6], [0.19, -0.72], [0.25, -1.06], [0.28, -1.28], [0.3, -1.47], [0.37, -0.6], [0.49, -0.86], [0.56, -1.03], [0.62, -1.19]];
const SHUT = [[0, 0], [-0.26, -0.16], [-0.4, -0.38], [-0.38, -0.6], [-0.27, -0.8], [-0.24, -0.72], [-0.36, -0.98], [-0.33, -0.96], [-0.24, -0.84], [-0.02, -0.77], [-0.08, -1.0], [-0.09, -0.78], [-0.05, -0.62], [0.17, -0.72], [0.17, -0.94], [0.12, -0.74], [0.12, -0.58], [0.34, -0.6], [0.36, -0.8], [0.3, -0.64], [0.27, -0.5]];
const BONES = [[0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [5, 9, 10, 11, 12], [9, 13, 14, 15, 16], [13, 17, 18, 19, 20], [0, 17]];
function arm({ pointer }) {
  let [w, h, now, close, grab] = [0, 0, 0, 0, false];
  const hand = { x: 0, y: 0 };
  const tip = { x: 0, y: 0 };
  const cube = { x: 0, y: 0, v: 0, held: false, low: 0.5 };
  let ready = false;
  const wide = () => w > 560;
  const size = () => (wide() ? Math.min(h * 0.46, w * 0.26) : Math.min(h * 0.4, w * 0.3));
  const root = () => [(wide() ? w * 0.68 : w * 0.56) - size() * 0.95, h * 0.86 - size() * 0.34];
  const floor = () => h * 0.86;
  const side = () => size() * 0.22;
  /** Where the cube goes to and comes back from. */
  const spot = (i) => root()[0] + size() * [1.05, 1.68][i];
  /** The window with the picture of the hand. */
  const webcam = () => (wide() ? [20, 20, w * 0.27, h * 0.56] : [12, 12, w * 0.3, w * 0.3]);
  /** The arm, with the point between its fingers at `tip`. The gripper hangs below the wrist. */
  const pose = () => armTo(tip.x, tip.y, { root: root(), L: size(), drop: side() * 1.7 });
  /** How high it carries the cube. */
  const carry = () => root()[1] - size() * 0.42;
  return {
    ahead: 4.2,
    resize(nw, nh) {
      const old = [w, h];
      [w, h] = [nw, nh];
      if (!ready) {
        Object.assign(hand, { x: spot(0), y: carry() });
        Object.assign(tip, hand);
        Object.assign(cube, { x: spot(0), y: floor() });
        ready = true;
      } else {
        for (const q of [hand, tip, cube]) {
          q.x *= w / old[0];
          q.y *= h / old[1];
        }
        if (!cube.held) cube.y = floor();
      }
    },
    step(dt) {
      now += dt;
      const auto = !pointer.on;
      let to = pointer;
      if (auto) {
        // By itself it takes the cube from one place to the other, and back.
        const q = (now % 9) / 4.5;
        const u = q % 1;
        const [from, goal] = q >= 1 ? [spot(1), spot(0)] : [spot(0), spot(1)];
        const [down, up] = [floor() - side() * 0.45, carry()];
        const x = lerp(cube.held ? from : cube.x, goal, smooth((u - 0.42) / 0.26));
        const y = u < 0.42 ? lerp(up, down, smooth(u / 0.22) - smooth((u - 0.32) / 0.1)) : lerp(up, down, smooth((u - 0.65) / 0.16) - smooth((u - 0.94) / 0.06));
        to = { x, y };
        // It lets go when the cube stands on the table, not before.
        grab = u > 0.25 && (u < 0.8 || (grab && cube.held && cube.y < floor() - 0.5));
      } else grab = pointer.down;
      hand.x = damp(hand.x, to.x, auto ? 14 : 22, dt);
      hand.y = damp(hand.y, to.y, auto ? 14 : 22, dt);
      close = damp(close, grab ? 1 : 0, 14, dt);
      const next = aim(hand, tip, cube, side());
      tip.x = damp(tip.x, next.x, 7, dt);
      tip.y = damp(tip.y, Math.min(next.y, floor() - side() * 0.45), 7, dt);
      const end = pose();
      // `low` is where it holds the cube, measured down to the lower edge.
      const low = (cube.y - end.y) / side();
      if (!cube.held && close > 0.6 && grab && Math.abs(end.x - cube.x) < side() * 0.75 && low > 0.2 && low < 1.1) Object.assign(cube, { held: true, low });
      if (cube.held && !grab) {
        cube.held = false;
        cube.v = 0;
      }
      if (cube.held) {
        cube.x = damp(cube.x, end.x, 30, dt);
        cube.low = Math.min(cube.low, (floor() - end.y) / side());
        cube.y = end.y + cube.low * side();
      } else if (cube.y < floor()) {
        cube.v += dt * h * 4;
        cube.y = Math.min(floor(), cube.y + cube.v * dt);
      }
      cube.x = clamp(cube.x, root()[0] + size() * 0.62, root()[0] + size() * 1.86);
    },
    draw(c) {
      const [rx, ry] = root();
      const L = size();
      const fl = floor();
      // Table
      c.fillStyle = shade(c, 0, fl, 0, h, '#1c2632', '#0d141c');
      c.fillRect(0, fl, w, h - fl);
      c.beginPath();
      c.moveTo(0, fl);
      c.lineTo(w, fl);
      stroke(c, 'rgb(238 242 245 / 0.22)', 1.5);
      const { shoulder, elbow, joint: [ex, ey], wrist: [gx, gy], y: grip } = pose();
      const s = side();
      c.beginPath();
      c.ellipse(cube.x, fl + 5, s * 0.7, 4, 0, 0, 7);
      fill(c, `rgb(0 0 0 / ${0.4 - clamp((fl - cube.y) / h) * 0.4})`);
      const servo = (x, y, a, k = 1) => {
        c.save();
        c.translate(x, y);
        c.rotate(a);
        box(c, -L * 0.1 * k, -L * 0.085 * k, L * 0.27 * k, L * 0.17 * k, 3);
        fill(c, shade(c, 0, -L * 0.09, 0, L * 0.09, '#3f74e8', '#1c3f95'));
        c.restore();
      };
      const link = (x, y, a, long, thick, colors) => {
        c.save();
        c.translate(x, y);
        c.rotate(a);
        box(c, -thick / 2, -thick / 2, long + thick, thick, thick / 2);
        fill(c, shade(c, 0, -thick / 2, 0, thick / 2, ...colors));
        stroke(c, 'rgb(0 0 0 / 0.35)', 1);
        for (let i = 1; i < 5; i++) dot(c, (long * i) / 5, 0, thick * 0.17, '#111922');
        c.restore();
      };
      // Base and shoulder
      box(c, rx - L * 0.34, fl - L * 0.1, L * 0.68, L * 0.1, 4);
      fill(c, shade(c, 0, fl - L * 0.1, 0, fl, '#414d5b', '#1f2832'));
      c.beginPath();
      c.moveTo(rx - L * 0.2, fl - L * 0.1);
      c.lineTo(rx - L * 0.11, ry - L * 0.04);
      c.lineTo(rx + L * 0.11, ry - L * 0.04);
      c.lineTo(rx + L * 0.2, fl - L * 0.1);
      fill(c, shade(c, rx - L * 0.2, 0, rx + L * 0.2, 0, '#596675', '#2a3440'));
      servo(rx, ry, 0);
      const bone = ['#ff9c5c', '#e8692a', '#b84a17'];
      link(rx, ry, shoulder, L, L * 0.15, bone);
      servo(ex, ey, elbow, 0.86);
      // The servo of the gripper hangs from the wrist and always points down.
      box(c, gx - s * 0.37, gy - s * 0.2, s * 0.74, s * 0.82, 3);
      fill(c, shade(c, 0, gy - s * 0.2, 0, gy + s * 0.62, '#3f74e8', '#1c3f95'));
      link(ex, ey, elbow, L, L * 0.125, bone);
      for (const [x, y, k] of [[rx, ry, 0.062], [ex, ey, 0.052], [gx, gy, 0.045]]) {
        dot(c, x, y, L * k, '#dfe5ea');
        dot(c, x, y, L * k * 0.4, '#3a4552');
      }
      if (!cube.held) drawCube();
      // Below it a plate with two fingers. Their rubber pads close on the cube.
      const open = lerp(s * 0.98, s * 0.55, close);
      const g = s * 0.21;
      for (const d of [-1, 1]) {
        c.beginPath();
        for (const [x, y] of [[s * 0.08, -1.02], [open + g, -0.74], [open + g, 0.3], [open, 0.3], [open, -0.55], [s * 0.08, -0.8]]) c.lineTo(gx + d * x, grip + y * s);
        c.closePath();
        fill(c, d < 0 ? '#c9d1d9' : '#aab5c0');
        stroke(c, 'rgb(0 0 0 / 0.35)', 1);
        c.fillStyle = '#26313d';
        c.fillRect(gx + (d < 0 ? -open : open - s * 0.05), grip - s * 0.22, s * 0.05, s * 0.5);
      }
      box(c, gx - s * 0.44, grip - s * 1.13, s * 0.88, s * 0.2, 2);
      fill(c, shade(c, 0, grip - s * 1.13, 0, grip - s * 0.93, '#8d99a6', '#566270'));
      stroke(c, 'rgb(0 0 0 / 0.35)', 1);
      for (const d of [-1, 1]) dot(c, gx + d * s * 0.24, grip - s * 0.88, s * 0.065, '#3a4552');
      if (cube.held) drawCube();
      function drawCube() {
        box(c, cube.x - s / 2, cube.y - s, s, s, 3);
        fill(c, shade(c, cube.x - s / 2, cube.y - s, cube.x + s / 2, cube.y, '#5fe0a4', '#1f9e68'));
        stroke(c, 'rgb(255 255 255 / 0.25)', 1);
      }
      // The hand, as the webcam sees it: it moves over its picture the way the arm moves over the table
      const [vx, vy, vw, vh] = webcam();
      box(c, vx, vy, vw, vh, 10);
      fill(c, shade(c, 0, vy, 0, vy + vh, '#1d2937', '#111923'));
      stroke(c, 'rgb(238 242 245 / 0.2)', 1);
      const k = Math.min(vh * 0.4, vw * 0.4);
      const px = lerp(vx + vw * 0.36, vx + vw * 0.66, clamp((hand.x - rx) / (L * 1.9)));
      const py = lerp(vy + vh * 0.72, vy + vh * 0.95, clamp((hand.y - h * 0.15) / (fl - h * 0.15)));
      const points = OPEN.map(([x, y], i) => [px + lerp(x, SHUT[i][0], close) * k, py + lerp(y, SHUT[i][1], close) * k]);
      c.save();
      box(c, vx, vy, vw, vh, 10);
      c.clip();
      c.lineCap = c.lineJoin = 'round';
      // A soft shape of the hand behind the points
      for (const chain of BONES) {
        c.beginPath();
        for (const i of chain) c.lineTo(...points[i]);
        stroke(c, '#33445a', k * 0.2);
      }
      c.beginPath();
      for (const i of [0, 1, 5, 9, 13, 17]) c.lineTo(...points[i]);
      c.closePath();
      fill(c, '#33445a');
      for (const chain of BONES) {
        c.beginPath();
        for (const i of chain) c.lineTo(...points[i]);
        stroke(c, C.blue, wide() ? 2.4 : 1.5);
      }
      for (const [i, q] of points.entries()) dot(c, ...q, (wide() ? 3.4 : 2) * (i % 4 === 0 && i ? 1.3 : 1), i % 4 === 0 && i ? '#ffffff' : '#c6d3ff');
      c.restore();
      c.lineCap = 'butt';
      if (wide()) write(c, 'Webcam, with the 21 points', vx, vy + vh + 22, { size: 13 });
      const hint = pointer.on ? (pointer.touch ? '' : 'Press and hold to close the hand') : pointer.last === 'touch' || w < 480 ? 'Touch here: your finger is the hand' : 'Move the mouse here: it is the hand';
      write(c, hint, w - 16, 28, { align: 'right', size: wide() ? 14 : 13 });
    },
  };
}

const MAKE = { laser, faults, update, sensors, arm };

/** Starts every drawing on the page. */
export function startDemos() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => (document.body.dataset.still ?? String(calm.matches)) === 'true';
  const all = [];
  let queued = 0;
  let last = 0;
  const wake = () => {
    if (!queued) queued = requestAnimationFrame(tick);
  };
  const seen = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      const d = all.find((q) => q.el === target);
      d.seen = isIntersecting;
      if (isIntersecting) delete target.dataset.wait;
    }
    wake();
  }, { rootMargin: '0px 0px -8% 0px' });
  for (const el of document.querySelectorAll('[data-demo]')) {
    const canvas = document.createElement('canvas');
    const holder = el.querySelector('.screen');
    holder.append(canvas);
    const d = { el, canvas, c: canvas.getContext('2d'), w: 0, h: 0, seen: false, dirty: true, play: 0, pointer: { x: 0, y: 0, on: false, down: false, touch: false } };
    if (!d.c) continue;
    const row = document.createElement('div');
    row.className = 'try';
    const button = (label, act) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.addEventListener('click', () => {
        act();
        d.play = 9; // also runs for a while when motion is switched off
        wake();
      });
      row.append(b);
    };
    d.run = MAKE[el.dataset.demo]({ pointer: d.pointer, button });
    if (row.childElementCount) el.querySelector('.words').append(row);
    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      Object.assign(d.pointer, { x: e.clientX - r.left, y: e.clientY - r.top, on: true, touch: e.pointerType !== 'mouse' });
      d.play = Math.max(d.play, 1.5);
      wake();
    };
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerdown', (e) => {
      move(e);
      d.pointer.down = true;
      d.run.tap?.();
    });
    canvas.addEventListener('pointerup', (e) => {
      d.pointer.down = false;
      if (e.pointerType !== 'mouse') d.pointer.on = false;
    });
    for (const name of ['pointerleave', 'pointercancel']) canvas.addEventListener(name, () => Object.assign(d.pointer, { on: false, down: false }));
    all.push(d);
    el.dataset.wait = ''; // the card rises into view when the page gets there
    seen.observe(el);
    new ResizeObserver(([{ contentRect: r }]) => {
      if (!r.width || (r.width === d.w && r.height === d.h)) return;
      const ratio = Math.min(2, devicePixelRatio || 1);
      [d.w, d.h] = [r.width, r.height];
      canvas.width = Math.round(d.w * ratio);
      canvas.height = Math.round(d.h * ratio);
      d.ratio = ratio;
      d.run.resize(d.w, d.h, ratio);
      d.dirty = true;
      wake();
    }).observe(holder);
  }
  function tick(now) {
    queued = 0;
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    let more = false;
    for (const d of all) {
      if (!d.seen || !d.w) continue;
      if (!still() || d.play > 0) {
        d.play -= dt;
        d.run.step(dt);
        more = true;
      } else {
        if (!d.dirty) continue;
        // Motion is off: show a picture from the middle of the action.
        if (!d.ran) for (let t = 0; t < d.run.ahead; t += 1 / 60) d.run.step(1 / 60);
        d.ran = true;
      }
      d.dirty = false;
      d.c.setTransform(d.ratio, 0, 0, d.ratio, 0, 0);
      d.c.fillStyle = C.back;
      d.c.fillRect(0, 0, d.w, d.h);
      d.run.draw(d.c);
    }
    if (more) wake();
  }
  document.fonts?.ready.then(() => {
    for (const d of all) d.dirty = true;
    wake();
  });
  new MutationObserver(wake).observe(document.body, { attributeFilter: ['data-still'] });
  return all;
}
