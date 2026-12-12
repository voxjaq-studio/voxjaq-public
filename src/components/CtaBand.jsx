import Button from './Button.jsx';
import { whatsappLink } from '../data/site.js';
import { trackEvent } from '../lib/analytics.js';
import styles from './CtaBand.module.css';

export default function CtaBand({
  title = 'Have a project in mind?',
  text = 'Tell us what you are planning. We will reply with questions, a proposed approach and a quote.',
  location = 'cta_band',
}) {
  const wa = whatsappLink();
  return (
    <section className={`section--dark ${styles.band}`} aria-labelledby={`${location}-title`}>
      <div className={`container ${styles.inner}`} data-reveal>
        <div>
          <h2 id={`${location}-title`} className={styles.title}>
            {title}
          </h2>
          <p className="lead">{text}</p>
        </div>
        <div className={styles.actions}>
          <Button to="/contact" arrow onClick={() => trackEvent('cta_click', { location })}>
            Start an enquiry
          </Button>
          {wa && (
            <Button href={wa} variant="outlineLight" onClick={() => trackEvent('whatsapp_click', { location })}>
              Chat on WhatsApp
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
