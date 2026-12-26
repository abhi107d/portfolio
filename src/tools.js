// "What I work with": the tools stand in blocks. A project lights up the ones it uses and joins them with wires.
import { PROJECTS, TOOLS } from './tools.data.js';
import { bend, harness, long } from './wires.js';

const ICONS = {
  hardware: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  vision: 'M3 7.5h4l1.6-2.5h6.8L17 7.5h4v11H3zM12 9.4a3.5 3.5 0 1 0 .01 0',
  models: 'M6.6 6.5a2 2 0 1 1-4 0a2 2 0 1 1 4 0M6.6 17.5a2 2 0 1 1-4 0a2 2 0 1 1 4 0M14 12a2 2 0 1 1-4 0a2 2 0 1 1 4 0M21.4 12a2 2 0 1 1-4 0a2 2 0 1 1 4 0M6.3 7.7l4.2 3M6.3 16.3l4.2-3M14 12h3.4',
  software: 'M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.4 5l-2.8 14',
  machines: 'M4 20h9M8.5 20v-5L6 9.5l7-5 5 5.5M18 10v3M15.5 15.5v-2.5h5v2.5',
  testing: 'M10.5 4a6.5 6.5 0 1 0 .01 0M15.3 15.3L20.5 20.5M7.8 10.6l2 2 3.6-4',
};
const COLORS = { hardware: '#7c9dff', vision: '#45d190', models: '#c39bff', software: '#ff9a5c', machines: '#f2c14e', testing: '#62d3ee' };
const NS = 'http://www.w3.org/2000/svg';
function svg(name, attributes, ...children) {
  const el = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attributes)) el.setAttribute(k, v);
  el.append(...children);
  return el;
}
const turn = (points) => points.map(([x, y]) => [y, x]);

