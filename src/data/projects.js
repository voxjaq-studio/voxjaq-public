/*
 * Portfolio projects.
 *
 * Add one object per project. Only add genuine work. Mark demonstration or
 * concept work with `type: 'demo'` so it is clearly labelled on the site.
 * Each project gets its own page at /portfolio/<slug>.
 *
 * Images: put files in src/assets/projects/<slug>/ and import them at the top
 * of this file, e.g.
 *   import acmeHero from '../assets/projects/acme/hero.webp';
 * Prefer WebP or AVIF, about 1600px wide for main images.
 *
 * Template (copy, uncomment and fill in):
 *
 * {
 *   slug: 'example-project',               // URL-safe, unique
 *   name: 'Example Project',
 *   type: 'client',                         // 'client' | 'demo'
 *   category: 'Corporate website',          // client sector or project category
 *   service: 'web-development',             // 'web-development' | '3d-architectural-visualisation'
 *   year: '2026',                           // optional
 *   summary: 'One or two sentences shown on the portfolio grid.',
 *   objective: 'What the project needed to achieve.',
 *   servicesProvided: ['Design', 'Frontend development'],
 *   technologies: ['React', 'Vite'],        // optional
 *   liveUrl: 'https://example.com',         // optional
 *   cover: { src: acmeHero, alt: 'Describe what the image shows' },
 *   gallery: [{ src: acmeImg2, alt: '...' }],   // optional
 * },
 */

export const projects = [];

export const projectTypeLabel = {
  client: 'Client project',
  demo: 'Demonstration project',
};

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}
