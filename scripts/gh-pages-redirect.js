// Builds the GitHub Pages site as a redirect to the main (Cloudflare) site,
// so old github.io links keep working and search engines see one copy.
// Usage: node scripts/gh-pages-redirect.js <target origin> <github base path>
import { mkdirSync, writeFileSync } from 'node:fs';

const target = (process.argv[2] || 'https://voxjaq-public.voxjaq.workers.dev').replace(/\/$/, '');
const base = (process.argv[3] || '/voxjaq-public').replace(/\/$/, '');

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>VOXJAQ has moved</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${target}/">
<meta http-equiv="refresh" content="0; url=${target}/">
<script>
  var p = location.pathname.replace(${JSON.stringify(base)}, '') || '/';
  location.replace(${JSON.stringify(target)} + p + location.search + location.hash);
</script>
</head>
<body style="font-family:system-ui,sans-serif;padding:2rem">
<p>VOXJAQ has moved to <a href="${target}/">${target.replace('https://', '')}</a>.</p>
</body>
</html>
`;

mkdirSync('dist-redirect', { recursive: true });
writeFileSync('dist-redirect/index.html', page);
writeFileSync('dist-redirect/404.html', page);
writeFileSync('dist-redirect/robots.txt', 'User-agent: *\nDisallow: /\n');
console.log(`GitHub Pages redirect -> ${target} (base ${base})`);
