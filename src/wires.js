// Wires with right angles and round corners, as in a machine setup diagram.

/** Drops points that are not corners: doubles, and those on a straight line. */
function corners(points) {
  const out = [];
  for (const p of points) {
    const [a, b] = out.slice(-2);
    const last = out.at(-1);
    if (last && Math.hypot(p[0] - last[0], p[1] - last[1]) < 0.5) continue;
    if (b && Math.abs((b[0] - a[0]) * (p[1] - b[1]) - (b[1] - a[1]) * (p[0] - b[0])) < 0.5) out.pop();
    out.push(p);
  }
  return out;
}
/** An SVG path through the points, with every corner rounded. */
export function bend(points, radius = 10) {
  const p = corners(points);
  const n = (v) => +v.toFixed(1);
  let d = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 1; i < p.length - 1; i++) {
    const [a, b, c] = [p[i - 1], p[i], p[i + 1]];
    const [u, v] = [Math.hypot(a[0] - b[0], a[1] - b[1]), Math.hypot(c[0] - b[0], c[1] - b[1])];
    const r = Math.min(radius, u / 2, v / 2);
    const near = (q, long) => [b[0] + ((q[0] - b[0]) / long) * r, b[1] + ((q[1] - b[1]) / long) * r];
    const [e, f] = [near(a, u), near(c, v)];
    d += `L${n(e[0])} ${n(e[1])}Q${n(b[0])} ${n(b[1])} ${n(f[0])} ${n(f[1])}`;
  }
  const end = p.at(-1);
  return `${d}L${n(end[0])} ${n(end[1])}`;
}
export const long = (points) => points.slice(1).reduce((sum, p, i) => sum + Math.hypot(p[0] - points[i][0], p[1] - points[i][1]), 0);

/**
 * Joins all ports on one side with all ports on the other: every wire runs to a shared line at `x`,
 * along it, and on to its port. With `over`, the wires cross on that height to a second line at `x2`.
 */
export function harness(from, to, x, over, x2) {
  return Array.from({ length: Math.max(from.length, to.length) }, (_, i) => {
    const [a, b] = [from[i % from.length], to[i % to.length]];
    return over == null ? [a, [x, a[1]], [x, b[1]], b] : [a, [x, a[1]], [x, over], [x2, over], [x2, b[1]], b];
  });
}
