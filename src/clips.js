/**
 * Plays each recording while it is on screen. Someone who stops one by hand keeps it stopped. Where swipes move the
 * page view by view, a clip has no buttons of its own (see stops.js): a tap stops it and starts it again.
 */
export function playClips() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set();
  const watch = new IntersectionObserver((entries) => {
    for (const { target: clip, isIntersecting } of entries) {
      if (isIntersecting) {
        visible.add(clip);
        const still = document.body.dataset.still ?? String(calm.matches);
        const runs = still !== 'true' && !clip.dataset.stopped;
        clip.toggleAttribute('data-off', !runs);
        if (runs) clip.play().catch(() => clip.toggleAttribute('data-off', clip.paused && visible.has(clip)));
      } else {
        visible.delete(clip);
        clip.pause();
      }
    }
  }, { threshold: 0.3 });
  for (const clip of document.querySelectorAll('video')) {
    clip.addEventListener('pause', () => {
      if (!visible.has(clip)) return;
      clip.dataset.stopped = 'yes';
      clip.toggleAttribute('data-off', true);
    });
    clip.addEventListener('play', () => {
      delete clip.dataset.stopped;
      clip.removeAttribute('data-off');
    });
    clip.addEventListener('click', () => {
      if (clip.controls) return;
      if (clip.paused) clip.play().catch(() => {});
      else clip.pause();
    });
    watch.observe(clip);
  }
}
