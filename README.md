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
├── components/        Header, FluidMenu, Footer, ContactForm, FaqList, ShareLinks, BackToTop, ...
├── data/
│   ├── site.js        Company details: email, WhatsApp, social links
│   ├── services.js    Services, process steps and FAQ content
│   └── projects.js    Portfolio entries (with a template)
├── lib/               Analytics + route effects (head tags, scroll, reveal)
├── pages/             Home, About, Services, Portfolio, ProjectDetail, Contact, Privacy, Terms, NotFound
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
3. Use `type: 'sample'` for any entry that uses stock or placeholder imagery. It is labelled clearly on the card and project page.
4. Run `python3 tools/responsive-images.py`. It makes a 900px phone version of each new image, so phones download much smaller files.
5. Rebuild. The project gets its own page at `/portfolio/<slug>`, is added to the sitemap, and appears on the Home page, the Portfolio grid and the matching service section.

The Portfolio page opens with the `apartment-building` entry, so keep that one. Entries with `type: 'sample'` appear in their own section lower down.

Current entries: the Three-Storey Apartment Building (VOXJAQ 3D visualisation), the GlobalDocs travel agency website (live at global-dox.pages.dev), the VOXJAQ website (in-house, live) and two **sample imagery** placeholders, Contemporary Residence and Timber House, which use free Pexels stock photos and are labelled as not VOXJAQ work. Replace them with your own renders or client work as soon as it is available, then delete `src/assets/projects/sample-*` and `src/assets/projects/stock`.

## Portfolio page opening scene

A white 3D model of the apartment building stands on a phone. Scrolling paints in its materials, moves the camera to where the finished render was taken, and fades to that render.

- `src/components/portfolio/Stage.jsx`: the scroll timeline. Scrolling drives it, so nothing runs while the page rests.
- `src/components/portfolio/model.js`: the building, phone and camera, using three.js (about 143 KB compressed). It downloads only after the page has loaded, and only on this page.
- `src/assets/portfolio/model-poster.webp` (about 50 KB): a still of the opening view. It shows first, and stays in place of the 3D on 2G, 3G or data-saver connections and where WebGL is missing.
- Visitors who ask for reduced motion see the still and the render one after the other.

If you change the model or its opening view, make a new still so the two match. If `apartment-building/exterior.webp` is replaced by a different picture, the camera values in `model.js` (`SHOT`) no longer line up.

## Hero video and images

- **Hero video** (`src/assets/video/hero.mp4`, about 450 KB): two free Pexels clips, code on a screen (development) crossfading into an architect at a drawing desk (design), cut to a 10-second loop at 1280×720 with no sound. `hero-poster.jpg` shows until it plays.
- The video starts loading once the page has loaded (1.5 s at the latest), so it never delays the first paint. If a phone blocks autoplay (for example iPhone Low Power Mode), it starts on the visitor's first tap or scroll. A pause button sits in the bottom-right corner of the hero.
- **3D service and sample project images** are Pexels stock photos in `src/assets/projects/sample-*` and `src/assets/projects/stock`, resized to 1200px and saved as WebP.
- **Website mock-ups** of this site are real screenshots framed with `tools/visuals/mockups.py`: `python3 mockups.py <screenshots dir> ../../src/assets/projects/voxjaq-website`.

To use your own footage, replace `hero.mp4` (H.264, about 10 s, under 1.5 MB, no audio) and `hero-poster.jpg`.

## Environment variables

None of these are secrets. They are public identifiers that are embedded in the browser bundle by design. Set them in your host's dashboard for production builds.

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Production URL, e.g. `https://www.example.com`. **Required for launch**: used for canonical URLs, sitemap, Open Graph and structured data. |
| `VITE_FORMSPREE_FORM_ID` | Optional override of the Formspree form ID. The live ID `mbgyzevn` is the default. |
| `VITE_GTM_ID` | Tag Manager container. Default `GTM-5Q3Z2CRL`; set to an empty value to turn analytics and the consent banner off. |
| `VITE_GA_MEASUREMENT_ID` | Optional GA4 ID (`G-…`) loaded directly, only used when `VITE_GTM_ID` is empty. |
| `VITE_GSC_VERIFICATION` | Optional Search Console HTML-tag verification code. |
| `BASE_PATH` | Build-time only. Serve from a subpath, e.g. `/voxjaq-public/`. Set automatically by the GitHub Pages workflow. |

## Contact form

