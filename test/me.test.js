import test from 'node:test';
import assert from 'node:assert/strict';
import * as DATA from '../src/me.data.js';
import { towards } from '../src/me.js';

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

test('the portrait looks towards the pointer', () => {
  const box = { left: 1490, top: 370, width: 330, height: 330 }; // on the right of the start page
  const [x, y] = [box.left + 165, box.top + 148]; // between the eyes
  assert.ok(Object.values(towards(box, x, y)).every((v) => Math.abs(v) < 0.01), 'straight ahead');
  assert.ok(towards(box, 300, y).x < -0.8, 'pointer far on the left');
  assert.ok(towards(box, x - 120, y).x < -0.2, 'pointer just left of him');
  assert.ok(towards(box, 1900, y).x > 0.4, 'pointer on the right');
  assert.ok(towards(box, x, 20).y > 0.5, 'pointer above');
  assert.ok(towards(box, x, 900).y < -0.5, 'pointer below');
});
