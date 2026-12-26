import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { PROJECTS, TOOLS } from '../src/tools.data.js';
import { bend, harness, long } from '../src/wires.js';

const page = readFileSync(new URL('../docs/index.html', import.meta.url), 'utf8');
const map = page.slice(page.indexOf('<div class="map">'), page.indexOf('</section>', page.indexOf('<div class="map">')));
const shown = [...map.matchAll(/<li>(.*?)<\/li>/g)].map((m) => m[1]);

test('every tool on the page has a sentence, and every sentence a tool', () => {
  assert.equal(new Set(shown).size, shown.length);
  assert.deepEqual([...shown].sort(), Object.keys(TOOLS).sort());
});

test('projects only name tools that are on the page, each once', () => {
  for (const p of PROJECTS) {
    assert.equal(new Set(p.uses).size, p.uses.length, p.name);
    for (const tool of p.uses) assert.ok(shown.includes(tool), `${p.name}: ${tool}`);
  }
});

test('a wire begins and ends at its ports and only turns by right angles', () => {
  const wires = harness([[0, 10], [0, 50]], [[100, 30], [100, 70], [100, 10]], 50);
  assert.equal(wires.length, 3);
  for (const w of wires) {
    assert.equal(w[0][0], 0);
    assert.equal(w.at(-1)[0], 100);
    w.slice(1).forEach((p, i) => assert.ok(p[0] === w[i][0] || p[1] === w[i][1]));
  }
  assert.equal(long(wires[0]), 120);
  assert.equal(bend(wires[2]), 'M0 10L100 10'); // straight across: no corner left
  assert.equal(bend(wires[0], 10), 'M0 10L40 10Q50 10 50 20L50 20Q50 30 60 30L100 30');
});

test('over the top, a wire keeps clear of the blocks between', () => {
  const [w] = harness([[0, 80]], [[300, 90]], 40, 20, 260);
  assert.deepEqual(w, [[0, 80], [40, 80], [40, 20], [260, 20], [260, 90], [300, 90]]);
});
