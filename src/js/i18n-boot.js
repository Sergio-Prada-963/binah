import { waLink, mailLink } from './wa.js';

const STORAGE_KEY = 'binah-lang';

function get(obj, path) {
  return path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
}

function apply(copy, lang) {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = get(copy[lang], el.dataset.i18n);
    if (value == null) return;
    if (el.dataset.i18nAttr) el.setAttribute(el.dataset.i18nAttr, value);
    else el.textContent = value;
  });
  document.querySelectorAll('[data-wa-msg]').forEach((el) => {
    const message = get(copy[lang], el.dataset.waMsg);
    if (message != null) el.setAttribute('href', waLink(message));
  });
  document.querySelectorAll('[data-mail-link]').forEach((el) => {
    el.setAttribute('href', mailLink());
  });
  document.querySelectorAll('input[name="lang"]').forEach((input) => {
    input.checked = input.value === lang;
  });
  document.documentElement.lang = lang;
}

function readStoredLang() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function currentLang() {
  return readStoredLang() || document.documentElement.dataset.lang || 'es';
}

export function initI18n(copy, { onChange } = {}) {
  const lang = currentLang();
  apply(copy, lang);
  document.documentElement.dataset.lang = lang;
  document.documentElement.setAttribute('data-i18n-ready', '');
  onChange?.(lang);

  document.querySelectorAll('input[name="lang"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      const next = input.value;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* privacy-mode browsers may throw on storage access */
      }
      document.documentElement.dataset.lang = next;
      apply(copy, next);
      onChange?.(next);
    });
  });
}
