// The first thing that runs: the page itself. It is small, so everything can be read and swiped at once. The 3D part is
// a hundred times as large and comes after it.
import { plain, stops, watch } from './layout.js';
import { playClips } from './clips.js';
import { startTools } from './tools.js';

playClips();
startTools();
watch();
window.early?.(stops.by);
import('./main.js').catch((e) => {
  console.error(e);
  plain();
});
