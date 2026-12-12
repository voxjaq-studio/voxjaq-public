/*
 * Google Analytics 4, loaded only when:
 *   1. VITE_GA_MEASUREMENT_ID is set, and
 *   2. the visitor has accepted analytics cookies.
 * Until then nothing is sent to Google. Events called before loading are dropped.
 */

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';
const STORAGE_KEY = 'voxjaq-consent';

let loaded = false;

export const analyticsEnabled = Boolean(GA_ID);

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

export function loadAnalytics() {
  if (!GA_ID || loaded || typeof window === 'undefined') return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  window.gtag('js', new Date());
  // Page views are sent manually on route change (see usePageTracking).
  window.gtag('config', GA_ID, { send_page_view: false, anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

export function trackPageView(path) {
  if (!loaded) return;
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
 */
export function trackEvent(name, params = {}) {
  if (!loaded) return;
  window.gtag('event', name, params);
}
