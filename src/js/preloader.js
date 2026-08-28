const MIN_VISIBLE_MS = 850;
const SAFETY_MAX_MS = 2500;
const EXIT_TRANSITION_MS = 420;

export function initPreloader() {
  if (document.documentElement.dataset.preload !== 'show') return;

  try {
    sessionStorage.setItem('binah-preloaded', '1');
  } catch (e) {
    /* privacy-mode browsers may throw on storage access */
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const minVisible = reduceMotion ? 0 : MIN_VISIBLE_MS;

  const ready = new Promise((resolve) => {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', () => resolve(), { once: true });
  });
  const minHold = new Promise((resolve) => setTimeout(resolve, minVisible));
  const safety = new Promise((resolve) => setTimeout(resolve, SAFETY_MAX_MS));

  Promise.race([Promise.all([ready, minHold]), safety]).then(hide);
}

function hide() {
  const el = document.querySelector('.preloader');
  if (!el) return;
  el.classList.add('is-hiding');
  setTimeout(() => {
    document.documentElement.dataset.preload = 'done';
    el.remove();
  }, EXIT_TRANSITION_MS);
}
