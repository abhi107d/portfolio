// Small, dependency-free machine-vision routines. They run on the pixels the
// page's own inspection cameras render, so every verdict on the site is measured.

const N4 = [1, 0, -1, 0, 0, 1, 0, -1];

/** Label 4-connected regions of `mask` (Uint8Array, 1 = inside). */
export function regions(mask, w, h) {
  const labels = new Int32Array(w * h);
  const stack = new Int32Array(w * h);
  const out = [];
  for (let start = 0; start < mask.length; start++) {
    if (!mask[start] || labels[start]) continue;
    const id = out.length + 1;
    const r = { id, area: 0, x0: w, y0: h, x1: 0, y1: 0, sx: 0, sy: 0, border: false };
    let top = 0;
    stack[top++] = start;
    labels[start] = id;
    while (top) {
      const p = stack[--top];
      const x = p % w;
      const y = (p / w) | 0;
      r.area++;
      r.sx += x;
      r.sy += y;
      if (x < r.x0) r.x0 = x;
      if (x > r.x1) r.x1 = x;
      if (y < r.y0) r.y0 = y;
      if (y > r.y1) r.y1 = y;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) r.border = true;
      for (let k = 0; k < 8; k += 2) {
        const nx = x + N4[k];
        const ny = y + N4[k + 1];
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const q = ny * w + nx;
        if (mask[q] && !labels[q]) {
          labels[q] = id;
          stack[top++] = q;
        }
      }
    }
    r.cx = r.sx / r.area;
    r.cy = r.sy / r.area;
    out.push(r);
  }
  return { labels, list: out };
}

/**
 * Measure a dark part on a bright backlight.
 * Returns the outer diameter (from the filled area), the number of through
 * holes, and how far the outer edge dips inward (0 = a perfect disc).
 */
export function measurePart(rgba, w, h, mmPerPixel, { minHole = 12 } = {}) {
  const part = new Uint8Array(w * h);
  const back = new Uint8Array(w * h);
  for (let i = 0; i < part.length; i++) {
    const dark = rgba[i * 4] < 128;
    part[i] = dark ? 1 : 0;
    back[i] = dark ? 0 : 1;
  }
  const fg = regions(part, w, h);
  if (!fg.list.length) return null;
  const body = fg.list.reduce((a, b) => (b.area > a.area ? b : a));
  const bg = regions(back, w, h);
  const holes = bg.list.filter((r) => !r.border && r.area >= minHole);

  let area = body.area;
  let sx = body.sx;
  let sy = body.sy;
  for (const hole of holes) {
    area += hole.area;
    sx += hole.sx;
    sy += hole.sy;
  }
  const cx = sx / area;
  const cy = sy / area;

  // Outer radius in 120 directions: the farthest part pixel in each slice.
  const BINS = 120;
  const reach = new Float32Array(BINS);
  const edge = [];
  for (let y = body.y0; y <= body.y1; y++) {
    for (let x = body.x0; x <= body.x1; x++) {
      const p = y * w + x;
      if (fg.labels[p] !== body.id) continue;
      const inside =
        x > 0 && y > 0 && x < w - 1 && y < h - 1 &&
        part[p - 1] && part[p + 1] && part[p - w] && part[p + w];
      if (inside) continue;
      edge.push(p);
      const dx = x - cx;
      const dy = y - cy;
      const bin = Math.floor(((Math.atan2(dy, dx) + Math.PI) / (2 * Math.PI)) * BINS) % BINS;
      const d = Math.hypot(dx, dy);
      if (d > reach[bin]) reach[bin] = d;
    }
  }
  const sorted = Array.from(reach).sort((a, b) => a - b);
  const typical = sorted[BINS >> 1];
  const dip = Math.max(0, 1 - sorted[1] / typical);

  return {
    diameter: 2 * Math.sqrt(area / Math.PI) * mmPerPixel,
    holes: holes.length,
    dip,
    cx,
    cy,
    radius: typical,
    edge,
    holeRegions: holes,
  };
}

/** Compare a measurement with the drawing. The first failed rule is the reason. */
export function judge(m, spec) {
  if (!m) return { ok: false, reason: 'No part in view' };
  if (m.dip > spec.maxDip) return { ok: false, reason: 'Chipped edge' };
  if (m.holes !== spec.holes) return { ok: false, reason: `${m.holes} holes, needs ${spec.holes}` };
  const off = m.diameter - spec.diameter;
  if (Math.abs(off) > spec.tolerance) {
    return { ok: false, reason: `${Math.abs(off).toFixed(1)} mm ${off < 0 ? 'under' : 'over'} size` };
  }
  return { ok: true, reason: 'Within tolerance' };
}

