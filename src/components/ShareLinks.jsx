import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '../lib/analytics.js';
import styles from './ShareLinks.module.css';

/**
 * Share the current page: native share sheet where supported (mostly
 * phones), plus copy-link, WhatsApp and LinkedIn. Feedback is immediate.
 */
export default function ShareLinks({ title }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [url, setUrl] = useState('');
  const timer = useRef();

  useEffect(() => {
    setUrl(window.location.href.split('#')[0]);
    setCanShare(typeof navigator.share === 'function');
    return () => clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    // Optimistic: confirm instantly, then write to the clipboard.
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Fallback for browsers without the async clipboard API.
      const t = document.createElement('textarea');
      t.value = url;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    trackEvent('share', { method: 'copy_link' });
  };

  const enc = encodeURIComponent;
  return (
    <div className={styles.share}>
      <span className={styles.label}>Share</span>
      {canShare && (
        <button type="button" onClick={() => navigator.share({ title, url }).catch(() => {})}>
          Share…
        </button>
      )}
      <button type="button" onClick={copy} aria-live="polite">
        {copied ? 'Link copied ✓' : 'Copy link'}
      </button>
      <a href={`https://wa.me/?text=${enc(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`} target="_blank" rel="noopener noreferrer">
        LinkedIn
      </a>
    </div>
  );
}
