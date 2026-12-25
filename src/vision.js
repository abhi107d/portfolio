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
