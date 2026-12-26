const content = document.querySelector('.page-content');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const snapDuration = 700;

if (content) {
  let frame = 0;
  let timer;
  let touching = false;
  let previousY = scrollY;
  let movingDown = true;

  function cancelSnap() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function snap() {
    const start = scrollY;
    const end = content.getBoundingClientRect().top + start;
    if (reducedMotion.matches || touching || start <= 1 || start >= end - 1) return;

    // A short gesture returns to the current section in either direction.
    const threshold = movingDown ? 0.15 : 0.85;
    const target = start >= end * threshold ? end : 0;
    const started = performance.now();

    function animate(now) {
      const progress = Math.min(1, (now - started) / snapDuration);
      const eased = (1 - Math.cos(Math.PI * progress)) / 2;
      window.scrollTo({ top: start + (target - start) * eased, behavior: 'instant' });
      previousY = scrollY;
      frame = progress < 1 ? requestAnimationFrame(animate) : 0;
    }
    frame = requestAnimationFrame(animate);
  }

  function scheduleSnap() {
    clearTimeout(timer);
    timer = setTimeout(snap, 120);
  }

  window.addEventListener('scroll', () => {
    if (frame || scrollY === previousY) return;
    movingDown = scrollY > previousY;
    previousY = scrollY;
    if (!touching) scheduleSnap();
  });
  window.addEventListener('touchstart', () => {
    touching = true;
    cancelSnap();
  }, { passive: true });
  for (const event of ['touchend', 'touchcancel']) {
    window.addEventListener(event, () => {
      touching = false;
      scheduleSnap();
    });
  }
  for (const event of ['wheel', 'pointerdown', 'keydown']) {
    window.addEventListener(event, cancelSnap, { passive: true });
  }
  reducedMotion.addEventListener('change', cancelSnap);
}
