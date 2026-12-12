# VOXJAQ — Corporate Website

**Designing. Developing. Engineering.**

Public website for VOXJAQ, a founder-led digital design and technology studio offering web development and 3D architectural modelling and visualisation.

Built with React, Vite, React Router and CSS Modules. Every page is **prerendered to static HTML** at build time, so it is fully indexable by search engines without needing JavaScript, then hydrated in the browser.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in values (all optional for local work)
npm run dev                  # http://localhost:5173
npm run build                # production build + prerender → dist/
npm run preview              # serve dist/ locally
```

Requires Node 20 or later.

> `npm run preview` (Vite's preview server) does not resolve `/about` to `about/index.html`, so inner pages show the homepage markup on first load there. Real static hosts (Netlify, Cloudflare Pages) handle this correctly.

## Project structure

```
brand/                 Original logo and transparent PNG masters
public/                Static files copied as-is (icons, OG image, _headers)
scripts/prerender.js   Renders each route to HTML; writes sitemap.xml, robots.txt, 404.html
src/
├── assets/            Logos (WebP, sized for the web)
├── components/        Navbar, Footer, Button, ContactForm, ProjectCard, ...
├── data/
│   ├── site.js        Company details: email, WhatsApp, social links
│   ├── services.js    Services, process steps and FAQ content
│   └── projects.js    Portfolio entries (with a template)
├── lib/               Analytics + route effects (head tags, scroll, reveal)
├── pages/             Home, About, Services, Portfolio, ProjectDetail, Contact, Privacy, NotFound
├── seo/head.js        Titles, descriptions, Open Graph, canonical and JSON-LD
├── styles/            variables.css (design tokens), global.css
├── App.jsx            Layout and routes
├── main.jsx           Browser entry (hydrates prerendered HTML)
└── entry-server.jsx   Build-time render entry used by the prerenderer
```

## Editing content

| What | Where |
| --- | --- |
| Email, WhatsApp, social links | `src/data/site.js` |
| Service descriptions, process, FAQ | `src/data/services.js` |
| Portfolio projects | `src/data/projects.js` (template inside) |
| Page titles and meta descriptions | `src/seo/head.js` |
| Colours, fonts, spacing | `src/styles/variables.css` |

Contact details set to `null` are **hidden**, not shown as placeholders. WhatsApp buttons appear automatically across the site once `whatsapp` is set.

### Adding a portfolio project

1. Add images to `src/assets/projects/<slug>/` (WebP, ~1600px wide).
2. Import them at the top of `src/data/projects.js` and add an entry using the template.
3. Use `type: 'demo'` for demonstration work. It is labelled clearly on the card and project page.
4. Rebuild. The project gets its own page at `/portfolio/<slug>`, is added to the sitemap, and appears on the Home page, the Portfolio grid and the matching service section.

Until at least one project exists, the Portfolio page shows a "being prepared" message and the Home page hides its portfolio section.

Current entries: the VOXJAQ website (in-house, live) and two 3D **demonstration** concepts, Hillside Residence and Courtyard Pavilion, rendered with `tools/visuals`. Replace or extend them with client work as it becomes available.

## Hero video and 3D images

`tools/visuals/` generates the homepage background video and the 3D demonstration renders from code (Three.js in headless Chromium, encoded with ffmpeg), so they can be regenerated or restyled:

```bash
cd tools/visuals && npm install
node render.mjs preview   # sample frames in tools/visuals/frames
node render.mjs hero      # src/assets/video/hero.mp4 + hero-poster.jpg
node render.mjs stills    # src/assets/projects/<demo>/*.webp
python3 mockups.py <screenshots dir> ../../src/assets/projects/voxjaq-website   # website device mock-ups
```

The video is attached only after the page has loaded, so it never delays the first paint. Visitors who prefer reduced motion or have data saver on see the still poster instead.

To use your own footage, replace `src/assets/video/hero.mp4` (H.264, about 10 s, under 1.5 MB) and `hero-poster.jpg`.

## Environment variables

None of these are secrets. They are public identifiers that are embedded in the browser bundle by design. Set them in your host's dashboard for production builds.

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Production URL, e.g. `https://www.example.com`. **Required for launch**: used for canonical URLs, sitemap, Open Graph and structured data. |
| `VITE_FORMSPREE_FORM_ID` | Formspree form ID. Without it the form shows a "not connected" message and never pretends to submit. |
| `VITE_GA_MEASUREMENT_ID` | GA4 ID (`G-…`). Analytics and the consent banner are off when empty. |
| `VITE_GSC_VERIFICATION` | Optional Search Console HTML-tag verification code. |
| `BASE_PATH` | Build-time only. Serve from a subpath, e.g. `/voxjaq-public/`. Set automatically by the GitHub Pages workflow. |

