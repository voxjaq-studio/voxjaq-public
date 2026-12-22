import { site } from '../data/site.js';
import { services, faqs } from '../data/services.js';
import { projects, getProject, projectTypeLabel } from '../data/projects.js';

const DEFAULT_OG = '/og-image.jpg';

const pages = {
  '/': {
    title: 'VOXJAQ | Web Development & 3D Architectural Visualisation',
    description:
      'VOXJAQ designs and builds professional websites and creates 3D architectural models and visualisations for businesses, architects and property developers in Ghana and internationally.',
  },
  '/about': {
    crumb: 'About',
    title: 'About VOXJAQ | Digital Design & Technology Studio',
    description:
      'VOXJAQ is a founder-led digital design and technology studio that transforms ideas into practical solutions through web development and 3D technologies.',
  },
  '/services': {
    crumb: 'Services',
    title: 'Services | Web Development & 3D Architectural Visualisation | VOXJAQ',
    description:
      'Business websites, landing pages and portfolio sites, plus 2D-to-3D architectural modelling, interior and exterior visualisation and rendering.',
  },
  '/portfolio': {
    crumb: 'Portfolio',
    title: 'Portfolio | VOXJAQ',
    description:
      'Selected web development and 3D architectural visualisation projects by VOXJAQ, with every entry clearly labelled.',
  },
  '/contact': {
    crumb: 'Contact',
    title: 'Contact VOXJAQ | Start a Project',
    description:
      'Tell us about your website or 3D architectural visualisation project. Send an enquiry and we will reply with next steps.',
  },
  '/privacy': {
    crumb: 'Privacy notice',
    title: 'Privacy Notice | VOXJAQ',
    description: 'How VOXJAQ handles enquiry data, cookies and website analytics, and how to request deletion.',
  },
  '/terms': {
    crumb: 'Terms of use',
    title: 'Terms of Use | VOXJAQ',
    description: 'The terms that apply to using the VOXJAQ website.',
  },
};

/** All indexable routes, used by the prerenderer and sitemap. */
export function allRoutes() {
  return [...Object.keys(pages), ...projects.map((p) => `/portfolio/${p.slug}`)];
}

// site.url may include a subpath (e.g. GitHub Pages). Paths of imported assets
// already carry that base, so they are joined to the origin instead.
const BASE = import.meta.env.BASE_URL;
const abs = (path) => {
  if (/^https?:/.test(path)) return path;
  if (BASE !== '/' && path.startsWith(BASE)) return new URL(site.url).origin + path;
  return `${site.url}${path}`;
};

const organisation = () => ({
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#organization`,
  name: site.name,
  url: `${site.url}/`,
  logo: abs('/icon-512.png'),
  image: abs(DEFAULT_OG),
  description: site.description,
  slogan: site.tagline,
  areaServed: site.areaServed,
  ...(site.email && { email: site.email }),
  ...(site.whatsapp && { telephone: `+${site.whatsapp}` }),
  ...(site.social.length && { sameAs: site.social.map((s) => s.href) }),
  knowsAbout: ['Web development', '3D architectural modelling', 'Architectural visualisation'],
});

function structuredData(path, meta) {
  const graph = [
    organisation(),
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      publisher: { '@id': `${site.url}/#organization` },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'WebPage',
      '@id': `${abs(path)}#webpage`,
      url: abs(path),
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': `${site.url}/#website` },
    },
  ];

  if (path === '/services') {
    services.forEach((s) =>
      graph.push({
        '@type': 'Service',
        '@id': `${site.url}/services#${s.id}`,
        name: s.name,
        description: s.overview,
        serviceType: s.name,
        provider: { '@id': `${site.url}/#organization` },
        areaServed: site.areaServed,
      }),
    );
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  if (path !== '/') {
    const parts = path.split('/').filter(Boolean);
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        ...parts.map((_, i) => ({
          '@type': 'ListItem',
          position: i + 2,
          name: i === parts.length - 1 ? meta.crumb : pages[`/${parts[0]}`].crumb,
          item: abs('/' + parts.slice(0, i + 1).join('/')),
        })),
      ],
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** Resolve the metadata for a path. Returns null for unknown paths (404). */
export function getMeta(path) {
  const clean = path.replace(/\/+$/, '') || '/';
  if (pages[clean]) return { ...pages[clean], path: clean };
  const m = clean.match(/^\/portfolio\/([^/]+)$/);
  const project = m && getProject(m[1]);
  if (project) {
    return {
      path: clean,
      title: `${project.name} | ${projectTypeLabel[project.type]} | VOXJAQ`,
      description: project.summary,
      image: project.cover?.src,
      crumb: project.name,
    };
  }
  return null;
}

const notFound = {
  path: '/404',
  title: 'Page not found | VOXJAQ',
  description: 'The page you were looking for could not be found.',
  noindex: true,
};

/**
 * Build the list of head tags for a path as plain objects:
 * { tag, attrs } or { tag, text } so they can be rendered to a string on
 * the server or applied to document.head in the browser.
 */
export function buildHead(path) {
  const meta = getMeta(path) || notFound;
  const url = abs(meta.path === '/' ? '/' : meta.path);
  const image = abs(meta.image || DEFAULT_OG);
  const tags = [
    { tag: 'title', text: meta.title },
    { tag: 'meta', attrs: { name: 'description', content: meta.description } },
    { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
    { tag: 'meta', attrs: { property: 'og:site_name', content: site.name } },
    { tag: 'meta', attrs: { property: 'og:title', content: meta.title } },
    { tag: 'meta', attrs: { property: 'og:description', content: meta.description } },
    { tag: 'meta', attrs: { property: 'og:url', content: url } },
    { tag: 'meta', attrs: { property: 'og:image', content: image } },
    { tag: 'meta', attrs: { property: 'og:locale', content: 'en_GB' } },
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
  ];
  if (meta.noindex) {
    tags.push({ tag: 'meta', attrs: { name: 'robots', content: 'noindex' } });
  } else {
    tags.push({ tag: 'link', attrs: { rel: 'canonical', href: url } });
    tags.push({
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      text: JSON.stringify(structuredData(meta.path, meta)),
    });
  }
  return tags;
}

const escapeAttr = (v) =>
  String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeText = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Serialise head tags for static HTML. */
export function headToString(tags) {
  return tags
    .map(({ tag, attrs = {}, text }) => {
      const a = Object.entries(attrs)
        .map(([k, v]) => ` ${k}="${escapeAttr(v)}"`)
        .join('');
      const marker = ' data-head=""';
      if (tag === 'meta' || tag === 'link') return `<${tag}${a}${marker}>`;
      // JSON-LD: escape "<" so the script cannot be closed early.
      const body = tag === 'script' ? text.replace(/</g, '\\u003c') : escapeText(text);
      return `<${tag}${a}${marker}>${body}</${tag}>`;
    })
    .join('\n    ');
}

/** Replace managed head tags in the live document (client-side navigation). */
export function applyHead(tags) {
  document.head.querySelectorAll('[data-head]').forEach((el) => el.remove());
  for (const { tag, attrs = {}, text } of tags) {
    if (tag === 'title') {
      document.title = text;
      continue;
    }
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    el.setAttribute('data-head', '');
    if (text) el.textContent = text;
    document.head.appendChild(el);
  }
}
