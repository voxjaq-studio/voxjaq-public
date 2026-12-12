import PageHeader from '../components/PageHeader.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { site, whatsappLink } from '../data/site.js';
import { trackEvent } from '../lib/analytics.js';
import styles from './Contact.module.css';

const steps = [
  'Tell us about your project using the form. The more context you share, the more useful our reply will be.',
  'We review your enquiry and reply with any questions and suggested next steps.',
  'Once the scope is clear, you receive a quote and timeline before any work begins.',
];

export default function Contact() {
  const wa = whatsappLink();
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Start a project."
        lead="Whether you need a website or 3D visuals of an architectural project, send us a short description and we will reply with next steps."
      />

      <section className="section">
        <div className={`container ${styles.layout}`}>
          <div className={styles.formCol}>
            <h2 className={styles.h2}>Send an enquiry</h2>
            <ContactForm />
          </div>

          <aside className={styles.aside} aria-label="Other ways to contact us">
            <div className={styles.block}>
              <h2 className={styles.h3}>What happens next</h2>
              <ol className={styles.steps}>
                {steps.map((s, i) => (
                  <li key={i}>
                    <span>0{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>

            {(wa || site.email || site.social.length > 0) && (
              <div className={styles.block}>
                <h2 className={styles.h3}>Other ways to reach us</h2>
                <ul className={styles.channels}>
                  {wa && (
                    <li>
                      <a
                        href={wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.whatsapp}
                        onClick={() => trackEvent('whatsapp_click', { location: 'contact_page' })}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                          <path
                            fill="currentColor"
                            d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
                          />
                        </svg>
                        Chat on WhatsApp
                      </a>
                    </li>
                  )}
                  {site.email && (
                    <li>
                      <span className={styles.label}>Email</span>
                      <a href={`mailto:${site.email}`} onClick={() => trackEvent('email_click', { location: 'contact_page' })}>
                        {site.email}
                      </a>
                    </li>
                  )}
                  {site.social.length > 0 && (
                    <li>
                      <span className={styles.label}>Social</span>
                      <span className={styles.social}>
                        {site.social.map((s) => (
                          <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
                            {s.label}
                          </a>
                        ))}
                      </span>
                    </li>
                  )}
                </ul>
              </div>
            )}

            <div className={styles.block}>
              <h2 className={styles.h3}>Where we work</h2>
              <p className={styles.muted}>We work with clients in Ghana and internationally.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
