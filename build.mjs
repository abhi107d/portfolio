// Bundles src/ into docs/: app.js runs the page at once and then loads the 3D part, main-*.js.
import { createHash } from 'node:crypto';
import { readFile, readdir, unlink, writeFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

export const root = fileURLToPath(new URL('.', import.meta.url));
const docs = `${root}docs/`;
const version = async (file) => createHash('sha256').update(await readFile(docs + file)).digest('hex').slice(0, 8);

/** Write the names of the new files into index.html, so a browser never mixes them with older ones it has kept. */
const link = {
  name: 'link',
  setup(build) {
    build.onEnd(async ({ errors, metafile }) => {
      if (errors.length) return;
      const files = Object.keys(metafile.outputs).map((f) => basename(f));
      for (const f of await readdir(docs)) if (/^(main|chunk)-\w{8}\.js$/.test(f) && !files.includes(f)) await unlink(docs + f);
      const page = await readFile(`${docs}index.html`, 'utf8');
      // The page itself first, the large 3D part last.
      const app = `app.js?v=${await version('app.js')}`;
      const load = (f) => `<link rel="modulepreload" href="${f}"${f.startsWith('main') ? ' fetchpriority="low"' : ''}>\n`;
      const early = [app, ...files.filter((f) => f !== 'app.js').sort()].map(load).join('');
      const next = page
        .replace(/<link rel="modulepreload".*\n/g, '')
        .replace(/(<link rel="stylesheet" href="style\.css)[^"]*(">\n)/, `$1?v=${await version('style.css')}$2${early}`)
        .replace(/(<script type="module" src=")app\.js[^"]*"/, `$1${app}"`);
      if (next !== page) await writeFile(`${docs}index.html`, next);
    });
  },
};

export const options = {
  absWorkingDir: root,
  entryPoints: { app: 'src/page.js' },
  bundle: true,
  splitting: true,
  minify: true,
  format: 'esm',
  target: 'es2021',
  outdir: 'docs',
  metafile: true,
  logLevel: 'info',
  plugins: [link],
};

if (process.argv[1] === fileURLToPath(import.meta.url)) await esbuild.build(options);
