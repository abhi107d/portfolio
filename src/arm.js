// The small servo arm in "More projects": two links of equal length, and a gripper that hangs from the wrist.
import { clamp } from './kit.js';

/**
 * Where the point between the open fingers (`tip`) goes next when it is sent to `hand`. Beside the cube it stays
 * above it, so that no finger runs into it: first up, then across. Near the cube it lines up with it.
 */
export function aim(hand, tip, cube, side) {
  if (cube.held) return hand;
  const above = cube.y - side * 1.5;
  const off = Math.abs(tip.x - cube.x);
  if (Math.abs(hand.x - cube.x) < side * 1.2) return { x: cube.x, y: off < side * 0.25 ? hand.y : Math.min(hand.y, above) };
  return { x: tip.y > above + side * 0.2 && off < side * 2 ? tip.x : hand.x, y: Math.min(hand.y, above) };
}

const LEVEL = 0.2; // the forearm never points up by more than this, so it stays clear of the fingers

/**
 * The pose that brings the point between the fingers to (x, y), or as near as the arm gets.
 * `root` is the shoulder, `L` the length of a link and `drop` how far that point hangs below the wrist.
 * As on a canvas, y grows downwards.
 */
export function armTo(x, y, { root: [rx, ry], L, drop }) {
  // The place of the wrist, seen from the shoulder and measured in links. The elbow always stays on top.
  // High up it keeps further out, so the arm does not lean back over its base.
  const high = (y - drop - ry) / L;
  const wx = clamp((x - rx) / L, 0.62 + 0.4 * clamp(-high - 0.2), 1.9);
  const wy = clamp(high, -Math.sin(LEVEL) - Math.sqrt(1 - (wx - Math.cos(LEVEL)) ** 2), 0.3);
  const a = Math.atan2(wy, wx);
  const bend = Math.acos((wx * wx + wy * wy) / 2 - 1);
  const [shoulder, elbow] = [a - bend / 2, a + bend / 2];
  const joint = [rx + Math.cos(shoulder) * L, ry + Math.sin(shoulder) * L];
  const wrist = [rx + wx * L, ry + wy * L];
  return { shoulder, elbow, joint, wrist, x: wrist[0], y: wrist[1] + drop };
}
