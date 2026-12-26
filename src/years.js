// The experience section as a measurement: a stack of gauge blocks, each as tall as the time it took,
// and a height gauge that reads them one after the other. One year is one unit high.
import { clamp, lerp, smooth } from './kit.js';

const MONTH = 1 / 12;
const LEAF = 15 / 365; // the first internship took 15 days

/** Months from the first day of a month (1 to 12) to `now`. */
export const monthsSince = (year, month, now) => (now.getFullYear() - year) * 12 + now.getMonth() + 1 - month;

/** Half the width of each kind of block. Every block is a little wider than the one above, so the gauge can rest on it. */
export const HALF = { engineer: 0.73, intern: 0.85, college: 0.98, leaf: 1.16 };
/** Where the gauge has to stand to rest on each step: how far its tip lies to the right of the middle of the stack. */
const TIP = { engineer: 0.62, intern: 0.745, leaf: 1.0, college: 0.87 };
const ASIDE = 1.2; // here the tip is clear of all blocks
const GAP = 0.07; // it lifts off this far before it moves

/** The stack on a given day: the job at the top grows by one plate every month. */
export function stackOf(now = new Date()) {
  const plates = Math.max(1, monthsSince(2025, 11, now));
  const college = 4 + LEAF;
  const intern = college + 2 * MONTH;
  const top = intern + plates * MONTH;
  return {
    plates,
    month: MONTH,
    leaf: LEAF,
    top,
    // Newest first, as in the list. `per` turns height into the unit on the display.
    steps: [
      { name: 'engineer', label: 'SOFTWARE ENGINEER', from: intern, to: top, unit: 'months', per: 12, digits: 1 },
      { name: 'intern', label: 'INTERNSHIP', from: college, to: intern, unit: 'months', per: 12, digits: 1 },
      { name: 'leaf', label: 'FIRST INTERNSHIP', from: 2, to: 2 + LEAF, unit: 'days', per: 365, digits: 1 },
      { name: 'college', label: 'B.TECH', from: 0, to: college, unit: 'years', per: 4 / college, digits: 2 },
    ],
  };
}

const REST = [0.16, 0.34, 0.44, 0.62, 0.72, 0.9];
/** From how far the section is scrolled (0 to 1) to the step being measured, with a rest on every step. */
export function stepAt(s) {
  let k = 0;
  for (let i = 0; i < 3; i++) k += clamp((s - REST[i * 2]) / (REST[i * 2 + 1] - REST[i * 2]));
  return k;
}
/** The middle of the rest on step `i`, to scroll there. */
export const restOf = (i) => ((i ? REST[i * 2 - 1] : 0) + (REST[i * 2] ?? 1)) / 2;

/**
 * Where the tip of the gauge is: `x` from the middle of the stack, `y` above the plate.
 * `k` is the step from `stepAt`; from -1 to 0 the last plate lands and the gauge comes in above it.
 */
export function gaugeAt(k, { steps, top }) {
  if (k <= 0) {
    const q = clamp(k + 1);
    const down = smooth((q - 0.82) / 0.18);
    return { x: lerp(ASIDE + 0.2, TIP.engineer, smooth((q - 0.5) / 0.3)), y: lerp(top + 0.62, top + GAP, smooth(q / 0.7)) - GAP * down, step: 0, land: smooth(q / 0.52) };
  }
  const i = Math.min(steps.length - 1, Math.floor(k));
  const q = k - i;
  const a = steps[i];
  const b = steps[Math.min(i + 1, steps.length - 1)];
  const lift = GAP * (smooth(q / 0.14) - smooth((q - 0.86) / 0.14));
  const out = lerp(TIP[a.name], ASIDE, smooth((q - 0.08) / 0.22));
  return { x: lerp(out, TIP[b.name], smooth((q - 0.72) / 0.18)), y: lerp(a.to, b.to, smooth((q - 0.25) / 0.47)) + lift, step: q < 0.5 ? i : Math.min(i + 1, steps.length - 1), land: 1 };
}

/** What the display shows for a tip at height `y`. */
export const reading = (step, y) => Math.max(0, (y - step.from) * step.per).toFixed(step.digits);
