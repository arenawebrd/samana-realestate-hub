import 'dotenv/config';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const site = (process.env.SITE_URL || 'https://samanarealestatehub.com').replace(/\/$/, '');

// Update this date whenever meaningful content changes so sitemap <lastmod>
// stays trustworthy for search engines.
const CONTENT_UPDATED = '2026-12-24';

function priorityFor(pathname) {
  const base = pathname.replace(/^\/es(?=\/|$)/, '') || '/';
  if (base === '/') return 1.0;
  if (['/locations/', '/ubicaciones/', '/categories/', '/categorias/'].includes(base)) return 0.9;
  if (/^\/(locations|ubicaciones)\/[^/]+\/$/.test(base)) return 0.9;
  if (/^\/(locations|ubicaciones)\/[^/]+\/[^/]+\/$/.test(base)) return 0.8;
  if (['/guides/', '/guias/'].includes(base) || /^\/(guides|guias)\/[^/]+\/$/.test(base)) return 0.85;
  if (/^\/categorias\/[^/]+\/$/.test(base)) return 0.85;
  if (['/listings/', '/agencias/'].includes(base)) return 0.8;
  if (/^\/(listings|agencias)\/[^/]+\/$/.test(base)) return 0.7;
  if (['/get-matched/', '/contacto/'].includes(base)) return 0.7;
  if (['/about/', '/sobre-nosotros/'].includes(base)) return 0.5;
  return 0.4;
}

export default defineConfig({
  site,
  trailingSlash: 'always',
  output: 'static',
  // Astro 7 changed the default to JSX whitespace rules. Keep the previous
  // HTML-aware behavior so existing copy keeps its spaces between inline tags.
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        item.lastmod = CONTENT_UPDATED;
        const base = pathname.replace(/^\/es(?=\/|$)/, '') || '/';
        item.changefreq = base.startsWith('/listings/') || base.startsWith('/agencias/') ? 'weekly' : 'monthly';
        item.priority = priorityFor(pathname);
        return item;
      },
    }),
  ],
});
