// Server-side entry, used only at build time by scripts/prerender.mjs:
// renders a page to HTML so the static file already contains the text
// (search engines read it without running JavaScript). In the browser
// main.jsx then hydrates this HTML instead of drawing the page from scratch.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';

import App from './App.jsx';

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
