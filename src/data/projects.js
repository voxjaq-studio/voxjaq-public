/*
 * Portfolio projects.
 *
 * Add one object per project. Only add genuine work. Entries that use stock
 * or placeholder imagery must have `type: 'sample'` so they are labelled.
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
 *   type: 'client',                         // 'client' | 'studio' (in-house) | 'sample'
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
import gdCover from '../assets/projects/global-docs/cover.webp';
import gdMobile from '../assets/projects/global-docs/mobile.webp';
import gdServices from '../assets/projects/global-docs/services.webp';
import gdAbout from '../assets/projects/global-docs/about.webp';
import aptExterior from '../assets/projects/apartment-building/exterior.webp';
import aptEntrance from '../assets/projects/apartment-building/entrance.webp';
import aptTower from '../assets/projects/apartment-building/stair-tower.webp';
import aptRoof from '../assets/projects/apartment-building/roof-terrace.webp';
// Sample projects use free stock photography from Pexels (pexels.com/license)
// as placeholders. Replace them with VOXJAQ's own renders when available.
import resFront from '../assets/projects/sample-residence/front.webp';
import resGarden from '../assets/projects/sample-residence/garden.webp';
import resEntrance from '../assets/projects/sample-residence/entrance.webp';
import resTerrace from '../assets/projects/sample-residence/terrace.webp';
import resInterior from '../assets/projects/sample-residence/interior.webp';
import resPlan from '../assets/projects/sample-residence/plan.webp';
import timFront from '../assets/projects/sample-timber-house/front.webp';
import timFacade from '../assets/projects/sample-timber-house/facade.webp';
import timDetail from '../assets/projects/sample-timber-house/detail.webp';
import timInterior from '../assets/projects/sample-timber-house/interior.webp';

export const projects = [
  {
    slug: 'apartment-building',
    name: 'Three-Storey Apartment Building',
    type: 'voxjaq',
    category: 'Residential apartments',
    service: '3d-architectural-visualisation',
    summary: 'Photorealistic exterior visualisation of a three-storey apartment block with balconies and a roof terrace.',
    objective:
      'Show how the finished building will look in its setting: a brick-clad stair tower between rendered apartment blocks, recessed balconies, a railed roof terrace with planters, and the landscaped forecourt and parking.',
    servicesProvided: ['3D modelling', 'Materials and lighting', 'Exterior visualisation', 'Rendering'],
    cover: {
      src: aptExterior,
      alt: 'Rendered three-storey apartment building with brick and cream facades, balconies, a roof terrace and cars parked beside a lawn',
    },
    gallery: [
      { src: aptEntrance, alt: 'Ground floor of the apartment building with the glazed main entrance, windows and potted plants' },
      { src: aptTower, alt: 'Brick-clad stair tower with a tall vertical window between the apartment blocks' },
      { src: aptRoof, alt: 'Roof terrace with black railings and potted palms above a brick-framed balcony' },
    ],
  },
  {
    slug: 'global-docs',
    name: 'GlobalDocs',
    type: 'voxjaq',
    category: 'Documentation and travel services website',
    service: 'web-development',
    summary: 'A website for a Ghana-based documentation and travel service, with a request form for passports, birth certificates, Ghana Card and other documents.',
    objective:
      'Give a documentation and travel service a clear, trustworthy online presence that explains its fair-fee approach and turns visitors into service requests.',
    servicesProvided: ['Web design', 'Website development', 'Service request form', 'Mobile layout'],
    liveUrl: 'https://global-dox.pages.dev/',
    cover: { src: gdCover, alt: 'GlobalDocs website homepage on a desktop browser and a phone' },
    gallery: [
      { src: gdMobile, alt: 'Three phone screens: the GlobalDocs homepage, the open menu and the Services page' },
      { src: gdServices, alt: 'GlobalDocs Services page listing the documents the service handles' },
      { src: gdAbout, alt: 'GlobalDocs About page describing the service and its partnerships' },
    ],
  },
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
    servicesProvided: ['Design', 'Frontend development', 'SEO foundations', 'Deployment'],
    technologies: ['React', 'Vite', 'CSS Modules', 'Cloudflare'],
    liveUrl: 'https://voxjaq-public.voxjaq.workers.dev/',
    cover: { src: webCover, alt: 'VOXJAQ homepage shown on a desktop browser and a phone' },
    gallery: [
      { src: webMobile, alt: 'Three phone screens: the homepage, the open menu and the portfolio' },
      { src: webServices, alt: 'Services page on a desktop browser' },
      { src: webPortfolio, alt: 'Portfolio page on desktop and the enquiry form on a phone' },
      { src: webProject, alt: 'A project case-study page on a desktop browser' },
    ],
  },
  {
    slug: 'sample-residence',
    name: 'Contemporary Residence',
    type: 'sample',
    category: 'Residential visualisation',
    service: '3d-architectural-visualisation',
    summary: 'Placeholder showing the kind of residential exterior and interior views this service delivers.',
    objective:
      'A typical residential visualisation starts from the 2D floor plan, builds an accurate 3D model, and produces exterior and interior views the client can review before construction.',
    servicesProvided: ['2D to 3D conversion', '3D modelling', 'Exterior visualisation', 'Interior visualisation'],
    cover: { src: resFront, alt: 'Modern two-storey house with a flat roof, wood panelling and a paved front yard' },
    gallery: [
      { src: resPlan, alt: 'Paper floor plan with room layouts and measurements' },
      { src: resGarden, alt: 'Modern house with a timber pergola, stone wall and palm trees on a lawn' },
      { src: resEntrance, alt: 'Front of a modern house with a dark timber volume and a paved driveway' },
      { src: resTerrace, alt: 'Stone steps across a lawn to a house with a timber-slatted upper floor' },
      { src: resInterior, alt: 'Bright double-height dining room with a staircase and large windows' },
    ],
  },
  {
    slug: 'sample-timber-house',
    name: 'Timber House',
    type: 'sample',
    category: 'Residential visualisation',
    service: '3d-architectural-visualisation',
    summary: 'Placeholder showing material and detail studies of a timber-clad home.',
    objective:
      'Material studies show clients how cladding, glazing and finishes will look together, from the street view down to close-up details and interiors.',
    servicesProvided: ['3D modelling', 'Exterior visualisation', 'Material studies'],
    cover: { src: timFront, alt: 'Modern facade with timber cladding, light stone panels and a wooden gate' },
    gallery: [
      { src: timFacade, alt: 'Narrow modern house with a tall timber-clad tower and a white wall' },
      { src: timDetail, alt: 'Dark timber-clad wall with a blue-framed window against a blue sky' },
      { src: timInterior, alt: 'Minimalist living room with a grey sofa and a coffee table' },
    ],
  },
];

export const projectTypeLabel = {
  client: 'Client project',
  voxjaq: 'VOXJAQ project',
  studio: 'In-house project',
  sample: 'Sample imagery',
};

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}
