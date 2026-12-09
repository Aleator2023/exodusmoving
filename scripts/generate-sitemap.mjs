// Writes public/sitemap.xml from src/data/seo.js (sitePages).
// Runs at the start of `npm run build`; also `npm run sitemap`.
// Each page's <lastmod> comes from its `lastmod` in the data, so it changes
// only when someone updates that date after a real content change.

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import {
  DEFAULT_LANGUAGE,
  hreflangLinks,
  pageUrl,
  sitePages,
} from '../src/data/seo.js';

const out = fileURLToPath(new URL('../public/sitemap.xml', import.meta.url));

const entry = (page, language) => {
  const isHome = page.path === '/';
  const links = hreflangLinks(page.path)
    .map(
      ({ hreflang, href }) =>
        `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`,
    )
    .join('\n');

  return `  <url>
    <loc>${pageUrl(language, page.path)}</loc>
${links}
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${isHome ? 'weekly' : 'monthly'}</changefreq>
    <priority>${isHome ? (language === DEFAULT_LANGUAGE ? '1.0' : '0.9') : '0.8'}</priority>
  </url>`;
};

const urls = sitePages.flatMap((page) =>
  page.languages.map((language) => entry(page, language)),
);

writeFileSync(
  out,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`,
);

console.log(`sitemap: ${urls.length} pages`);
