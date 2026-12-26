// A headless Chrome for the checks in this folder, driven through Chrome's own protocol.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

export const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Open a page of the site at an exact size, pass it to `work`, and close the browser again.
 * Below 860 px wide it is a phone with a touch screen. SITE: another address, CALM: reduced motion, DPR: pixel ratio.
 */
export async function visit(size, query, work) {
  const [width, height] = size.split('x').map(Number);
  const phone = width < 860 || height < 560;
  const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const profile = mkdtempSync(path.join(tmpdir(), 'shots-'));
  const port = 9300 + Math.floor(Math.random() * 500);
  const child = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  try {
    let page;
    for (let i = 0; i < 60 && !page; i++) {
      await wait(200);
      page = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((l) => l.find((t) => t.type === 'page')).catch(() => null);
    }
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((r) => (ws.onopen = r));
    let id = 0;
    const open = new Map();
    const heard = new Map();
    ws.onmessage = ({ data }) => {
      const m = JSON.parse(data);
      if (m.id) open.get(m.id)(m.result ?? m.error);
      else if (m.method === 'Runtime.exceptionThrown') console.log('EXCEPTION', m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
      else if (m.method === 'Log.entryAdded') console.log('LOG', m.params.entry.level, m.params.entry.text, m.params.entry.url ?? '');
      else if (m.method === 'Runtime.consoleAPICalled') console.log('CONSOLE', m.params.type, m.params.args.map((a) => a.value ?? a.description).join(' '));
      else heard.get(m.method)?.(m.params);
    };
    const send = (method, params = {}) => new Promise((r) => (open.set(++id, r), ws.send(JSON.stringify({ id, method, params }))));
    const run = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      return r.result?.value ?? r.exceptionDetails?.exception?.description ?? null;
    };
    await send('Runtime.enable');
    await send('Log.enable');
    await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: +(process.env.DPR ?? (phone ? 2 : 1)), mobile: phone });
    if (phone) await send('Emulation.setTouchEmulationEnabled', { enabled: true });
    if (process.env.CALM) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await send('Page.navigate', { url: `${process.env.SITE ?? 'http://localhost:4173/'}${query}` });
    await wait(500);
    await work({ send, run, width, height, phone, on: (method, fn) => heard.set(method, fn) });
    await send('Browser.close');
  } finally {
    await wait(500);
    child.kill();
    try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
  }
}
