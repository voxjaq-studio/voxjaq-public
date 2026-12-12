import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { navItems, whatsappLink } from '../data/site.js';
import { trackEvent } from '../lib/analytics.js';
import styles from './FluidMenu.module.css';

/**
 * Liquid menu: a round hamburger button that pours out one separate pill per
 * page. Two identical layers are stacked: the back layer holds the coloured
 * shapes and runs through an SVG "goo" filter, so the pills merge and split
 * like liquid as they move; the front layer holds the crisp, clickable text.
 * Closes on Escape, backdrop click or navigation.
 */
export default function FluidMenu({ tone = 'dark' }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const triggerRef = useRef(null);
  const firstLinkRef = useRef(null);
  const wa = whatsappLink();

  const items = navItems.map((n) => ({ ...n, active: n.to === '/' ? pathname === '/' : pathname.startsWith(n.to) }));
  if (wa) items.push({ href: wa, label: 'WhatsApp', active: false });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    // Keep keyboard and screen-reader focus inside the menu while it is open.
    const header = document.querySelector('header');
    const behind = [
      ...[...(header?.parentElement?.children || [])].filter((el) => el !== header),
      header?.querySelector('a'),
    ].filter(Boolean);
    behind.forEach((el) => (el.inert = true));
    const id = setTimeout(() => firstLinkRef.current?.focus({ preventScroll: true }), 200);
    return () => {
      clearTimeout(id);
      document.removeEventListener('keydown', onKey);
      behind.forEach((el) => (el.inert = false));
    };
  }, [open]);

  return (
    <div className={styles.root} data-open={open} data-tone={tone}>
      <svg className={styles.defs} aria-hidden="true" focusable="false">
        <filter id="menu-goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
          <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </svg>

      <div className={styles.scrim} onClick={() => setOpen(false)} aria-hidden="true" />

      {/* Back layer: liquid shapes (decorative) */}
      <div className={`${styles.stack} ${styles.goo}`} aria-hidden="true">
        <span className={styles.blobTrigger} />
        {items.map((item, i) => (
          <span key={item.label} className={styles.blob} data-active={item.active} style={{ '--i': i }}>
            {item.label}
          </span>
        ))}
      </div>

      {/* Front layer: text and links */}
      <nav id="site-menu" className={styles.stack} aria-label="Main" aria-hidden={!open}>
        <ul className={styles.list}>
          {items.map((item, i) => {
            const common = {
              className: styles.link,
              style: { '--i': i },
              tabIndex: open ? 0 : -1,
              ref: i === 0 ? firstLinkRef : undefined,
              'data-active': item.active,
            };
            return (
              <li key={item.label}>
                {item.to ? (
                  <NavLink to={item.to} end={item.to === '/'} {...common}>
                    {item.label}
                  </NavLink>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: 'menu' })}
                    {...common}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={styles.icon} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>
    </div>
  );
}
