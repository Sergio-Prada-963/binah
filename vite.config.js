import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { htmlPartials } from './build/vite-plugin-html-partials.js';

const projectRoot = resolve(import.meta.dirname);
const srcRoot = resolve(projectRoot, 'src');

// GitHub Pages project site (github.com/Sergio-Prada-963/binah) serves from
// https://sergio-prada-963.github.io/binah/ — everything lives under that
// "/binah/" subpath in production. Dev keeps serving from "/" for convenience.
const BASE_PATH = '/binah/';

export default defineConfig(({ mode }) => {
  // `command` is 'serve' for both `vite dev` and `vite preview`, so it can't
  // tell them apart — `mode` can: it's 'development' for `vite dev` and
  // 'production' for both `vite build` and `vite preview` (which previews a
  // production build), which is exactly the split we want.
  const base = mode === 'production' ? BASE_PATH : '/';

  return {
    base,
    root: srcRoot,
    publicDir: resolve(projectRoot, 'public'),
    appType: 'mpa',
    plugins: [htmlPartials({ base })],
    build: {
      outDir: resolve(projectRoot, 'dist'),
      emptyOutDir: true,
      rollupOptions: {
        input: {
          main: resolve(srcRoot, 'index.html'),
          servicios: resolve(srcRoot, 'servicios/index.html'),
          proceso: resolve(srcRoot, 'proceso/index.html'),
          proyectos: resolve(srcRoot, 'proyectos/index.html'),
          precios: resolve(srcRoot, 'precios/index.html'),
          quienesSomos: resolve(srcRoot, 'quienes-somos/index.html'),
          faq: resolve(srcRoot, 'faq/index.html'),
        },
      },
    },
  };
});
