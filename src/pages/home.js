import { initPreloader } from '../js/preloader.js';
import { initI18n, currentLang } from '../js/i18n-boot.js';
import { initHeaderNav } from '../js/nav-active.js';
import { waLink } from '../js/wa.js';
import { COPY } from '../i18n/home.js';

initPreloader();
initHeaderNav();

const form = document.querySelector('#contact-form');

function wireForm(lang) {
  if (!form) return;
  const c = COPY[lang].contact;
  form.onsubmit = (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || '—';
    const contact = data.get('contact') || '—';
    const msg = data.get('msg') || '—';
    const message = `${c.formPrefix}: ${msg}\n${c.labelSoy}: ${name}\n${c.labelContacto}: ${contact}`;
    window.open(waLink(message), '_blank');
  };
}

initI18n(COPY, { onChange: wireForm });
wireForm(currentLang());
