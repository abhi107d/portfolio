// Local development server: rebuilds src/ on every change and serves docs/.
import * as esbuild from 'esbuild';
import { fileURLToPath } from 'node:url';

const absWorkingDir = fileURLToPath(new URL('.', import.meta.url));
const context = await esbuild.context({
  absWorkingDir,
  entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2021', outfile: 'docs/app.js', logLevel: 'info',
});
await context.watch();
const { port } = await context.serve({ servedir: `${absWorkingDir}docs`, host: '127.0.0.1', port: 4173 });
console.log(`http://127.0.0.1:${port}`);
