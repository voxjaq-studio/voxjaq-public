// Runs only for the paths listed in wrangler.jsonc `run_worker_first`.
// Everything else is served straight from the static assets in dist/.
//
// Google Search Console's verification file must be served at its exact
// .html address with a 200. The assets setting `drop-trailing-slash` would
// redirect it to the address without .html, which fails verification.
const GOOGLE_VERIFICATION = 'google0eed93758cbaa2a0.html';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === `/${GOOGLE_VERIFICATION}`) {
      return new Response(`google-site-verification: ${GOOGLE_VERIFICATION}`, {
        headers: { 'content-type': 'text/html; charset=utf-8' },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
