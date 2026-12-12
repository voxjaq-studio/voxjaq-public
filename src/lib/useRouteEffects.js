import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { buildHead, applyHead } from '../seo/head.js';
import { trackPageView } from './analytics.js';

/** Runs on every client-side navigation. */
export function useRouteEffects() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    // The prerendered HTML already has the right head on first load.
    if (!first.current) {
      applyHead(buildHead(pathname));
      if (hash) {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
      } else {
        window.scrollTo(0, 0);
      }
      // Move focus to main content for screen reader users.
      document.getElementById('main')?.focus({ preventScroll: true });
    }
    first.current = false;
    trackPageView(pathname);
  }, [pathname, hash]);

  // Mark images as loaded so their skeleton shimmer stops.
  useEffect(() => {
    const mark = (img) => img.setAttribute('data-loaded', '');
    document.querySelectorAll('main img:not([data-loaded])').forEach((img) => {
      if (img.complete && img.naturalWidth) mark(img);
    });
    const onLoad = (e) => e.target.tagName === 'IMG' && mark(e.target);
    document.addEventListener('load', onLoad, true);
    return () => document.removeEventListener('load', onLoad, true);
  }, [pathname]);

  // Reveal-on-scroll for elements marked with data-reveal.
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
}
