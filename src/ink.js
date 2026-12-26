// Words, tags and little charts drawn over the 3D pictures of "More projects". They stay sharp at every size.
import * as THREE from 'three';
import { clamp } from './kit.js';

export const C = { back: '#0a1017', deep: '#121b26', ink: '#eef2f5', soft: '#aebac6', dim: '#7d8a99', line: '#2b394a', blue: '#8fa8ff', orange: '#ff9554', green: '#4fdc9b', red: '#ff6b5a', amber: '#ffc14d' };
export const SANS = '"Archivo Variable", system-ui, sans-serif';

export function write(c, text, x, y, { size = 14, weight = 500, color = C.soft, align = 'left', most } = {}) {
  c.font = `${weight} ${size}px ${SANS}`;
  if (most) {
    const wide = c.measureText(text).width;
    if (wide > most) c.font = `${weight} ${(size * most) / wide}px ${SANS}`;
  }
  c.textAlign = align;
  c.textBaseline = 'alphabetic';
  c.fillStyle = color;
  c.fillText(text, x, y);
}
export const width = (c, text, size, weight = 500) => {
  c.font = `${weight} ${size}px ${SANS}`;
  return c.measureText(text).width;
};
export function box(c, x, y, w, h, r = 0) {
  c.beginPath();
  if (r && c.roundRect) c.roundRect(x, y, w, h, r);
  else c.rect(x, y, w, h);
}
export const fill = (c, style) => {
  c.fillStyle = style;
  c.fill();
};
export const stroke = (c, style, wide = 1.5) => {
  c.strokeStyle = style;
  c.lineWidth = wide;
  c.stroke();
};
export const dot = (c, x, y, r, style) => {
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  fill(c, style);
};
export const line = (c, points, style, wide = 1.5) => {
  c.beginPath();
  for (const p of points) c.lineTo(p[0], p[1]);
  stroke(c, style, wide);
};
/** Dark glass behind words and charts. */
export function panel(c, x, y, w, h, r = 8) {
  box(c, x, y, w, h, r);
  fill(c, 'rgb(8 13 19 / 0.74)');
  box(c, x + 0.5, y + 0.5, w - 1, h - 1, r);
  stroke(c, 'rgb(190 208 230 / 0.16)', 1);
}
/** A short text on a dark tag whose lower edge is at y, kept inside the picture. */
export function tag(c, w, text, x, y, color = C.ink, size = 14) {
  const wide = width(c, text, size, 640) + size * 1.3;
  const high = size * 1.75;
  const left = clamp(x - wide / 2, 6, w - wide - 6);
  panel(c, left, y - high, wide, high, 7);
  write(c, text, left + size * 0.65, y - high * 0.31, { size, weight: 640, color });
}
/** A line of advice, with its left end at x and its middle at y. */
export function note(c, text, x, y, size = 13.5) {
  const wide = width(c, text, size, 560) + 20;
  panel(c, x, y - 13, wide, 26, 7);
  write(c, text, x + 10, y + size * 0.35, { size, weight: 560, color: C.ink });
}
/** A name at the end of a thin line that starts at a point of the picture. */
export function pin(c, w, [x, y], [dx, dy], text, { color = C.ink, size = 13.5, alpha = 1 } = {}) {
  if (alpha <= 0.01) return;
  c.save();
  c.globalAlpha *= alpha;
  const wide = width(c, text, size, 600) + 16;
  const end = [x + dx, y + dy];
  const left = clamp(end[0] - (dx < -8 ? wide : dx > 8 ? 0 : wide / 2), 6, w - wide - 6);
  const near = clamp(end[0], left + 6, left + wide - 6);
  const top = Math.max(5, dy < 0 ? end[1] - 23 : end[1]);
  line(c, [[x, y], [near, dy < 0 ? top + 23 : top]], 'rgb(214 226 240 / 0.55)', 1.2);
  dot(c, x, y, 2.6, color);
  panel(c, left, top, wide, 23, 6);
  write(c, text, left + 8, top + 16, { size, weight: 600, color });
  c.restore();
}

const at = new THREE.Vector3();
/** Where a point of the scene lies in the picture. */
export function spot(point, camera, w, h) {
  if (Array.isArray(point)) at.fromArray(point);
  else at.copy(point);
  at.project(camera);
  return [(at.x * 0.5 + 0.5) * w, (0.5 - at.y * 0.5) * h];
}
