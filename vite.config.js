import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const file = (p) => fileURLToPath(new URL(p, import.meta.url));

// The address the site is published at, e.g. 'https://example.com/'. WhatsApp, LinkedIn and others only
// show the preview picture (public/og.jpg) when its address is complete, so fill this in before deploying.
const SITE_URL = 'https://hirengorasia890.github.io/my_portfolio/';

// what a shared link shows
const preview = (page) => {
  const base = SITE_URL && SITE_URL.replace(/\/?$/, '/');
  const tags = [
    ['property', 'og:type', 'website'],
    ['property', 'og:title', page.title],
    ['property', 'og:description', page.description],
    ['property', 'og:image', `${base}og.jpg`],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['name', 'twitter:card', 'summary_large_image'],
  ];
  if (base) tags.push(['property', 'og:url', page.file === 'index' ? base : `${base}${page.file}.html`]);
  return tags.map(([kind, key, value]) => `  <meta ${kind}="${key}" content="${value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" />
`).join('');
};

// One React app, but each address also gets a real file with its own title, description and link preview,
// so direct visits and shared links work on any static host without server rules.
const routeFiles = () => ({
  name: 'route-files',
  apply: 'build',
  closeBundle() {
    const html = readFileSync(file('./dist/index.html'), 'utf8');
    const site = JSON.parse(readFileSync(file('./src/site.json'), 'utf8'));
    for (const page of site) {
      writeFileSync(file(`./dist/${page.file}.html`), html
        .replace(/<title>.*?<\/title>/, () => `<title>${page.title}</title>`)
        .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + page.description)
        .replace('</head>', () => `${preview(page)}</head>`));
    }
  },
});

export default defineConfig({
  base: './',
  plugins: [react(), routeFiles()],
});
