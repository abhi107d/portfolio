// Screenshots of the running dev server at exact sizes.
// node scripts/shots.mjs <out folder> <width>x<height> <query> name=<js expression> ...
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { visit, wait } from './browser.mjs';

const [out, size, query, ...shots] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
await visit(size, query, async ({ send, run }) => {
  for (const shot of shots) {
    const cut = shot.indexOf('=');
    const name = shot.slice(0, cut);
    console.log(name, JSON.stringify(await run(shot.slice(cut + 1))));
    if (name.startsWith('-')) continue;
    await wait(180);
    const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 88 });
    writeFileSync(path.join(out, `${name}.jpg`), Buffer.from(data, 'base64'));
  }
});
