// Moves through the whole page on a phone in every way there is, and checks that one swipe is one view: the page has to
// come to rest on the next view, and it must not run past it on the way there.
// node scripts/swipe.mjs [width]x[height] [flick,slow,long,pad,wheel,keys,odd]
import { visit, wait } from './browser.mjs';

const GIVE = 48; // px the page gives way below a finger that pushes on and on
const [size = '390x664', what = 'flick,slow,long,pad,wheel,keys,odd'] = process.argv.slice(2);
await visit(size, '?test', async ({ send, run, width, height }) => {
  await run(`(async () => {
    for (let i = 0; i < 150 && !(window.site?.hall && document.body.classList.contains('ready')); i++) await new Promise((r) => setTimeout(r, 150));
    await new Promise((r) => setTimeout(r, 2500));
  })()`);
  const views = await run('site.stops');
  const at = views.map((v) => v.y);
  const ways = at.slice(1).map((y, i) => (y - at[i]) / height);
  console.log(`${size}: ${views.length} views, ${(at.at(-1) / height + 1).toFixed(1)} screens, ways of ${Math.min(...ways).toFixed(2)} to ${Math.max(...ways).toFixed(2)} screens`);
  if (process.env.LIST) console.log(views.map((v, i) => `${v.name} ${v.y} (+${i ? ways[i - 1].toFixed(2) : 0})`).join('\n'));
  await run(`addEventListener('scroll', () => { window.low = Math.min(low, scrollY); window.high = Math.max(high, scrollY); })`);
  const near = (y) => at.reduce((best, v, j) => (Math.abs(v - y) < Math.abs(at[best] - y) ? j : best), 0);

  const touch = (type, x, y) => send('Input.dispatchTouchEvent', { type, touchPoints: x == null ? [] : [{ x: Math.round(x), y }] });
  const until = async (t) => { while (performance.now() < t) await new Promise((r) => setImmediate(r)); };
  /** A finger from one point to another, at its real pace. */
  async function finger([x, y], [dx, dy], ms) {
    const n = Math.max(3, Math.round(ms / 8));
    const start = performance.now();
    const sent = [touch('touchStart', x, y)];
    for (let i = 1; i <= n; i++) {
      await until(start + (ms * i) / n);
      sent.push(touch('touchMove', x + (dx * i) / n, y + (dy * i) / n));
    }
    sent.push(touch('touchEnd'));
    await Promise.all(sent);
  }
  const drag = (ms, share) => (up) => finger([width / 2, height * (up ? 0.97 - share : 0.95)], [0, height * share * (up ? 1 : -1)], ms);
  const roll = async (steps) => {
    const start = performance.now();
    const sent = [];
    for (const [t, d] of steps) {
      await until(start + t);
      sent.push(send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: width / 2, y: height * 0.6, deltaX: 0, deltaY: d }));
    }
    await Promise.all(sent);
  };
  const tail = (first, fade) => Array.from({ length: Math.ceil(Math.log(1 / first) / Math.log(fade)) }, (_, i) => [i * 16, first * fade ** i]);
  const press = async (key, code) => { for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key, code: key, windowsVirtualKeyCode: code }); };

  /** Where the page comes to rest, how long that takes, and how far it went on the way. */
  async function rest(act) {
    await run('window.low = window.high = scrollY');
    const start = performance.now();
    await act();
    let y = -1;
    let still = performance.now();
    // It rests when nothing has moved in ten pictures: a page that is busy draws none, and is not there yet.
    for (let same = 0; same < 10 && still - start < 9000; await wait(12)) {
      const now = await run('new Promise((done) => requestAnimationFrame(() => done(scrollY)))');
      if (Math.abs(now - y) > 0.6) [y, still, same] = [now, performance.now(), 0];
      else same++;
    }
    return { y, ms: still - start, ...(await run('({ low, high })')) };
  }
  let i = near(await run('scrollY'));
  /** Go down the page and up again with one kind of swipe, `every` views apart. */
  async function walk(name, move, over = 1) {
    for (const up of [false, true]) {
      const wrong = [];
      const times = [];
      let most = 0;
      for (let k = 1; k < views.length && (up ? i : i < views.length - 1); k++) {
        const { y, ms, low, high } = await rest(() => move(up));
        const want = i + (up ? -1 : 1);
        const got = near(y);
        const off = Math.round(y - at[got]);
        const past = Math.round(up ? at[want] - low : high - at[want]);
        most = Math.max(most, past);
        if (got !== want || Math.abs(off) > 1 || past > over) wrong.push(`${views[i].name} -> ${views[got].name}${Math.abs(off) > 1 ? ` (${off} px off)` : ''}, wanted ${views[want].name}${past > over ? `, went ${past} px past it` : ''}`);
        times.push(ms);
        i = got;
      }
      times.sort((a, b) => a - b);
      console.log(`${name.padEnd(12)} ${up ? 'up  ' : 'down'} ${times.length} swipes, ${wrong.length} wrong, now at ${views[i].name}; ${Math.round(times[times.length >> 1])} ms each, at most ${Math.round(times.at(-1))}; at most ${most} px past the view`);
      for (const w of wrong.slice(0, 8)) console.log('   ', w);
    }
  }
  const does = (k) => what.split(',').includes(k);
  if (does('flick')) await walk('hard flick', drag(40, 0.6), GIVE);
  if (does('short')) await walk('short flick', drag(50, 0.1), GIVE);
  if (does('slow')) await walk('slow drag', drag(600, 0.3), GIVE);
  if (does('long')) await walk('long drag', drag(500, 0.9), GIVE);
  if (does('pad')) await walk('touchpad', (up) => roll(tail(160, 0.955).map(([t, d]) => [t, up ? -d : d])));
  if (does('wheel')) await walk('mouse wheel', (up) => roll([0, 40, 80, 120, 160].map((t) => [t, up ? -100 : 100])));
  if (does('keys')) await walk('keys', (up) => (up ? press('PageUp', 33) : press('ArrowDown', 40)));

  if (does('odd')) {
    const say = (name, good, more = '') => console.log(`${good ? 'ok   ' : 'WRONG'} ${name} ${more}`);
    const go = async (name) => {
      i = views.findIndex((v) => v.name === name);
      await run(`scrollTo({ top: ${at[i]}, behavior: 'instant' })`);
      await wait(500);
    };
    const box = (s) => run(`(() => { const r = document.querySelector('${s}').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width, r.height]; })()`);
    // Several flicks, one right after the other: as many views as flicks
    await go('top 1');
    let r = await rest(async () => { for (let k = 0; k < 4; k++) { await finger([width / 2, height * 0.9], [0, -height * 0.5], 50); await wait(120); } });
    say('four quick flicks move by four views', near(r.y) === 4 && Math.abs(r.y - at[4]) < 2, `${views[near(r.y)].name}`);
    await go('top 1');
    r = await rest(async () => { await roll(tail(160, 0.955).slice(0, 40)); await roll(tail(160, 0.955)); });
    say('two touchpad swipes move by two views', near(r.y) === 2, views[near(r.y)].name);
    // A tap, a tremble, a swipe that is taken back, and one to the side
    await go('scan 1');
    r = await rest(() => finger([width / 2, height * 0.7], [0, 4], 60));
    say('a tap leaves the page alone', r.low === r.high && near(r.y) === i);
    r = await rest(() => finger([width / 2, height * 0.7], [0, -30], 700));
    say('a small slow push goes back', near(r.y) === i && Math.abs(r.y - at[i]) < 2, `went ${Math.round(r.high - at[i])} px`);
    r = await rest(async () => {
      const start = performance.now();
      await touch('touchStart', width / 2, height * 0.8);
      for (let k = 1; k <= 60; k++) { await until(start + k * 8); touch('touchMove', width / 2, height * (0.8 - 0.4 * Math.sin((Math.PI * k) / 66))); }
      await touch('touchEnd');
    });
    say('a swipe that is taken back goes back', near(r.y) === i && Math.abs(r.y - at[i]) < 2, `went ${Math.round(r.high - at[i])} px`);
    r = await rest(() => finger([width * 0.8, height * 0.7], [-width * 0.6, 10], 120));
    say('a swipe to the side leaves the page alone', r.low === r.high);
    // Two fingers zoom, they do not swipe
    r = await rest(async () => {
      const two = (type, d) => send('Input.dispatchTouchEvent', { type, touchPoints: d == null ? [] : [{ x: width / 2, y: height / 2 - d, id: 0 }, { x: width / 2, y: height / 2 + d, id: 1 }] });
      await two('touchStart', 60);
      for (let k = 1; k <= 12; k++) { await two('touchMove', 60 - k); await wait(8); }
      await two('touchEnd');
    });
    say('two fingers leave the page alone', near(r.y) === i && Math.abs(r.y - at[i]) < 2);
    // Things that use the finger themselves
    await go('eye 2');
    if (await run(`!!document.querySelector('#aperture')?.offsetParent`)) {
      const [x, y, w] = await box('#aperture');
      const before = await run(`document.querySelector('#aperture').value`);
      r = await rest(() => finger([x, y], [w * 0.3, 6], 200));
      say('the aperture slider slides', r.low === r.high && (await run(`document.querySelector('#aperture').value`)) !== before);
      r = await rest(() => finger([x, y], [10, -height * 0.4], 60));
      say('a swipe that starts on the slider moves on', near(r.y) === i + 1, views[near(r.y)].name);
    }
    for (const name of views.map((v) => v.name).filter((n) => /^more \d/.test(n)).slice(0, 5)) {
      await go(name);
      await wait(name === 'more 1' ? 2500 : 0); // the small scenes are only made now
      const spot = await run(`(() => { for (const c of document.querySelectorAll('.screen canvas')) { const r = c.getBoundingClientRect(); const y = (Math.max(r.top, 0) + Math.min(r.bottom, innerHeight)) / 2; if (r.bottom > 120 && r.top < innerHeight - 120) return [r.left + r.width / 2, y]; } })()`);
      if (!spot) { say(`${name}: no picture on the screen`, false); continue; }
      r = await rest(() => finger(spot, [6, -height * 0.35], 60));
      say(`${name}: a swipe that starts on the picture moves on`, near(r.y) === i + 1, views[near(r.y)].name);
      await go(name);
      r = await rest(() => finger(spot, [90, 12], 200));
      say(`${name}: a finger that moves sideways plays with it`, r.low === r.high);
    }
    // A clip that has just begun to play: a swipe that starts on it moves on as well, and a tap stops it
    for (const { name, y: top } of views) {
      await run(`scrollTo({ top: ${top}, behavior: 'instant' })`);
      await wait(200);
      const spot = await run(`(() => { for (const c of document.querySelectorAll('video')) { const r = c.getBoundingClientRect(); const [x, y] = [r.left + r.width / 2, r.top + r.height / 2]; if (y > 120 && y < innerHeight - 20 && document.elementFromPoint(x, y) === c) return [x, y]; } })()`);
      if (!spot) continue;
      await go(name);
      const down = spot[1] < height / 2;
      const stopped = () => run(`document.elementFromPoint(${spot[0]}, ${spot[1]}).paused`);
      const before = await stopped();
      await finger(spot, [0, 0], 60);
      await wait(400);
      const after = await stopped();
      await finger(spot, [0, 0], 60);
      await wait(400);
      say(`${name}: a tap stops the clip, another one starts it`, !before && after && !(await stopped()), [before, after].join(' '));
      r = await rest(() => finger(spot, [6, height * (down ? 0.35 : -0.35)], 60));
      say(`${name}: a swipe that starts on the clip moves on`, near(r.y) === i + (down ? -1 : 1), views[near(r.y)].name);
    }
    await go('tools 2');
    const [x, y] = await box('.picks');
    r = await rest(() => finger([x + 80, y], [-150, 8], 120));
    say('the row of projects scrolls sideways', r.low === r.high && (await run(`document.querySelector('.picks').scrollLeft`)) > 20, `${Math.round(await run(`document.querySelector('.picks').scrollLeft`))} px`);
    r = await rest(() => finger([x, y], [8, height * 0.4], 60));
    say('a swipe that starts on the row moves the page', near(r.y) === i - 1, views[near(r.y)].name);
    // Buttons and links
    for (const [link, name] of [['#work', 'work 1'], ['#experience', 'experience 1'], ['#contact', 'contact 1'], ['#top', 'top 1']]) {
      const want = at[views.findIndex((v) => v.name === name)];
      r = await rest(() => run(`document.querySelector('header a[href="${link}"]').click()`));
      await wait(300);
      say(`the link to ${link} lands on its view`, Math.abs((await run('scrollY')) - want) < 2, `${Math.round((await run('scrollY')) - want)} px off, ${Math.round(r.ms)} ms`);
    }
    await go('experience 1');
    r = await rest(() => run(`document.querySelectorAll('.jobs h3 button')[3].click()`));
    say('a step of the experience goes to its view', views[near(r.y)].name === 'experience 4' && Math.abs(r.y - at[near(r.y)]) < 2, views[near(r.y)].name);
    // The page changes its size
    await go('case 3 1');
    const { name } = views[i];
    const wide = { width: height, height: width };
    const metrics = (w, h) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: true });
    const now = async () => { const s = await run(`(() => { const l = site.stops; const n = l.reduce((b, v, j) => (Math.abs(v.y - scrollY) < Math.abs(l[b].y - scrollY) ? j : b), 0); return [l[n].name, Math.round(scrollY - l[n].y), l.length]; })()`); return s; };
    await metrics(wide.width, wide.height);
    await wait(1200);
    const turned = await now();
    say('turning the phone keeps the view', turned[0].startsWith(name.replace(/ \d+$/, '')) && Math.abs(turned[1]) < 2, turned.join(', '));
    await metrics(width, height);
    await wait(1200);
    const back = await now();
    say('... and turning it back', back[0].startsWith(name.replace(/ \d+$/, '')) && Math.abs(back[1]) < 2, back.join(', '));
  }
});
