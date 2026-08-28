import { initPreloader } from '../js/preloader.js';
import { initI18n } from '../js/i18n-boot.js';
import { initHeaderNav } from '../js/nav-active.js';
import { COPY } from '../i18n/quienes-somos.js';

initPreloader();
initHeaderNav();
initI18n(COPY);
