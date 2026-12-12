/*
 * Images used to illustrate each service on the Home and Services pages.
 * Swap these for real project photography or screenshots as work is added.
 */
import webCover from '../assets/projects/voxjaq-website/cover.webp';
import webMobile from '../assets/projects/voxjaq-website/mobile.webp';
import webServices from '../assets/projects/voxjaq-website/services.webp';
import webPortfolio from '../assets/projects/voxjaq-website/portfolio-contact.webp';
// Stock photography from Pexels (free licence), used as placeholders.
import resFront from '../assets/projects/sample-residence/front.webp';
import resPlan from '../assets/projects/sample-residence/plan.webp';
import cad from '../assets/projects/stock/cad.webp';
import review from '../assets/projects/stock/review.webp';

export const serviceImages = {
  'web-development': {
    src: webCover,
    alt: 'A responsive website shown on a desktop browser and a phone',
  },
  '3d-architectural-visualisation': {
    src: resFront,
    alt: 'Modern two-storey house with a flat roof and wood panelling',
  },
};

export const serviceGalleries = {
  'web-development': [
    { src: webMobile, alt: 'Mobile screens of a responsive website' },
    { src: webServices, alt: 'A services page on a desktop browser' },
    { src: webPortfolio, alt: 'A portfolio page on desktop and an enquiry form on a phone' },
  ],
  '3d-architectural-visualisation': [
    { src: resPlan, alt: 'Paper floor plan with room layouts and measurements' },
    { src: cad, alt: 'Architect drawing a house elevation in CAD software on two monitors' },
    { src: review, alt: 'Two people reviewing a 3D model of a house on a laptop' },
  ],
};
