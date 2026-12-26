// Scrolls the whole page in small equal steps and reports every place where the 3D picture jumps instead of gliding.
// node scripts/glide.mjs [width]x[height] [step in px] [pointer x] [pointer y]
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const [size = '1536x740', step = 6, px = 0.95, py = -0.8] = process.argv.slice(2);
const script = `(async () => {
  for (let i = 0; i < 100 && !(window.site?.hall && document.body.classList.contains('ready')); i++) await new Promise((r) => setTimeout(r, 150));
  const { camera, eye } = site;
  site.gear(4);
  site.aim(${px}, ${py});
  site.run(3, 0);
  const V = camera.position.constructor;
  const v = new V();
  const px = (p) => { p.project(camera); return [((p.x + 1) / 2) * innerWidth, ((1 - p.y) / 2) * innerHeight]; };
  const marks = [[0, 0, 0], [0.9, 0.3, 0.2], [-0.9, 0.5, -0.2], [0.1, 0.9, 0.6]];
  // Where some fixed points of the scene are on the screen.
  const see = (scene, at) => {
    camera.updateMatrixWorld();
    if (scene === 'eye') return ['lens', 'iris', 'sensor', 'board', 'plugs'].map((n) => px(eye.anchor(site.tags.find((t) => t.name === n), v)));
    return marks.map((m) => px(v.set(at[0] + m[0], at[1] + m[1], at[2] + m[2])));
  };
  const rows = [];
  let before = null;
  const end = document.body.offsetHeight - innerHeight;
  for (let i = 0; i <= Math.ceil(end / ${step}); i++) {
    const y = Math.min(end, i * ${step});
    site.run(0.02, y);
    const p = site.pose;
    // Plain parts of the page lie on top of the 3D view, so a change behind them cannot be seen.
    const covered = [...document.querySelectorAll('.cover')].some((el) => { const r = el.getBoundingClientRect(); return r.top <= 0 && r.bottom >= innerHeight; });
    const hidden = Math.max(p.veil, p.shut) > 0.985 || covered;
    const at = p.scene === 'eye' ? null : before?.scene === p.scene ? before.at : p.t.toArray();
    const now = see(p.scene, at);
    let move = 0;
    if (before && before.scene === p.scene && !hidden && !before.hidden) {
      const old = before.next;
      move = Math.max(...now.map((q, i) => Math.hypot(q[0] - old[i][0], q[1] - old[i][1])));
    } else if (before && before.scene !== p.scene && !hidden) move = 9999; // a cut in plain sight
    const next = p.scene === 'eye' ? now : see(p.scene, p.t.toArray());
    before = { hidden, scene: p.scene, at: p.scene === 'eye' ? null : p.t.toArray(), next };
    rows.push([y, p.place, +move.toFixed(1), +Math.max(p.veil, p.shut).toFixed(2)]);
  }
  const jumps = [];
  for (let i = 3; i < rows.length; i++) {
    // Near the end the steps before it stand in for the missing ones after it.
    const near = [-3, -2, -1, 1, 2, 3].map((k) => (rows[i + k] ?? rows[i - k])[2]).sort((a, b) => a - b);
    if (rows[i][2] > 4 + 2.2 * near[4]) jumps.push({ y: rows[i][0], place: rows[i][1], px: rows[i][2], usual: near[3], cover: rows[i][3], around: rows.slice(i - 3, i + 4).map((r) => r[2]) });
  }
  // The fastest stretches: pixels on the screen per pixel of scrolling, averaged over a tenth of a screen.
  const n = Math.max(1, Math.round(innerHeight / 10 / ${step}));
  const pace = [];
  for (let i = n; i < rows.length - n; i += n) {
    const part = rows.slice(i - n, i + n + 1).map((r) => (r[2] < 9000 ? r[2] : 0));
    pace.push({ y: rows[i][0], place: rows[i][1], speed: +(part.reduce((a, b) => a + b, 0) / part.length / ${step}).toFixed(1), cover: rows[i][3] });
  }
  const fast = pace.filter((p) => p.speed > 2.5).map((p) => p.y + ' ' + p.place + ' x' + p.speed + (p.cover ? ' covered ' + p.cover : ''));
  return { steps: rows.length, jumps, fast };
})()`;
const r = spawnSync(process.execPath, [fileURLToPath(new URL('shots.mjs', import.meta.url)), process.env.TEMP ?? '.', size, '?test', `-glide=${script}`], { encoding: 'utf8' });
const line = r.stdout.split('\n').find((l) => l.startsWith('-glide')) ?? r.stdout;
console.log(size, line.replace('-glide ', '').replaceAll('","', '"\n  "'), r.stderr.trim());
