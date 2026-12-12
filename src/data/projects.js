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
 *   type: 'client',                         // 'client' | 'studio' (in-house) | 'demo'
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

import webCover from '../assets/projects/voxjaq-website/cover.webp';
import webMobile from '../assets/projects/voxjaq-website/mobile.webp';
import webServices from '../assets/projects/voxjaq-website/services.webp';
import webProject from '../assets/projects/voxjaq-website/project-page.webp';
import webPortfolio from '../assets/projects/voxjaq-website/portfolio-contact.webp';
import resFront from '../assets/projects/hillside-residence/front.webp';
import resStreet from '../assets/projects/hillside-residence/street.webp';
import resAerial from '../assets/projects/hillside-residence/aerial.webp';
import resDetail from '../assets/projects/hillside-residence/detail.webp';
import resPlan from '../assets/projects/hillside-residence/plan.webp';
import pavFront from '../assets/projects/courtyard-pavilion/front.webp';
import pavEye from '../assets/projects/courtyard-pavilion/eye.webp';
import pavAerial from '../assets/projects/courtyard-pavilion/aerial.webp';

export const projects = [
  {
    slug: 'voxjaq-website',
    name: 'VOXJAQ Website',
    type: 'studio',
    category: 'Studio website',
    service: 'web-development',
    year: '2026',
    summary: 'Our own website: a fast, prerendered React site with a video hero, image-led portfolio and a working enquiry form.',
    objective:
      'Present VOXJAQ’s two services clearly, show work through large images rather than long text, and turn visitors into enquiries on any device.',
    servicesProvided: ['Design', 'Frontend development', 'Hero animation', 'SEO foundations', 'Deployment'],
    technologies: ['React', 'Vite', 'CSS Modules', 'Three.js', 'GitHub Pages'],
    liveUrl: 'https://voxjaq-studio.github.io/voxjaq-public/',
    cover: { src: webCover, alt: 'VOXJAQ homepage shown on a desktop browser and a phone' },
    gallery: [
      { src: webMobile, alt: 'Three phone screens: the homepage, the open menu and the portfolio' },
      { src: webServices, alt: 'Services page on a desktop browser' },
      { src: webPortfolio, alt: 'Portfolio page on desktop and the enquiry form on a phone' },
      { src: webProject, alt: 'A project case-study page on a desktop browser' },
    ],
  },
  {
    slug: 'hillside-residence',
    name: 'Hillside Residence',
    type: 'demo',
    category: 'Residential concept',
    service: '3d-architectural-visualisation',
    year: '2026',
    summary: 'A two-storey concept house taken from a 2D ground-floor plan to a 3D model and exterior views.',
    objective:
      'Show the full 2D-to-3D process on one design: draw the ground-floor plan, model the building from it, and present it through exterior views a client could review.',
    servicesProvided: ['2D plan drawing', '2D to 3D conversion', '3D modelling', 'Exterior visualisation'],
    technologies: ['Three.js (WebGL)'],
    cover: { src: resFront, alt: 'Clay render of a two-storey white house with a cantilevered upper floor and a pool' },
    gallery: [
      { src: resPlan, alt: 'Ground-floor plan drawing with living, kitchen, study, entry and pool labelled' },
      { src: resStreet, alt: 'Eye-level view of the cantilevered upper floor and the glazed living room' },
      { src: resAerial, alt: 'Aerial view of the house, terrace and pool' },
      { src: resDetail, alt: 'Close view of the cantilever and the ribbon window' },
    ],
  },
  {
    slug: 'courtyard-pavilion',
    name: 'Courtyard Pavilion',
    type: 'demo',
    category: 'Pavilion concept',
    service: '3d-architectural-visualisation',
    year: '2026',
    summary: 'A single-storey pavilion with a roof that opens around a central courtyard tree.',
    objective:
      'Explore how a thin roof plane, slender columns and a glazed room can frame an open courtyard, and present the idea through aerial and eye-level views.',
    servicesProvided: ['3D modelling', 'Exterior visualisation'],
    technologies: ['Three.js (WebGL)'],
    cover: { src: pavFront, alt: 'Clay render of a flat-roofed pavilion on slender columns with a courtyard opening' },
    gallery: [
      { src: pavEye, alt: 'Eye-level view under the pavilion roof towards the glazed room and courtyard tree' },
      { src: pavAerial, alt: 'Aerial view showing the courtyard opening in the roof' },
    ],
  },
];

export const projectTypeLabel = {
  client: 'Client project',
  studio: 'In-house project',
  demo: 'Demonstration project',
};

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}
