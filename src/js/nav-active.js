function normalize(pathname) {
  return pathname.replace(/index\.html$/, '').replace(/\/$/, '') || '/';
}

export function initHeaderNav() {
  const here = normalize(location.pathname);
  document.querySelectorAll('.nav-link').forEach((a) => {
    const href = normalize(new URL(a.getAttribute('href'), location.origin).pathname);
    if (href === here) a.setAttribute('aria-current', 'page');
  });

  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  menu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}