export function startTools() {
  const bench = document.querySelector('.bench');
  const [map, told] = [bench.querySelector('.map'), bench.querySelector('.told')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => (document.body.dataset.still ?? String(calm.matches)) === 'true';
  const wide = matchMedia('(min-width: 1100px)');
  let [now, over, touched, seen, waited] = [-1, null, false, false, 0];

  // The blocks from left to right. Software has two columns, Testing lies below all of them.
  const nodes = [...map.querySelectorAll('.node')].map((el) => ({ el, name: el.dataset.node, color: COLORS[el.dataset.node] }));
  const rows = new Map();
  for (const { el, name, color } of nodes) {
    el.style.setProperty('--c', color);
    el.querySelector('h3').prepend(svg('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, svg('path', { d: ICONS[name] })));
    for (const li of el.querySelectorAll('li')) {
      const b = document.createElement('button');
      const tool = li.textContent.trim();
      b.type = 'button';
      b.append(...li.childNodes);
      li.append(b);
      rows.set(tool, li);
      const enter = () => point(tool);
      b.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && enter());
      b.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && point(null));
      b.addEventListener('focus', () => b.matches(':focus-visible') && enter());
      b.addEventListener('blur', () => point(null));
      b.addEventListener('click', () => {
        mine();
        const user = PROJECTS.findIndex((p) => p.uses.includes(tool));
        if (user >= 0 && !PROJECTS[now].uses.includes(tool)) show(user);
        enter();
      });
    }
  }
  const columns = nodes.flatMap((node) => (node.name === 'testing' ? [] : [...node.el.querySelectorAll('ul')].map((ul) => ({ ul, node }))));
  const testing = nodes.find((n) => n.name === 'testing');

  // The projects
  const picks = document.createElement('div');
  picks.className = 'picks';
  picks.setAttribute('role', 'group');
  picks.setAttribute('aria-label', 'Projects');
  const buttons = PROJECTS.map((p, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = p.name;
    b.addEventListener('click', () => {
      mine();
      point(null);
      show(i);
    });
    picks.append(b);
    return b;
  });
  const choose = document.createElement('div');
  choose.className = 'choose';
  choose.append(picks, told);
  bench.prepend(choose);
  /** The visitor has taken over: no more changes by itself, and screen readers hear the answers. */
  function mine() {
    touched = true;
    told.setAttribute('aria-live', 'polite');
  }

  const wires = svg('svg', { class: 'wires', 'aria-hidden': 'true' });
  map.append(wires);

  function tell() {
    const [name, line] = over ? [over, TOOLS[over]] : [PROJECTS[now].name, PROJECTS[now].line];
    const b = document.createElement('b');
    b.textContent = name;
    told.replaceChildren(b, ` ${line}`);
    told.style.setProperty('--c', over ? COLORS[rows.get(over).closest('.node').dataset.node] : 'var(--ink)');
  }
  /** A tool is pointed at: say what it is for, and mark the projects that use it. */
  function point(tool) {
    if (tool === over) return;
    if (over) rows.get(over).removeAttribute('data-over');
    over = tool;
    if (tool) rows.get(tool).dataset.over = '';
    if (tool) picks.style.setProperty('--c', COLORS[rows.get(tool).closest('.node').dataset.node]);
    buttons.forEach((b, i) => b.toggleAttribute('data-uses', !!tool && PROJECTS[i].uses.includes(tool)));
    waited = 0;
    tell();
  }
  function show(i) {
    if (i === now) return tell();
    now = i;
    waited = 0;
    buttons.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    if (picks.scrollWidth > picks.clientWidth) picks.scrollTo({ left: buttons[i].offsetLeft - (picks.clientWidth - buttons[i].offsetWidth) / 2, behavior: still() ? 'auto' : 'smooth' });
    for (const [tool, li] of rows) li.toggleAttribute('data-on', PROJECTS[i].uses.includes(tool));
    for (const { el } of nodes) el.toggleAttribute('data-on', !!el.querySelector('li[data-on]'));
    tell();
    draw(true);
  }

  /** Draws the wires of this project. `grow` lets them run from block to block. */
  function draw(grow) {
    const frame = map.getBoundingClientRect();
    if (!frame.width || now < 0) return;
    wires.setAttribute('viewBox', `0 0 ${frame.width} ${frame.height}`);
    wires.replaceChildren();
    const at = (el) => {
      const r = el.getBoundingClientRect();
      return { l: r.left - frame.left, r: r.right - frame.left, t: r.top - frame.top, b: r.bottom - frame.top, x: (r.left + r.right) / 2 - frame.left, y: (r.top + r.bottom) / 2 - frame.top };
    };
    const lit = (el) => [...el.querySelectorAll('li[data-on]')];
    let k = 0;
    /** One bundle of wires, coloured from the first block to the second. */
    function bundle(paths, a, b, [x1, y1, x2, y2], kind = '') {
      const id = `wire${k}`;
      const d = paths.map((p) => bend(p)).join('');
      const g = svg('g', { class: `bundle ${kind}`, style: `--k:${k};--len:${Math.ceil(Math.max(...paths.map(long)))}` },
        svg('linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1, y1, x2, y2 }, svg('stop', { offset: 0, 'stop-color': a.color }), svg('stop', { offset: 1, 'stop-color': b.color })),
        svg('path', { class: 'glow', d, stroke: `url(#${id})` }),
        svg('path', { class: 'line', d, stroke: `url(#${id})` }),
        svg('path', { class: 'pulse', d }));
      wires.append(g);
      k++;
    }
    wires.classList.toggle('grow', !!grow && !still());
    if (!wide.matches) {
      // One block under the other: a wire down the side
      const used = nodes.filter((n) => n.el.hasAttribute('data-on')).map((n) => ({ ...n, p: at(n.el.querySelector('h3 svg')) }));
      for (let i = 1; i < used.length; i++) {
        const [a, b] = [used[i - 1], used[i]];
        const side = at(a.el).l - 16;
        bundle([[[a.p.l, a.p.y], [side, a.p.y], [side, b.p.y], [b.p.l, b.p.y]]], a, b, [0, a.p.y, 0, b.p.y]);
      }
      return;
    }
    const boxes = columns.map(({ ul }) => at(ul));
    const used = columns.map(({ ul, node }, i) => ({ node, i, lit: lit(ul).map(at) })).filter((c) => c.lit.length);
    const middle = (i) => (boxes[i].r + boxes[i + 1].l) / 2; // of the space after a column
    for (let n = 1; n < used.length; n++) {
      const [a, b] = [used[n - 1], used[n]];
      const [from, to] = [a.lit.map((r) => [r.r, r.y]), b.lit.map((r) => [r.l, r.y])];
      const next = b.i === a.i + 1;
      bundle(harness(from, to, middle(a.i), next ? null : 20, middle(b.i - 1)), a.node, b.node, [boxes[a.i].r, 0, boxes[b.i].l, 0]);
    }
    // Testing watches every block that takes part
    const tests = lit(testing.el).map(at);
    if (!tests.length) return;
    const blocks = [...new Set(used.map((c) => c.node))].map((node) => ({ node, r: at(node.el) }));
    const top = at(testing.el).t;
    const lane = (Math.max(...nodes.filter((q) => q !== testing).map((q) => at(q.el).b)) + top) / 2;
    const up = harness(turn(tests.map((r) => [r.x, r.t])), turn(blocks.map(({ r }) => [r.x, r.b])), lane).map(turn);
    bundle(up, testing, testing, [0, top, 0, 0], 'watch');
  }

  // The text keeps the height of its longest version, so nothing below it moves.
  let width = 0;
  function measure() {
    if (map.clientWidth === width) return;
    width = map.clientWidth;
    told.style.minHeight = '';
    let most = 0;
    for (const [name, line] of [...Object.entries(TOOLS), ...PROJECTS.map((p) => [p.name, p.line])]) {
      told.textContent = `${name} ${line}`;
      most = Math.max(most, told.offsetHeight);
    }
    told.style.minHeight = `${most}px`;
    tell();
    draw(false);
  }
  show(0);
  new ResizeObserver(measure).observe(map);
  document.fonts?.ready.then(() => {
    width = 0;
    measure();
  });

  // Until somebody presses something, it shows one project after the other.
  bench.dataset.wait = '';
  new IntersectionObserver(([{ isIntersecting }]) => {
    seen = isIntersecting;
    map.toggleAttribute('data-seen', seen);
    if (!seen || bench.dataset.wait == null) return;
    delete bench.dataset.wait;
    waited = 0;
    draw(true);
  }, { rootMargin: '0px 0px -22% 0px' }).observe(map);
  setInterval(() => {
    if (!seen || touched || over || still() || document.hidden) return;
    if (++waited >= 6) show((now + 1) % PROJECTS.length);
  }, 1000);
}
