/*
 * Company information shown across the site.
 *
 * Anything set to null or an empty array is not yet supplied. The UI hides
 * those items rather than showing invented details. Fill them in here once
 * they are confirmed; every page picks them up automatically.
 */

const env = import.meta.env;

export const site = {
  name: 'VOXJAQ',
  tagline: 'Designing. Developing. Engineering.',
  valueProposition:
    'Transforming ideas into practical solutions through technology and innovation.',
  summary:
    'VOXJAQ transforms ideas into professional digital experiences and visual solutions through modern web development and 3D technologies.',
  description:
    'VOXJAQ is a founder-led digital design and technology studio offering web development and 3D architectural modelling and visualisation for clients in Ghana and internationally.',
  areaServed: ['Ghana', 'International'],

  // Production URL (no trailing slash). VITE_SITE_URL overrides it, e.g. once
  // a custom domain is connected.
  url: (env.VITE_SITE_URL || 'https://voxjaq-public.voxjaq.workers.dev').replace(/\/$/, ''),

  // ---- Contact details ----
  email: 'voxjaq@gmail.com',
  // WhatsApp number in international format, digits only, no '+' (e.g. '233XXXXXXXXX').
  whatsapp: '233248612184', // 024 861 2184
  whatsappMessage: 'Hello VOXJAQ, I would like to discuss a project.',
  // e.g. [{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/...' }]
  social: [],
};

export function whatsappLink(message = site.whatsappMessage) {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/contact', label: 'Contact' },
];
