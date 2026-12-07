// Runs after `vite build` and `vite build --ssr` (see "build" in package.json).
// For every page in every language, renders the React app to HTML and puts
// it inside <div id="root"> of the static file vite.config.js wrote for that
// page, so the text, headings, links and images are in the HTML itself.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { LANGUAGES, localizePath, sitePages } from '../src/data/seo.js';

const distDir = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const ROOT = '<div id="root"></div>';

const { render } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

let count = 0;

for (const language of LANGUAGES) {
  for (const page of sitePages) {
    if (!page.languages.includes(language)) {
      continue;
    }

    const url = localizePath(language, page.path);
    const file = path.join(distDir, url, 'index.html');
    const html = fs.readFileSync(file, 'utf8');

    if (!html.includes(ROOT)) {
      throw new Error(`prerender: ${ROOT} not found in ${file}`);
    }

    const appHtml = render(url);
    fs.writeFileSync(file, html.replace(ROOT, `<div id="root">${appHtml}</div>`));
    count += 1;
  }
}

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerender: ${count} pages`);
