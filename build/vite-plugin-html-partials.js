import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../src');
const PARTIALS_DIR = resolve(SRC_DIR, 'partials');
const INCLUDE_RE = /<!--#include\s+([^\s]+?)\s*-->/g;
const MAX_DEPTH = 5;

function expand(html, depth = 0) {
  if (depth > MAX_DEPTH) {
    throw new Error('vite-plugin-html-partials: include depth exceeded — check for a circular include');
  }
  return html.replace(INCLUDE_RE, (_match, relPath) => {
    const file = resolve(SRC_DIR, relPath);
    if (!existsSync(file)) {
      throw new Error(`vite-plugin-html-partials: partial not found: ${relPath}`);
    }
    return expand(readFileSync(file, 'utf-8'), depth + 1);
  });
}

// Every hand-written root-absolute href/src that Vite itself does NOT already
// resolve into the module graph — public-dir assets ("/images/...",
// "/favicon.svg") and plain in-page navigation links ("/", "/servicios/") —
// is rewritten to carry the deploy base path. "/css/..." and "/pages/..."
// are excluded: those point at real source files under `root`, and Vite's
// own build already resolves + base-prefixes those on its own; prefixing
// them here too would make Vite look for a file at the now-wrong path and
// fail to resolve it. This is what lets a GitHub Pages *project* site served
// under "/<repo>/" work correctly, without hand-editing every page/partial.
function withBase(html, base) {
  if (base === '/') return html;
  const prefix = base.endsWith('/') ? base.slice(0, -1) : base;
  return html.replace(/(href|src)="\/(?!\/|css\/|pages\/)/g, `$1="${prefix}/`);
}

export function htmlPartials({ base = '/' } = {}) {
  return {
    name: 'html-partials',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return withBase(expand(html), base);
      },
    },
    configureServer(server) {
      server.watcher.add(PARTIALS_DIR);
      server.watcher.on('change', (file) => {
        if (file.startsWith(PARTIALS_DIR)) {
          server.ws.send({ type: 'full-reload' });
        }
      });
    },
  };
}
