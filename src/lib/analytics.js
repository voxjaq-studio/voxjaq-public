/*
 * Google Tag Manager (and optionally Google Analytics 4 directly), loaded
 * only after the visitor accepts analytics cookies in the consent banner.
 * Until then nothing is sent to Google and events are dropped.
 *
 *   VITE_GTM_ID            Tag Manager container, default GTM-5Q3Z2CRL
 *   VITE_GA_MEASUREMENT_ID optional GA4 ID (G-…) loaded without Tag Manager
 *
 * With Tag Manager, configure GA4 inside the container (see README).
 * Page views on client-side navigation are picked up by GA4's enhanced
 * measurement ("page changes based on browser history events").
 */

const GTM_ID = import.meta.env.VITE_GTM_ID ?? 'GTM-5Q3Z2CRL';
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';
const STORAGE_KEY = 'voxjaq-consent';

let loaded = false;

export const analyticsEnabled = Boolean(GTM_ID || GA_ID);

export function getConsent() {
  try {
    return localStorage.getItem(STORAGE_KEY); // 'granted' | 'denied' | null
  } catch {
    return null;
  }
}

export function setConsent(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    /* storage unavailable: treat as session-only choice */
  }
  if (value === 'granted') loadAnalytics();
  else if (loaded) {
    window.gtag('consent', 'update', { analytics_storage: 'denied' });
  }
  window.dispatchEvent(new Event('voxjaq-consent'));
}

function addScript(src) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

export function loadAnalytics() {
  if (!analyticsEnabled || loaded || typeof window === 'undefined') return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  // Consent Mode v2: analytics allowed (the visitor accepted), ads never.
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  window.gtag('js', new Date());

  if (GTM_ID) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    addScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`);
  } else {
    // Page views are sent manually on route change (see trackPageView).
    window.gtag('config', GA_ID, { send_page_view: false });
    addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`);
  }
}

export function trackPageView(path) {
  if (!loaded || GTM_ID) return; // Tag Manager: GA4 tracks history changes itself
  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

/**
 * Track a named event. Used for:
 *   whatsapp_click   – any WhatsApp link (param: location)
 *   email_click      – mailto links (param: location)
 *   generate_lead    – successful contact form submission (param: service)
 *   form_start       – first interaction with the contact form
 *   cta_click        – primary enquiry buttons (param: location)
 *   share            – share buttons on project pages (param: method)
 * With Tag Manager these arrive as custom events of the same name.
 */
export function trackEvent(name, params = {}) {
  if (!loaded) return;
  if (GTM_ID) window.dataLayer.push({ event: name, ...params });
  else window.gtag('event', name, params);
}
