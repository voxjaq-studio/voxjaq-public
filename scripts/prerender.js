/*
 * Static pre-rendering.
 *
 * After the client and SSR builds, render every route to its own HTML file
 * (dist/about/index.html, ...) with route-specific <head> tags, then generate
 * sitemap.xml, robots.txt and 404.html. The browser hydrates the static
 * markup, so pages are fully indexable without relying on JavaScript.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, allRoutes, site, base } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

if (site.url.includes('REPLACE-WITH-DOMAIN')) {
  console.warn('\n⚠  VITE_SITE_URL is not set. Canonical URLs and the sitemap use a placeholder domain.\n');
}

// Preload the Latin subsets of the two variable fonts used above the fold,
// so headings do not reflow when the web font replaces the fallback.
const fontPreloads = fs
  .readdirSync(path.join(dist, 'assets'))
  .filter((f) => /^(sora|inter)-latin-wght-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="${base}assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('\n    ');

const verification = process.env.VITE_GSC_VERIFICATION;
const extraHead = [fontPreloads, verification && `<meta name="google-site-verification" content="${verification.replace(/"/g, '')}">`]
  .filter(Boolean)
  .join('\n    ');

function page(url) {
  const { html, head } = render(url);
  return template.replace('<!--app-head-->', `${head}\n    ${extraHead}`).replace('<!--app-html-->', html);
}

const routes = allRoutes();
for (const url of routes) {
  const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(url));
  console.log('prerendered', url);
}

fs.writeFileSync(path.join(dist, '404.html'), page('/404'));
console.log('prerendered 404.html');

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => `  <url><loc>${site.url}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`sitemap.xml (${routes.length} URLs) and robots.txt written`);

fs.rmSync(ssrDir, { recursive: true, force: true });
