/** Plays each recording while it is on screen. Someone who stops one by hand keeps it stopped. */
export function playClips() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set();
  const watch = new IntersectionObserver((entries) => {
    for (const { target: clip, isIntersecting } of entries) {
      if (isIntersecting) {
        visible.add(clip);
        const still = document.body.dataset.still ?? String(calm.matches);
        if (still !== 'true' && !clip.dataset.stopped) clip.play().catch(() => {});
      } else {
        visible.delete(clip);
        clip.pause();
      }
    }
  }, { threshold: 0.3 });
  for (const clip of document.querySelectorAll('video')) {
    clip.addEventListener('pause', () => { if (visible.has(clip)) clip.dataset.stopped = 'yes'; });
    clip.addEventListener('play', () => { delete clip.dataset.stopped; });
    watch.observe(clip);
  }
}
