import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { buildHead, headToString, allRoutes, getMeta } from './seo/head.js';
import { site } from './data/site.js';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '');
export const base = import.meta.env.BASE_URL;

export function render(url) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter basename={basename} location={basename + url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  return { html, head: headToString(buildHead(url)) };
}

export { allRoutes, getMeta, site };
