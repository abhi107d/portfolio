/**
 * Smooth curve through keys `[at, [values]]`: it passes every key at speed, without stops or overshoot
 * (monotone cubic interpolation, Fritsch and Carlson 1980).
 */
export function track(keys) {
  const list = keys.filter(([at], i) => !i || at > keys[i - 1][0] + 1e-6);
  const n = list.length;
  const size = list[0][1].length;
  const secant = (i, k) => (list[i + 1][1][k] - list[i][1][k]) / (list[i + 1][0] - list[i][0]);
  const slopes = list.map((_, i) =>
    Array.from({ length: size }, (_, k) => {
      if (n < 2) return 0;
      if (!i) return secant(0, k);
      if (i === n - 1) return secant(n - 2, k);
      const [a, b] = [secant(i - 1, k), secant(i, k)];
      if (a * b <= 0) return 0;
      const [ha, hb] = [list[i][0] - list[i - 1][0], list[i + 1][0] - list[i][0]];
      return (3 * (ha + hb)) / ((2 * hb + ha) / a + (hb + 2 * ha) / b);
    }),
  );
  const out = Array(size);
  return (at) => {
    if (at <= list[0][0] || n < 2) return list[0][1];
    if (at >= list[n - 1][0]) return list[n - 1][1];
    let i = 0;
    while (at > list[i + 1][0]) i++;
    const h = list[i + 1][0] - list[i][0];
    const t = (at - list[i][0]) / h;
    const [t2, t3] = [t * t, t * t * t];
    for (let k = 0; k < size; k++) {
      out[k] = (2 * t3 - 3 * t2 + 1) * list[i][1][k] + (t3 - 2 * t2 + t) * h * slopes[i][k] + (3 * t2 - 2 * t3) * list[i + 1][1][k] + (t3 - t2) * h * slopes[i + 1][k];
    }
    return out;
  };
}
