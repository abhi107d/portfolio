export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => {
  t = clamp(t);
  return t * t * t * (t * (t * 6 - 15) + 10);
};
export const damp = (a, b, rate, dt) => lerp(a, b, 1 - Math.exp(-rate * dt));

/** A value that follows its target with weight: it speeds up and slows down, and never overshoots. */
export class Spring {
  constructor(value = 0, rate = 8) {
    this.value = this.target = value;
    this.speed = 0;
    this.rate = rate;
  }
  set(value) {
    this.value = this.target = value;
    this.speed = 0;
    return value;
  }
  step(dt, target = this.target) {
    this.target = target;
    const w = this.rate;
    const e = Math.exp(-w * dt);
    const off = this.value - target;
    const k = this.speed + w * off;
    this.value = target + (off + k * dt) * e;
    this.speed = (this.speed - w * k * dt) * e;
    return this.value;
  }
}

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
