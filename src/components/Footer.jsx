import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import { site, navItems, whatsappLink } from '../data/site.js';
import { services } from '../data/services.js';
import { trackEvent } from '../lib/analytics.js';
import styles from './Footer.module.css';

export default function Footer() {
  const wa = whatsappLink();
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo tone="light" height={40} />
          <p className={styles.tagline}>{site.tagline}</p>
          <p className={styles.summary}>{site.summary}</p>
        </div>

        <nav aria-label="Footer" className={styles.col}>
          <h2 className={styles.heading}>Company</h2>
          <ul>
            {navItems.map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <h2 className={styles.heading}>Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/services#${s.id}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h2 className={styles.heading}>Get in touch</h2>
          <ul>
            <li>
              <Link to="/contact">Send an enquiry</Link>
            </li>
            {wa && (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}>
                  WhatsApp
                </a>
              </li>
            )}
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} onClick={() => trackEvent('email_click', { location: 'footer' })}>
                  {site.email}
                </a>
              </li>
            )}
            {site.social.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <p className={styles.legal}>
          <Link to="/privacy">Privacy</Link>
          <Link to="/privacy#cookies">Cookies</Link>
          <Link to="/terms">Terms</Link>
        </p>
      </div>
    </footer>
  );
}
