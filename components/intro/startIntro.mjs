// Serialized into a parser-time script so the overlay can start before hydration.
export function startIntro(timing, preview) {
  const root = document.documentElement;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'smh-home-intro-v1';
  if (root.dataset.homeIntro || motion.matches || location.hash || document.hidden) return;
  try {
    if (!preview && localStorage.getItem(key)) return;
  } catch {
    if (!preview) return;
  }

  const frameStart = timing.ink + timing.beam;
  const dockStart = frameStart + timing.frame;
  const dockEnd = dockStart + timing.dock;
  const delays = {
    'ink-time': timing.ink,
    'beam-time': timing.beam,
    'frame-start': frameStart,
    'frame-time': timing.frame,
    'dock-start': dockStart,
    'dock-time': timing.dock,
    'poster-start': dockStart,
    'poster-time': timing.poster,
    'brand-start': dockEnd - 150,
    'hero-start': timing.heroStart,
    'stagger': timing.stagger,
    'reveal-time': timing.reveal,
  };
  for (const [name, value] of Object.entries(delays)) root.style.setProperty(`--intro-${name}`, `${value}ms`);
  root.dataset.homeIntro = 'opening';

  const listeners = new AbortController();
  const options = {capture: true, signal: listeners.signal};
  const timers = [];
  const startFrame = requestAnimationFrame(() => {
    timers.push(
      setTimeout(positionMark, Math.max(0, dockStart - 100)),
      setTimeout(releaseLoop, timing.heroStart),
      setTimeout(finish, timing.total),
    );
  });

  function positionMark() {
    const mark = document.querySelector('.home-intro-center')?.getBoundingClientRect();
    const brand = document.querySelector('.header .brand');
    const symbol = brand?.querySelector('.brand-icon') || brand?.querySelector('.brand-beam, img');
    const target = (symbol || brand)?.getBoundingClientRect();
    if (!mark?.height || !target?.height) return;

    root.style.setProperty('--intro-x', `${target.left + target.width / 2 - mark.left - mark.width / 2}px`);
    root.style.setProperty('--intro-y', `${target.top + target.height / 2 - mark.top - mark.height / 2}px`);
    root.style.setProperty('--intro-scale', target.height / (mark.height * 70 / 96));
  }

  function releaseLoop() {
    if (root.dataset.homeIntro !== 'opening') return;
    root.dataset.homeIntro = 'revealing';
    window.dispatchEvent(new Event('smh-hero-ready'));
  }

  function finish(event) {
    if (event?.type === 'touchstart' && root.dataset.homeIntro === 'opening') event.preventDefault();
    if (event?.type === 'click' || event?.type === 'keydown' && ['Enter', ' '].includes(event.key)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
    cancelAnimationFrame(startFrame);
    timers.forEach(clearTimeout);
    listeners.abort();
    releaseLoop();
    delete root.dataset.homeIntro;
    for (const name of [...Object.keys(delays), 'x', 'y', 'scale']) root.style.removeProperty(`--intro-${name}`);
    if (!preview) {
      try { localStorage.setItem(key, '1'); } catch { /* Storage can become unavailable during the visit. */ }
    }
  }

  // The overlay receives clicks and taps, keeping them away from the controls underneath.
  for (const event of ['click', 'touchstart', 'keydown', 'wheel', 'scroll', 'focusin', 'pagehide']) {
    window.addEventListener(event, finish, options);
  }
  window.addEventListener('resize', positionMark, options);
  window.visualViewport?.addEventListener('resize', positionMark, options);
  motion.addEventListener('change', finish, options);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) finish();
  }, options);
}
