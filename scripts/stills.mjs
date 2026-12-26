// node scripts/stills.mjs: the still pictures of "More projects", shown until the 3D is ready or where it does not work.
// Writes docs/media/more-<name>.webp for wide screens and more-<name>-s.webp for phones. Needs `npm start`.
import { writeFileSync } from 'node:fs';
import { visit } from './browser.mjs';

const AT = { laser: 2.3, faults: 5, update: 4.3, sensors: 3.4, arm: 2.4 }; // seconds into the scene
for (const [size, end, sharp] of [['1530x864', '', 1.6], ['390x700', '-s', 2]]) {
  await visit(size, '?test', async ({ run }) => {
    await run('site.demos.prepare()');
    for (const [name, seconds] of Object.entries(AT)) {
      const url = await run(`(() => {
        const { all, studio } = site.demos;
        const d = all.find((q) => q.el.dataset.demo === '${name}');
        for (let t = 0; t < ${seconds}; t += 1 / 60) d.run.step(1 / 60, d.pointer, d.w, d.h);
        const c = document.createElement('canvas');
        [c.width, c.height] = [Math.round(d.w * ${sharp}), Math.round(d.h * ${sharp})];
        studio.sizes([[c.width, c.height]]);
        studio.shoot(d.run.scene, d.run.camera, c.width, c.height, c.getContext('2d'));
        return c.toDataURL('image/webp', 0.84);
      })()`);
      const data = Buffer.from(url.split(',')[1], 'base64');
      writeFileSync(new URL(`../docs/media/more-${name}${end}.webp`, import.meta.url), data);
      console.log(`more-${name}${end}.webp`, Math.round(data.length / 1024), 'KB');
    }
  });
}
