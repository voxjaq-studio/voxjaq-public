/*
 * Usage (from tools/visuals):
 *   npm install
 *   node render.mjs preview   # a few hero frames + stills to check framing
 *   node render.mjs hero      # hero video → ../../src/assets/video/
 *   node render.mjs stills    # demo project images → ../../src/assets/projects/
 *
 * Needs Playwright (Chromium) and ffmpeg on the PATH.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../..');
const mode = process.argv[2] || 'preview';
const types = { '.html': 'text/html', '.js': 'text/javascript' };

const server = http
  .createServer((req, res) => {
    const p = path.join(here, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!p.startsWith(here) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
      res.writeHead(404);
      return res.end();
    }
    res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  })
  .listen(0);
const port = server.address().port;

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });

async function open(query, w, h) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on('pageerror', (e) => console.error('page error:', e.message));
  await page.goto(`http://localhost:${port}/index.html?${query}&w=${w}&h=${h}`);
  await page.waitForFunction(() => window.ready === true);
  return page;
}
const shot = (page, file) => page.screenshot({ path: file, type: file.endsWith('.jpg') ? 'jpeg' : 'png', quality: file.endsWith('.jpg') ? 90 : undefined });

const out = path.join(here, 'frames');
fs.mkdirSync(out, { recursive: true });

if (mode === 'preview') {
  const page = await open('mode=hero', 1280, 720);
  for (const t of [0.5, 1.5, 2.5, 3.5, 5, 7, 8.6, 9.5]) {
    await page.evaluate((t) => window.renderAt(t), t);
    await shot(page, path.join(out, `hero-${t}.png`));
  }
  const still = await open('mode=still', 1600, 1000);
  for (const [m, v] of [['residence', 'front'], ['residence', 'aerial'], ['residence', 'street'], ['residence', 'detail'], ['pavilion', 'front'], ['pavilion', 'aerial'], ['pavilion', 'eye']]) {
    await still.evaluate(([m, v]) => window.renderView(m, v), [m, v]);
    await shot(still, path.join(out, `${m}-${v}.png`));
  }
  await still.evaluate(() => window.renderPlan());
  await shot(still, path.join(out, 'residence-plan.png'));
  console.log('preview frames in', out);
}

if (mode === 'hero') {
  const fps = 30;
  const secs = 10;
  const page = await open('mode=hero', 1280, 720);
  const dir = path.join(out, 'hero');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  for (let i = 0; i < fps * secs; i++) {
    await page.evaluate((t) => window.renderAt(t), i / fps);
    await shot(page, path.join(dir, `f${String(i).padStart(4, '0')}.png`));
    if (i % 30 === 0) console.log('frame', i);
  }
  const dest = path.join(repo, 'src/assets/video');
  fs.mkdirSync(dest, { recursive: true });
  const input = ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(dir, 'f%04d.png')];
  execFileSync('ffmpeg', [...input, '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', path.join(dest, 'hero.mp4')]);
  // Poster: a frame where the finished building is visible.
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(dir, 'f0180.png'), '-q:v', '4', path.join(dest, 'hero-poster.jpg')]);
  console.log('hero video written to', dest);
}

if (mode === 'stills') {
  const jobs = {
    'hillside-residence': [['residence', 'front'], ['residence', 'street'], ['residence', 'aerial'], ['residence', 'detail'], ['plan']],
    'courtyard-pavilion': [['pavilion', 'front'], ['pavilion', 'eye'], ['pavilion', 'aerial']],
  };
  const page = await open('mode=still&pr=2', 1600, 1000);
  for (const [slug, list] of Object.entries(jobs)) {
    const dest = path.join(repo, 'src/assets/projects', slug);
    fs.mkdirSync(dest, { recursive: true });
    for (const job of list) {
      const name = job[0] === 'plan' ? 'plan' : job[1];
      if (job[0] === 'plan') await page.evaluate(() => window.renderPlan());
      else await page.evaluate(([m, v]) => window.renderView(m, v), job);
      const png = path.join(out, `${slug}-${name}.png`);
      await shot(page, png);
      // 2x supersampled screenshot → 1600px WebP
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-vf', 'scale=1600:-1:flags=lanczos', '-c:v', 'libwebp', '-quality', '82', path.join(dest, `${name}.webp`)]);
    }
    console.log('stills written to', dest);
  }
}

await browser.close();
server.close();