The form posts to [Formspree](https://formspree.io) (free tier: 50 submissions/month).

1. Create a Formspree account using the business email address, then create a form.
2. Copy the form ID (the part after `/f/`) into `VITE_FORMSPREE_FORM_ID`.
3. In Formspree settings, restrict the form to your domain and keep spam filtering enabled.

Spam protection: a hidden honeypot field, a minimum fill time (bots that submit instantly are silently dropped), and Formspree's server-side filtering. Inputs are validated, trimmed, stripped of control characters and length-limited before sending.

Visitors must tick a consent box (linked to the Privacy notice) before sending. A half-filled form is saved in the visitor's own browser and restored if they leave and come back; the draft is deleted once the enquiry is sent. A second enquiry within a minute is blocked with a friendly message, to stop accidental double sends.

Tested: validation messages, the consent box, draft restore, duplicate blocking, preselecting the service from `/contact?service=…`, a successful submission (payload checked), honeypot blocking, and the server-error message.

## Analytics (Google Tag Manager) and consent

- The site uses Tag Manager container **GTM-5Q3Z2CRL** (default in `src/lib/analytics.js`; `VITE_GTM_ID` overrides it).
- Nothing loads until the visitor clicks **Accept** in the consent banner. Consent Mode v2 keeps ad storage, ad user data and ad personalisation denied. Visitors can change their choice on the Privacy page.
- Site events are pushed to the data layer as custom events: `whatsapp_click`, `email_click`, `cta_click`, `form_start`, `generate_lead` (successful enquiry) and `share`, with a `location`, `service` or `method` parameter.

**Set up GA4 inside Tag Manager (tagmanager.google.com):**
1. In Google Analytics, create a GA4 property and a web data stream for the site. Copy the measurement ID (`G-…`). In the stream's **Enhanced measurement** settings, keep **Page views → Page changes based on browser history events** on, so page changes inside the site are counted.
2. In Tag Manager: **Tags → New → Google Tag**, tag ID = the `G-…` ID, trigger **Initialization – All Pages**.
3. **Tags → New → Google Analytics: GA4 Event**, measurement ID = the same `G-…`, event name `{{Event}}`. Trigger: **Custom Event**, event name `whatsapp_click|email_click|cta_click|form_start|generate_lead|share` with **Use regex matching** ticked. Under **Event parameters** add `location`, `service` and `method` as Data Layer Variables.
4. **Submit → Publish** the container.
5. In GA4, mark `generate_lead` and `whatsapp_click` as **key events**.

The site's Content Security Policy allows Google Tag Manager and Google Analytics only. Other tags added in Tag Manager (for example Facebook or Hotjar) are blocked until their domains are added to the CSP in `index.html` and `public/_headers`.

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
| Node version | 22 (set in `.node-version`) |
| Environment variables | as above |

`index.html` also carries a Content Security Policy meta tag, so the core policy applies on any host. `public/_headers` sets the full security headers (CSP, HSTS, nosniff, frame protection) and long-term caching for hashed assets on both platforms. Both platforms serve `404.html` for unknown paths automatically.

### Cloudflare Workers (static assets)

If the project was created under **Workers** (its deploy command is `npx wrangler deploy`), `wrangler.jsonc` in the repository tells Wrangler to upload `dist/` as static assets. It serves `404.html` for unknown paths and honours `_headers`. Without the file, Wrangler's auto-setup adds a Vite plugin that breaks the prerender step. Set `VITE_SITE_URL` under **Settings → Build → Variables and secrets** (build variables, not runtime ones), using the `https://….workers.dev` address or your custom domain.

### Cloudflare Pages (recommended)

1. Sign in at dash.cloudflare.com, then go to **Workers & Pages → Create → Pages → Connect to Git**.
2. Authorise GitHub and choose `voxjaq-studio/voxjaq-public`.
3. Project name: `voxjaq` (the site becomes `https://voxjaq.pages.dev`; if the name is taken, Cloudflare adds a suffix — use whatever address it shows).
4. Production branch: `main`. Framework preset: **None**. Build command: `npm run build`. Build output directory: `dist`. Root directory: leave empty.
5. Under **Environment variables (Production)** add `VITE_SITE_URL` = the exact address from step 3, with `https://` and no trailing slash, e.g. `https://voxjaq.pages.dev`. Leave `BASE_PATH` unset.
6. **Save and Deploy.** Every push to `main` then redeploys automatically, and other branches get preview links.
7. Custom domain later: **Custom domains → Set up a domain**, then change `VITE_SITE_URL` to it and choose **Retry deployment**.

After moving, add the new address to Formspree's allowed domains (if used) and Google Search Console. The GitHub Pages copy can stay as a backup; its canonical tags point to its own address, so set `VITE_SITE_URL` on both to the main address if you keep both live.

### Live site: Cloudflare

The site is live at **https://voxjaq-public.voxjaq.workers.dev** (Cloudflare Workers, built from `main` on every push). That address is the default `site.url` in `src/data/site.js`, used for canonical links, the sitemap and structured data. When a custom domain is connected, set `VITE_SITE_URL` in Cloudflare's build variables (or change the default) and redeploy.

### GitHub Pages (redirect only)

`.github/workflows/deploy-pages.yml` no longer publishes a copy of the site. On every push to `main` it publishes a small page (`scripts/gh-pages-redirect.js`) that sends any `voxjaq-studio.github.io/voxjaq-public/...` link to the same page on Cloudflare. Search engines are told not to index it, so only one copy of the site exists.

### Branches

- `main` → production deployment.
- `develop` → preview deployment for testing before merging to `main`.
- Feature work goes on short-lived branches merged into `develop`.

### Rollback and monitoring

- **Rollback:** `git revert <commit>` on `main` and push; the workflow redeploys the previous state within a few minutes. On GitHub Pages you can also open an earlier successful run in **Actions** and choose **Re-run all jobs**. Netlify and Cloudflare Pages have one-click rollback in their dashboards.
- **Monitoring:** GitHub emails the repository owner when a deploy workflow fails. For uptime, add the site to a free monitor (for example UptimeRobot or Better Stack) with email alerts.
- After each deploy, open the live site and check: the home page, one project page, the menu, and a test enquiry.

## Licences and credits

- Fonts: Sora and Inter, both under the SIL Open Font License, self-hosted via Fontsource.
- Hero video and the sample/3D service photos: free stock from Pexels under the [Pexels licence](https://www.pexels.com/license/) (free for commercial use, no attribution required). They are placeholders and are labelled as such on the site.
- Website mock-ups are screenshots of this site.
- Dependencies are MIT-licensed (React, React Router, Vite).

## Quality checks (last run)

- Checklist audit (UX, UI, pre-deployment, features/compliance, security): keyboard focus stays inside the open menu, Escape closes it; back-to-top button; image loading placeholders; FAQ search with an empty state; share and copy-link on project pages; Terms page and footer legal links; consent, draft and duplicate protection on the form; CSP verified with the video, fonts and form working; no overflow at 320px; `npm audit` reports 0 vulnerabilities; no secrets in the repository history or build output.

- Layouts tested at 375, 768, 1280 and 1920px: no horizontal overflow, no console or hydration errors.
- Lighthouse (mobile, simulated slow 4G): Performance 92–97, Accessibility 100, Best Practices 100, SEO 100 on all pages; first content at 1.4 s; CLS 0. Content is visible even before JavaScript loads.
- Brand emerald `#008F5A` is used for large type, rules and graphics. Small text and button fills use `#007F4F`, a slightly deeper shade that meets WCAG AA contrast.

## Information still needed before launch

- [x] **Hosting**: Cloudflare, https://voxjaq-public.voxjaq.workers.dev
- [ ] **Custom domain** (optional) → connect in Cloudflare, then set `VITE_SITE_URL`
- [x] **Business email address** → `src/data/site.js`
- [x] **WhatsApp number** → `src/data/site.js`
- [ ] **Social media links**, if any → `src/data/site.js`
- [x] **Formspree form ID** (`mbgyzevn`, default in `src/components/ContactForm.jsx`)
- [x] **Google Tag Manager**: GTM-5Q3Z2CRL (configure GA4 inside the container, see Analytics)
- [ ] **Portfolio projects and 3D imagery**: your own renders or client work to replace the stock-photo sample entries
- [ ] **Approved vision and mission wording**: current text in `src/pages/About.jsx` is a draft based on the value proposition
- [ ] **Privacy notice and Terms review**: `src/pages/Privacy.jsx` and `src/pages/Terms.jsx` are plain-language starting points, not legal advice. Confirm the commitments they make: enquiries deleted within 12 months, and requests answered within 30 days
- [ ] **OG image**: `public/og-image.jpg` is the logo on off-white; replace it with a designed 1200×630 image if desired
