import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { navItems, whatsappLink, site } from '../data/site.js';
import { trackEvent } from '../lib/analytics.js';
import styles from './FluidMenu.module.css';

/** Name of the current page, shown on the menu trigger. */
function currentLabel(pathname) {
  const match = navItems
    .filter((n) => (n.to === '/' ? pathname === '/' : pathname.startsWith(n.to)))
    .sort((a, b) => b.to.length - a.to.length)[0];
  return match?.label || 'Menu';
}

/**
 * Fluid menu: a pill showing the current page that expands from the
 * button into a full panel (clip-path circle), with page names sliding up
 * in sequence. Closes on Escape, backdrop click or navigation.
 */
export default function FluidMenu({ tone = 'dark' }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const triggerRef = useRef(null);
  const firstLinkRef = useRef(null);
  const wa = whatsappLink();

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
    document.documentElement.style.overflow = 'hidden';
    // Keep keyboard and screen-reader focus inside the menu while it is open.
    const header = document.querySelector('header');
    const behind = [
      ...[...(header?.parentElement?.children || [])].filter((el) => el !== header),
      header?.querySelector('a'),
    ].filter(Boolean);
    behind.forEach((el) => (el.inert = true));
    const id = setTimeout(() => firstLinkRef.current?.focus({ preventScroll: true }), 250);
    return () => {
      clearTimeout(id);
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      behind.forEach((el) => (el.inert = false));
    };
  }, [open]);

  return (
    <div className={styles.root} data-open={open} data-tone={tone}>
      <div className={styles.scrim} onClick={() => setOpen(false)} aria-hidden="true" />

      <div id="site-menu" className={styles.panel} aria-hidden={!open}>
        <nav aria-label="Main">
          <ol className={styles.list}>
            {navItems.map((item, i) => (
              <li key={item.to} style={{ '--i': i }}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  ref={i === 0 ? firstLinkRef : undefined}
                  tabIndex={open ? 0 : -1}
                  className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                >
                  <span className={styles.num}>0{i + 1}</span>
                  <span className={styles.mask}>
                    <span className={styles.label}>{item.label}</span>
                  </span>
                </NavLink>
              </li>
            ))}
          </ol>
        </nav>
        <div className={styles.foot} style={{ '--i': navItems.length }}>
          <p className={styles.tag}>{site.tagline}</p>
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              onClick={() => trackEvent('whatsapp_click', { location: 'menu' })}
            >
              WhatsApp
            </a>
          )}
          {site.email && (
            <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}>
              {site.email}
            </a>
          )}
        </div>
      </div>

      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className={styles.current}>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.currentText}>{open ? 'Close' : currentLabel(pathname)}</span>
        </span>
        <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
        <span className={styles.icon} aria-hidden="true">
          <i />
          <i />
        </span>
      </button>
    </div>
  );
}
