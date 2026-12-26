import test from 'node:test';
import assert from 'node:assert/strict';

// The cell draws a few labels on canvases; the check needs only the motion.
const pen = new Proxy({}, { get: (_, key) => (key === 'createLinearGradient' ? () => ({ addColorStop() {} }) : () => {}), set: () => true });
globalThis.document ??= { createElement: () => ({ getContext: () => pen }) };
const { createRobot } = await import('../src/robot.js');

test('the arm carries every part from the blue tray to the black one', () => {
  const robot = createRobot();
  const seen = [robot.trays.join()];
  let last = null;
  for (let t = 0; t < 120 && robot.trays[1] < 6; t += 1 / 60) {
    robot.update(1 / 60);
    robot.group.updateMatrixWorld(true);
    const now = robot.trays.join();
    if (now !== seen.at(-1)) seen.push(now);
    const { tool, part } = robot.reach();
    if (last) assert.ok(tool.distanceTo(last) * 60 < 4, `the gripper jumps by ${tool.distanceTo(last).toFixed(3)}`);
    if (part) assert.ok(Math.hypot(part.x - tool.x, part.z - tool.z) < 0.01, 'the part stays in the gripper');
    last = tool;
  }
  assert.deepEqual(seen, ['6,0', '5,0', '5,1', '4,1', '4,2', '3,2', '3,3', '2,3', '2,4', '1,4', '1,5', '0,5', '0,6']);
});
