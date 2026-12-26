// Swipes through the whole page on a phone, down and up again, and checks that every swipe ends on the next view: none
// is skipped, and none is missed.
// node scripts/swipe.mjs [width]x[height] [ms for one swipe] [its length, as a share of the screen]
import { visit, wait } from './browser.mjs';

const [size = '390x664', ms = 45, share = 0.6] = process.argv.slice(2);
await visit(size, '?test', async ({ send, run, width, height }) => {
  await run(`(async () => {
    for (let i = 0; i < 100 && !(window.site?.hall && document.body.classList.contains('ready')); i++) await new Promise((r) => setTimeout(r, 150));
    await new Promise((r) => setTimeout(r, 2500));
  })()`);
  const views = await run('site.stops');
  const end = await run('document.body.offsetHeight - innerHeight');
  const at = views.map((v) => Math.min(v.y, end));
  const ways = at.slice(1).map((y, i) => (y - at[i]) / height);
  console.log(`${size}: ${views.length} views, ${(end / height + 1).toFixed(1)} screens, ways of ${Math.min(...ways).toFixed(2)} to ${Math.max(...ways).toFixed(2)} screens`);
  if (process.env.LIST) console.log(views.map((v, i) => `${v.name} ${v.y} (+${i ? ways[i - 1].toFixed(2) : 0})`).join('\n'));
  /** One swipe of the finger, at its real pace. Returns where the page comes to rest and after how long. */
  async function swipe(up) {
    const [from, d] = up ? [height * 0.2, height * share] : [height * 0.85, -height * share];
    const touch = (type, y) => send('Input.dispatchTouchEvent', { type, touchPoints: y == null ? [] : [{ x: Math.round(width / 2), y }] });
    const n = Math.max(3, Math.round(ms / 8));
    const start = performance.now();
    const sent = [touch('touchStart', from)];
    for (let i = 1; i <= n; i++) {
      while (performance.now() < start + (ms * i) / n) await new Promise((r) => setImmediate(r));
      sent.push(touch('touchMove', from + (d * i) / n));
    }
    sent.push(touch('touchEnd'));
    await Promise.all(sent);
    let y = -1;
    let rest = performance.now();
    for (; performance.now() - rest < 350 && rest - start < 6000; await wait(25)) {
      const now = await run('scrollY');
      if (Math.abs(now - y) > 0.6) [y, rest] = [now, performance.now()];
    }
    return [y, rest - start];
  }
  const near = (y) => at.reduce((best, v, j) => (Math.abs(v - y) < Math.abs(at[best] - y) ? j : best), 0);
  let i = near(await run('scrollY'));
  for (const up of [false, true]) {
    const wrong = [];
    const times = [];
    for (let k = 1; k < views.length && (up ? i : i < views.length - 1); k++) {
      const [y, time] = await swipe(up);
      const want = i + (up ? -1 : 1);
      const got = near(y);
      const off = Math.round(y - at[got]);
      if (got !== want || Math.abs(off) > 2) wrong.push(`${views[i].name} -> ${views[got].name}${Math.abs(off) > 2 ? ` (${off} px off)` : ''}, not ${views[want].name}`);
      times.push(time);
      i = got;
    }
    times.sort((a, b) => a - b);
    console.log(up ? 'up:  ' : 'down:', `${times.length} swipes, ${wrong.length} wrong, now at ${views[i].name}; each takes ${Math.round(times[times.length >> 1])} ms, at most ${Math.round(times.at(-1))} ms`);
    for (const w of wrong) console.log('  ', w);
  }
});
