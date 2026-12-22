/*
 * Images used to illustrate each service on the Home and Services pages.
 * Swap these for real project photography or screenshots as work is added.
 */
import webCover from '../assets/projects/voxjaq-website/cover.webp';
import webMobile from '../assets/projects/voxjaq-website/mobile.webp';
import webServices from '../assets/projects/voxjaq-website/services.webp';
import webPortfolio from '../assets/projects/voxjaq-website/portfolio-contact.webp';
import aptExterior from '../assets/projects/apartment-building/exterior.webp';
import aptEntrance from '../assets/projects/apartment-building/entrance.webp';
import aptTower from '../assets/projects/apartment-building/stair-tower.webp';
import aptRoof from '../assets/projects/apartment-building/roof-terrace.webp';

export const serviceImages = {
  'web-development': {
    src: webCover,
    alt: 'A responsive website shown on a desktop browser and a phone',
  },
  '3d-architectural-visualisation': {
    src: aptExterior,
    alt: 'VOXJAQ render of a three-storey apartment building with balconies and a roof terrace',
  },
};

export const serviceGalleries = {
  'web-development': [
    { src: webMobile, alt: 'Mobile screens of a responsive website' },
    { src: webServices, alt: 'A services page on a desktop browser' },
    { src: webPortfolio, alt: 'A portfolio page on desktop and an enquiry form on a phone' },
  ],
  '3d-architectural-visualisation': [
    { src: aptEntrance, alt: 'Rendered ground floor and main entrance of an apartment building' },
    { src: aptTower, alt: 'Rendered brick stair tower with a tall vertical window' },
    { src: aptRoof, alt: 'Rendered roof terrace with railings and potted palms' },
  ],
};
