import widths from '../data/image-widths.json';

/*
 * <img> with a phone-sized alternative. tools/responsive-images.py writes a
 * 900px "name.sm.webp" next to each large project image and records the
 * full widths in image-widths.json; this builds srcset from them so phones
 * download the small file. Images without a small version render as normal.
 */
const urls = import.meta.glob('../assets/projects/**/*.webp', { eager: true, import: 'default' });

const byUrl = {};
for (const [path, url] of Object.entries(urls)) {
  if (path.endsWith('.sm.webp')) continue;
  const key = path.replace('../', '');
  const small = urls[path.replace(/\.webp$/, '.sm.webp')];
  if (small && widths[key]) byUrl[url] = `${small} 900w, ${url} ${widths[key]}w`;
}

export default function Img({ src, sizes = '100vw', ...props }) {
  const srcSet = byUrl[src];
  return <img src={src} srcSet={srcSet} sizes={srcSet ? sizes : undefined} {...props} />;
}
