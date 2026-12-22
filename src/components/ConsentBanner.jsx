import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from './Button.jsx';
import { analyticsEnabled, getConsent, setConsent, loadAnalytics } from '../lib/analytics.js';
import styles from './ConsentBanner.module.css';

/** Shown only when analytics is configured and the visitor has not chosen yet. */
export default function ConsentBanner() {
  const [show, setShow] = useState(false);
  const [done, setDone] = useState(null); // 'granted' | 'denied' after a choice

  useEffect(() => {
    if (!analyticsEnabled) return;
    const c = getConsent();
    if (c === 'granted') loadAnalytics();
    else if (c === null) setShow(true);
    const reopen = () => setShow(getConsent() === null);
    window.addEventListener('voxjaq-consent', reopen);
    return () => window.removeEventListener('voxjaq-consent', reopen);
  }, []);

  // Hide the confirmation after a few seconds.
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(null), 6000);
    return () => clearTimeout(t);
  }, [done]);

  const choose = (value) => {
    setConsent(value);
    setShow(false);
    setDone(value);
  };

  if (done) {
    const ok = done === 'granted';
    return (
      <div className={`${styles.banner} ${styles.toast}`} role="status" aria-live="polite" data-state={done}>
        <span className={styles.icon} aria-hidden="true">
          {ok ? (
            <svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
          )}
        </span>
        <p>
          <strong>{ok ? 'Analytics accepted.' : 'Analytics declined.'}</strong>{' '}
          {ok ? 'Thank you, this helps us improve the site.' : 'No analytics cookies will be used.'}{' '}
          You can change this any time in the <Link to="/privacy">privacy notice</Link>.
        </p>
        <button type="button" className={styles.close} onClick={() => setDone(null)} aria-label="Dismiss">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
      </div>
    );
  }

  if (!show) return null;

  return (
    <div className={styles.banner} role="region" aria-label="Cookie consent">
      <p>
        We use Google Analytics cookies to understand how visitors use this site, only with your permission.{' '}
        <Link to="/privacy">Privacy notice</Link>
      </p>
      <div className={styles.actions}>
        <Button variant="outline" onClick={() => choose('denied')}>
          Decline
        </Button>
        <Button variant="dark" onClick={() => choose('granted')}>
          Accept
        </Button>
      </div>
    </div>
  );
}
