import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from './Button.jsx';
import { analyticsEnabled, getConsent, setConsent, loadAnalytics } from '../lib/analytics.js';
import styles from './ConsentBanner.module.css';

/** Shown only when analytics is configured and the visitor has not chosen yet. */
export default function ConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!analyticsEnabled) return;
    const c = getConsent();
    if (c === 'granted') loadAnalytics();
    else if (c === null) setShow(true);
    const reopen = () => setShow(getConsent() === null);
    window.addEventListener('voxjaq-consent', reopen);
    return () => window.removeEventListener('voxjaq-consent', reopen);
  }, []);

  if (!show) return null;

  const choose = (value) => {
    setConsent(value);
    setShow(false);
  };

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
