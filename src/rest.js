// Some work stops the page for a moment, such as building a scene. It waits until nothing moves, so that no swipe is held up.
let moved = -1e9;
for (const name of ['scroll', 'touchstart', 'touchmove']) addEventListener(name, () => (moved = performance.now()), { passive: true, capture: true });
const later = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 200));

/**
 * Resolves when the page has stood still for `ms` milliseconds and the browser has nothing better to do.
 * `hurry` is asked again and again: when it says yes, the work only waits for the next frame.
 */
export async function rest(ms = 400, hurry = () => false) {
  const left = () => moved + ms - performance.now();
  for (;;) {
    while (left() > 0 && !hurry()) await new Promise((done) => setTimeout(done, Math.min(left(), 50)));
    if (hurry()) return new Promise((done) => requestAnimationFrame(() => setTimeout(done)));
    await new Promise((done) => later(done, { timeout: 300 }));
    if (left() <= 0) return;
  }
}
