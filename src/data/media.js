/*
 * Images used to illustrate each service on the Home and Services pages.
 * Swap these for real project photography or screenshots as work is added.
 */
import webCover from '../assets/projects/voxjaq-website/cover.webp';
import webMobile from '../assets/projects/voxjaq-website/mobile.webp';
import webServices from '../assets/projects/voxjaq-website/services.webp';
import webPortfolio from '../assets/projects/voxjaq-website/portfolio-contact.webp';
import resFront from '../assets/projects/hillside-residence/front.webp';
import resPlan from '../assets/projects/hillside-residence/plan.webp';
import resStreet from '../assets/projects/hillside-residence/street.webp';
import pavEye from '../assets/projects/courtyard-pavilion/eye.webp';

export const serviceImages = {
  'web-development': {
    src: webCover,
    alt: 'A responsive website shown on a desktop browser and a phone',
  },
  '3d-architectural-visualisation': {
    src: resFront,
    alt: 'Clay render of a modern two-storey house with a pool',
  },
};

export const serviceGalleries = {
  'web-development': [
    { src: webMobile, alt: 'Mobile screens of a responsive website' },
    { src: webServices, alt: 'A services page on a desktop browser' },
    { src: webPortfolio, alt: 'A portfolio page on desktop and an enquiry form on a phone' },
  ],
  '3d-architectural-visualisation': [
    { src: resPlan, alt: '2D ground-floor plan used as the basis for a 3D model' },
    { src: resStreet, alt: 'Eye-level exterior view of the same house modelled in 3D' },
    { src: pavEye, alt: 'Eye-level view under the roof of a courtyard pavilion' },
  ],
};
