import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fStop, PARTS } from '../src/eye.js';

test('the aperture slider runs from f/16 to f/1.4', () => {
  assert.ok(Math.abs(fStop(0) - 16) < 1e-9);
  assert.ok(Math.abs(fStop(1) - 1.4) < 1e-9);
  assert.ok(fStop(0.3) > fStop(0.6));
});

test('every labelled part has its text on the page', () => {
  const page = readFileSync(new URL('../docs/index.html', import.meta.url), 'utf8');
  for (const p of PARTS.filter((o) => o.tag)) assert.ok(page.includes(`data-part="${p.name}"`), p.name);
});

test('parts keep their order when the camera comes apart', () => {
  for (let i = 1; i < PARTS.length; i++) assert.ok(PARTS[i].out < PARTS[i - 1].out, PARTS[i].name);
});

test('the printed f-number at the start matches the slider', () => {
  const page = readFileSync(new URL('../docs/index.html', import.meta.url), 'utf8');
  const start = Number(/id="aperture"[^>]*value="(\d+)"/.exec(page)[1]);
  assert.ok(page.includes(`f/${fStop(start / 100).toFixed(1)}`));
});
