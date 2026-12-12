/*
 * Launch services. Only list services VOXJAQ currently offers.
 * Future capabilities (e.g. simulation, digital twins, AI) must not be added
 * here until they are approved and available.
 */

export const services = [
  {
    id: 'web-development',
    number: '01',
    name: 'Web Development',
    short:
      'Business websites, landing pages and portfolios, designed and built to work well on every screen.',
    overview:
      'We plan, design and build websites that explain what you do clearly and make it easy for the right people to get in touch. Each site is built with modern, standards-based frontend code, so it loads quickly, works on phones and desktops, and can grow as your organisation does.',
    offerings: [
      'Business and corporate websites',
      'Landing pages for products, campaigns and events',
      'Portfolio websites for professionals and creatives',
      'Responsive frontend development',
      'Professional digital experiences for businesses and organisations',
    ],
    problems: [
      'You have no website, or an outdated one that no longer reflects your business.',
      'Visitors struggle to understand what you offer or how to contact you.',
      'Your current site is slow or difficult to use on mobile phones.',
      'You need a focused page to promote a product, service or event.',
      'You want a professional online presence that builds trust with new clients.',
    ],
    deliverables: [
      'Sitemap and content structure',
      'Page design aligned with your brand',
      'Responsive build tested on mobile, tablet and desktop',
      'Contact or enquiry form connected to your inbox',
      'On-page SEO foundations: titles, descriptions, sitemap and structured data',
      'Deployment to your chosen hosting and domain',
    ],
    cta: 'Discuss a website project',
  },
  {
    id: '3d-architectural-visualisation',
    number: '02',
    name: '3D Architectural Modelling & Visualisation',
    short:
      'From 2D drawings to accurate 3D models and clear interior and exterior visuals of your project.',
    overview:
      'We turn architectural drawings into 3D models and visuals that show how a building will look before it is built. Architects, developers and property owners use these visuals to review design decisions, communicate with clients and present projects with confidence.',
    offerings: [
      'Conversion of 2D architectural drawings into 3D models',
      'Architectural 3D modelling',
      'Exterior visualisation',
      'Interior visualisation',
      'Architectural rendering',
      'Visual presentations of architectural projects',
    ],
    problems: [
      'Clients find it hard to picture a design from plans and elevations alone.',
      'You need visuals to present a project to clients, investors or stakeholders.',
      'Design issues are easier to spot in 3D before construction starts.',
      'You want marketing images for a property that is not yet built.',
    ],
    deliverables: [
      '3D model based on your supplied drawings',
      'Exterior and/or interior rendered views',
      'Agreed camera angles and image resolutions',
      'Revisions within the agreed project scope',
      'Presentation-ready image set',
    ],
    cta: 'Discuss a 3D visualisation project',
  },
];

export const process = [
  {
    step: '01',
    title: 'Understand',
    text: 'We start by learning about your goals, audience and constraints, and agree what success looks like.',
  },
  {
    step: '02',
    title: 'Plan',
    text: 'You receive a clear scope, timeline and quote before any work begins, so there are no surprises.',
  },
  {
    step: '03',
    title: 'Design & build',
    text: 'We work in visible stages and share progress for your feedback along the way.',
  },
  {
    step: '04',
    title: 'Refine & deliver',
    text: 'We review, test and refine the work, then hand over everything you need to use it.',
  },
];

// Questions answered directly on the Services page (and exposed as FAQ structured data).
export const faqs = [
  {
    q: 'What services does VOXJAQ offer?',
    a: 'VOXJAQ currently offers two services: web development (business and corporate websites, landing pages, portfolio websites and responsive frontend development) and 3D architectural modelling and visualisation (converting 2D drawings into 3D models, exterior and interior visualisation, and architectural rendering).',
  },
  {
    q: 'Do you work with clients outside Ghana?',
    a: 'Yes. VOXJAQ works with clients in Ghana and internationally, and projects can be managed remotely.',
  },
  {
    q: 'What do I need to provide for a 3D visualisation project?',
    a: 'Architectural drawings such as floor plans, elevations and sections are the most useful starting point. Notes on materials and finishes, plus any reference images, help us match your intended design. If your drawings are in a specific file format, mention it in your enquiry.',
  },
  {
    q: 'Will my website work on mobile phones?',
    a: 'Yes. Every website is built mobile-first and tested on phones, tablets, laptops and desktop screens.',
  },
  {
    q: 'How much does a project cost?',
    a: 'Costs depend on the scope of the work. Share your requirements through the contact form and we will reply with a quote and an estimated timeline.',
  },
  {
    q: 'How do I start a project?',
    a: 'Send an enquiry through the contact page with a short description of what you need. We will reply to arrange a conversation about your goals, scope and timeline.',
  },
];
