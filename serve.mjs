// Local development server: rebuilds src/ on every change and serves docs/.
import * as esbuild from 'esbuild';
import { options, root } from './build.mjs';

const context = await esbuild.context(options);
await context.watch();
const { port } = await context.serve({ servedir: `${root}docs`, host: '127.0.0.1', port: 4173 });
console.log(`http://127.0.0.1:${port}`);
