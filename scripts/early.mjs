// A phone on a slow line: the page is on the screen, but app.js, which counts the swipes, comes late. A swipe made in
// the meantime must not run through the page. It moves it by one view as soon as app.js is there.
// node scripts/early.mjs [width]x[height] [ms app.js is late]
import { visit, wait } from './browser.mjs';

const [size = '390x664', late = 2500] = process.argv.slice(2);
await visit(size, '?first', async ({ send, run, on, width, height }) => {
  await send('Network.enable');
  await send('Network.setCacheDisabled', { cacheDisabled: true });
  let [lag, fails] = [+late, false];
  on('Fetch.requestPaused', async ({ requestId }) => {
    await wait(lag);
    await (fails ? send('Fetch.failRequest', { requestId, errorReason: 'Failed' }) : send('Fetch.continueRequest', { requestId }));
  });
  await send('Fetch.enable', { patterns: [{ urlPattern: '*/app.js*' }] });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `window.high = 0; addEventListener('scroll', () => (window.high = Math.max(high, scrollY)));` });

  const touch = (type, y) => send('Input.dispatchTouchEvent', { type, touchPoints: y == null ? [] : [{ x: width / 2, y }] });
  const finger = async (from, way, ms) => {
    const start = performance.now();
    const sent = [touch('touchStart', from)];
    for (let share = 0; share < 1;) {
      await wait(8);
      share = Math.min(1, (performance.now() - start) / ms);
      sent.push(touch('touchMove', from + way * share));
    }
    sent.push(touch('touchEnd'));
    await Promise.all(sent);
  };
  const flick = () => finger(height * 0.9, -height * 0.6, 40);
  const pad = async (ms) => { // a touchpad: the steps go on long after the fingers have left
    for (let t = 0, d = 160; t < ms; t += 16, d = Math.max(1, d * 0.955)) { send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: width / 2, y: height / 2, deltaX: 0, deltaY: d }); await wait(16); }
  };
  const state = () => run(`({ y: Math.round(scrollY), high: Math.round(window.high), on: document.documentElement.classList.contains('stops'), kept: !!window.early, views: window.site?.stops?.map((s) => s.y) })`);
  /** Open the page, do something with it as soon as it is on the screen, and see where it stands in the end. */
  async function check(name, act, views, free = false) {
    await send('Page.navigate', { url: `${process.env.SITE ?? 'http://localhost:4173/'}?test=${encodeURIComponent(name)}` });
    const start = performance.now();
    for (let i = 0; i < 400 && !(await run(`performance.getEntriesByType('paint').length > 0 && !!document.querySelector('#contact')`)); i++) await wait(20);
    const shown = Math.round(performance.now() - start);
    await act();
    const before = await state();
    for (let i = 0; i < 100 && !free && !(await state()).views; i++) await wait(150);
    await wait(2500);
    const after = await state();
    const want = free ? null : after.views?.[views];
    const good = free ? after.y > 0 && !after.kept : Math.abs(after.y - want) < 2 && after.high < want + 48 && !after.kept;
    console.log(`${good ? 'ok   ' : 'WRONG'} ${name}: on the screen after ${shown} ms, ${before.on ? 'swipes already count' : `held at ${before.y}`}, ends at ${after.y}${free ? '' : ` of ${want}`}, never beyond ${after.high}`);
  }
  await check('no swipe', async () => {}, 0);
  await check('one hard flick', flick, 1);
  await check('two flicks before anything happens', async () => { await flick(); await wait(500); await flick(); }, 1);
  await check('a flick up', () => finger(height * 0.3, height * 0.5, 40), 0);
  await check('a touchpad swipe', () => pad(900), 1);
  await check('a touchpad that is still sending when app.js arrives', () => pad(lag + 900), 1);
  await check('a finger that is on the screen when app.js arrives', () => finger(height * 0.9, -height * 0.5, lag + 600), 1);
  lag = 0;
  await check('app.js comes at once', flick, 1);
  [lag, fails] = [400, true];
  await check('app.js never comes: the page scrolls freely', async () => { await wait(1200); await pad(500); }, 0, true);
});