/** Golden-image comparison: where does `image` differ from `golden`? */
export function difference(golden, image, w, h, { threshold = 60, minArea = 24 } = {}) {
  const mask = new Uint8Array(w * h);
  for (let i = 0; i < mask.length; i++) {
    const p = i * 4;
    const d =
      Math.abs(golden[p] - image[p]) +
      Math.abs(golden[p + 1] - image[p + 1]) +
      Math.abs(golden[p + 2] - image[p + 2]);
    if (d > threshold) mask[i] = 1;
  }
  return regions(mask, w, h).list.filter((r) => r.area >= minArea);
}

/**
 * Reads a line-scan picture one row at a time, as it arrives from the camera, and
 * reports every object as soon as it has passed completely.
 * `row` is RGB, `back` the background colour of the belt or light bar.
 */
export function createStripReader({ width, back, onObject }) {
  let open = [];
  let line = 0;
  const isBack = (row, i) => Math.abs(row[i] - back[0]) + Math.abs(row[i + 1] - back[1]) + Math.abs(row[i + 2] - back[2]) < 90;
  return function push(row) {
    // 1. Runs of object pixels in this row.
    const runs = [];
    for (let x = 0; x < width; x++) {
      if (isBack(row, x * 3)) continue;
      const run = { x0: x, x1: x, n: 0, sx: 0, light: 0, tint: 0, dark: 0, darkX: 0 };
      for (; x < width && !isBack(row, x * 3); x++) {
        const [r, g, b] = [row[x * 3], row[x * 3 + 1], row[x * 3 + 2]];
        const light = (r + g + b) / 3;
        run.x1 = x;
        run.n++;
        run.sx += x;
        run.light += light;
        run.tint += r - b;
        if (light < 188) {
          run.dark++;
          run.darkX += x;
        }
      }
      runs.push(run);
    }
    // 2. Join them to the objects they touch in the row before.
    const next = [];
    for (const run of runs) {
      let home = null;
      for (const o of open) {
        if (o.gone || !o.last.some((l) => l.x0 <= run.x1 + 1 && l.x1 >= run.x0 - 1)) continue;
        if (!home) home = o;
        else {
          for (const k of ['n', 'sx', 'sy', 'light', 'tint', 'dark', 'darkX', 'darkY']) home[k] += o[k];
          home.x0 = Math.min(home.x0, o.x0);
          home.x1 = Math.max(home.x1, o.x1);
          home.y0 = Math.min(home.y0, o.y0);
          home.now.push(...o.now);
          home.last.push(...o.last);
          o.gone = true;
        }
      }
      if (!home) {
        home = { n: 0, sx: 0, sy: 0, light: 0, tint: 0, dark: 0, darkX: 0, darkY: 0, x0: run.x0, x1: run.x1, y0: line, last: [], now: [], gone: false };
        open.push(home);
      }
      for (const k of ['n', 'sx', 'light', 'tint', 'dark', 'darkX']) home[k] += run[k];
      home.sy += run.n * line;
      home.darkY += run.dark * line;
      home.x0 = Math.min(home.x0, run.x0);
      home.x1 = Math.max(home.x1, run.x1);
      home.now.push(run);
    }
    // 3. Objects without a run in this row are complete.
    for (const o of open) {
      if (o.gone) continue;
      if (o.now.length) {
        o.last = o.now;
        o.now = [];
        next.push(o);
      } else {
        onObject({
          area: o.n, x: o.sx / o.n, y: o.sy / o.n, x0: o.x0, x1: o.x1, y0: o.y0, y1: line - 1,
          light: o.light / o.n, tint: o.tint / o.n, dark: o.dark / o.n,
          darkX: o.dark ? o.darkX / o.dark : 0, darkY: o.dark ? o.darkY / o.dark : 0,
        });
      }
    }
    open = next;
    line++;
  };
}

/** Sort one object from the strip. `size` is the picture area of a whole grain. */
export function judgeGrain(o, size) {
  if (o.area < size * 0.12) return { ok: true, reason: 'Dust' };
  if (o.dark > 0.24) return { ok: false, reason: o.tint < 34 ? 'Stone' : 'Discoloured', x: o.darkX, y: o.darkY };
  if (o.area < size * 0.62) return { ok: false, reason: 'Broken', x: o.x, y: o.y };
  return { ok: true, reason: 'Whole grain' };
}
