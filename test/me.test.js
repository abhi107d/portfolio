import test from 'node:test';
import assert from 'node:assert/strict';
import * as DATA from '../src/me.data.js';

test('the data of the portrait is complete', () => {
  for (const [name, [points, facets, text]] of Object.entries(DATA)) {
    const raw = Uint8Array.from(Buffer.from(text, 'base64'));
    // Hair: one colour per facet. Skin and face: a colour and a normal per point; the skin also bends at the neck.
    const rest = { hair: facets * 3, face: points * 6, skin: points * 7 }[name];
    assert.equal(raw.length, points * 6 + facets * 6 + rest, name);
    const f = new Uint16Array(raw.buffer.slice(points * 6, points * 6 + facets * 6));
    assert.ok(Math.max(...f) < points, name);
    const p = new Int16Array(raw.buffer.slice(0, points * 6));
    assert.ok(p.every((v) => Math.abs(v) < 26000), `${name} keeps to the size of the bust`);
  }
});
