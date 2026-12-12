import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { buildHead, headToString, allRoutes, getMeta } from './seo/head.js';
import { site } from './data/site.js';

export function render(url) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  return { html, head: headToString(buildHead(url)) };
}

export { allRoutes, getMeta, site };