## Contact form

The form posts to [Formspree](https://formspree.io) (free tier: 50 submissions/month).

1. Create a Formspree account using the business email address, then create a form.
2. Copy the form ID (the part after `/f/`) into `VITE_FORMSPREE_FORM_ID`.
3. In Formspree settings, restrict the form to your domain and keep spam filtering enabled.

Spam protection: a hidden honeypot field, a minimum fill time (bots that submit instantly are silently dropped), and Formspree's server-side filtering. Inputs are validated, trimmed, stripped of control characters and length-limited before sending.

Tested: validation messages, preselecting the service from `/contact?service=…`, a successful submission (payload checked), honeypot blocking, and the server-error message.

## Analytics (GA4) and consent

- GA4 loads **only** if `VITE_GA_MEASUREMENT_ID` is set **and** the visitor accepts the consent banner. Consent Mode v2 defaults keep ad storage denied.
- Visitors can change their choice on the Privacy page.
- Page views are sent on every client-side navigation.
- Events: `whatsapp_click`, `email_click`, `cta_click`, `form_start` and `generate_lead` (successful enquiry). In GA4, mark `generate_lead` and `whatsapp_click` as **key events**.
- Traffic sources and device categories are reported by GA4 automatically.

## SEO and search

- Prerendered HTML for every route, with a unique title, description, canonical URL, Open Graph tags and JSON-LD (`ProfessionalService`, `WebSite`, `WebPage`, `Service`, `FAQPage`, `BreadcrumbList`).
- `sitemap.xml` and `robots.txt` are generated at build time from `VITE_SITE_URL`.
- Unknown URLs return a real 404 page with `noindex`.
- The Services page answers common client questions directly, which helps search and answer engines understand the business.

**Google Search Console:** add the domain property (DNS verification is preferred), or use `VITE_GSC_VERIFICATION` for the HTML-tag method. Then submit `https://<domain>/sitemap.xml`.

## Deployment

Recommended: **Cloudflare Pages** or **Netlify** (both free, HTTPS, preview deployments for branches, one-click rollback).

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 20+ |
| Environment variables | as above |

`public/_headers` sets security headers (CSP, HSTS, nosniff, frame protection) and long-term caching for hashed assets on both platforms. Both platforms serve `404.html` for unknown paths automatically.

### GitHub Pages

`.github/workflows/deploy-pages.yml` builds and deploys on every push to `main`. To enable it:

1. The repository must be **public**, or the account must be on a paid GitHub plan (Pages is not available for private repositories on the free plan).
2. Go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Optionally add `VITE_FORMSPREE_FORM_ID`, `VITE_GA_MEASUREMENT_ID` and `VITE_GSC_VERIFICATION` under **Settings → Secrets and variables → Actions → Variables**.
4. Re-run the workflow from the **Actions** tab, or push a commit.

The site is then served at `https://voxjaq-studio.github.io/voxjaq-public/`. The workflow reads the base path and URL from the Pages configuration, so adding a custom domain later needs no code changes. Limitations compared with Netlify or Cloudflare Pages: `_headers` is ignored (no CSP or custom caching), and `robots.txt` only takes effect at a domain root, so it is not honoured under the `/voxjaq-public/` subpath.

### Branches

- `main` → production deployment.
- `develop` → preview deployment for testing before merging to `main`.
- Feature work goes on short-lived branches merged into `develop`.
- To roll back, redeploy a previous deployment from the host dashboard, or `git revert` the problem commit on `main`.

## Quality checks (last run)

- Layouts tested at 375, 768, 1280 and 1920px: no horizontal overflow, no console or hydration errors.
- Lighthouse (mobile, with gzip and caching as a host would serve them): Performance 99, Accessibility 100, Best Practices 100, SEO 100 on all pages; CLS 0.
- Brand emerald `#008F5A` is used for large type, rules and graphics. Small text and button fills use `#007F4F`, a slightly deeper shade that meets WCAG AA contrast.

## Information still needed before launch

- [ ] **Domain** → set `VITE_SITE_URL`
- [ ] **Business email address** → `src/data/site.js`
- [ ] **WhatsApp number** → `src/data/site.js`
- [ ] **Social media links**, if any → `src/data/site.js`
- [ ] **Formspree form ID**
- [ ] **GA4 measurement ID**
- [ ] **Portfolio projects**: client work to add alongside (or in place of) the current in-house and demonstration entries
- [ ] **Approved vision and mission wording**: current text in `src/pages/About.jsx` is a draft based on the value proposition
- [ ] **Privacy notice review**: `src/pages/Privacy.jsx` is a plain-language starting point, not legal advice
- [ ] **OG image**: `public/og-image.jpg` is the logo on off-white; replace it with a designed 1200×630 image if desired
