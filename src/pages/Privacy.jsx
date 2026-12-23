import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import Button from '../components/Button.jsx';
import { site } from '../data/site.js';
import { analyticsEnabled, getConsent, setConsent } from '../lib/analytics.js';
import styles from './Privacy.module.css';

/*
 * NOTE FOR REVIEW: a plain-language starting point, not legal advice.
 * Have it reviewed against Ghana's Data Protection Act, 2012 (Act 843) and,
 * for EU/UK visitors, GDPR, before launch.
 */
export default function Privacy() {
  return (
    <>
      <PageHeader eyebrow="Privacy" title="Privacy notice." lead="How this website handles your information." />
      <section className="section">
        <div className={`container ${styles.prose}`}>
          <h2>Enquiries</h2>
          <p>
            When you send an enquiry, we receive the details you enter in the form: your name, email address, phone or
            WhatsApp number, the service you are interested in, your project description and, if you choose to share
            them, your budget and timeline. We use this information only to respond to your enquiry and discuss your
            project. We do not sell it or share it for marketing.
          </p>
          <p>
            Form submissions are delivered to us through Formspree, a third-party form-processing service, which stores
            submissions on our behalf.
          </p>

          <h2>Analytics</h2>
          <p>
            If you agree, we use Google Analytics to understand how visitors find and use this site, such as which pages
            are viewed and which device types are used. Analytics cookies are set only after you accept them, and you
            can change your choice at any time.
          </p>
          {analyticsEnabled && <AnalyticsChoice />}

          <h2 id="cookies">Cookies and browser storage</h2>
          <p>This site does not use advertising cookies. It stores a small amount of information in your browser:</p>
          <ul className={styles.list}>
            <li>
              <strong>voxjaq-consent</strong> (local storage): remembers whether you accepted or declined analytics, so
              we do not ask again.
            </li>
            <li>
              <strong>voxjaq-enquiry-draft</strong> (local storage): keeps what you type in the enquiry form, only on
              this device, so it is not lost if the page reloads. It is deleted when your enquiry is sent or when you
              choose “Clear form”.
            </li>
            <li>
              <strong>voxjaq-enquiry-sent</strong> (local storage): the time of your last enquiry, used to prevent
              accidental duplicate submissions.
            </li>
            <li>
              <strong>Google Analytics cookies</strong> (<code>_ga</code>, <code>_ga_*</code>): set only if analytics
              is enabled on this site and you accept it. They expire after up to two years.
            </li>
          </ul>
          <p>You can clear all of these at any time through your browser settings.</p>

          <h2>WhatsApp and email</h2>
          <p>
            If you contact us by WhatsApp or email, your message is handled by those services under their own privacy
            policies.
          </p>

          <h2>How long we keep enquiries</h2>
          <p>
            We keep enquiry details only as long as needed to respond and, if we work together, to manage the project.
            Enquiries that do not lead to a project are deleted within 12 months.
          </p>

          <h2 id="your-rights">Your rights and deleting your data</h2>
          <p>
            You can ask us to access, correct or delete the personal information you have sent us, at any time and
            free of charge. To make a request, {site.email ? <>email <a href={`mailto:${site.email}`}>{site.email}</a></> : <>send a message through the <Link to="/contact">contact page</Link></>}{' '}
            with “Data request” in your message. We will confirm and complete the request within 30 days.
          </p>
          <p>
            We collect only what we need to respond to an enquiry. This site is intended for businesses and adults and
            is not directed at children.
          </p>
        </div>
      </section>
    </>
  );
}

/** Shows the visitor's current analytics choice and lets them change it. */
function AnalyticsChoice() {
  // Read the stored choice only in the browser, after hydration, so the
  // prerendered HTML matches the first render.
  const [choice, setChoice] = useState(null);

  useEffect(() => {
    const update = () => setChoice(getConsent());
    update();
    window.addEventListener('voxjaq-consent', update);
    return () => window.removeEventListener('voxjaq-consent', update);
  }, []);

  const choose = (value) => setConsent(value);

  const status =
    choice === 'granted'
      ? { tone: 'on', text: 'Analytics is on. Visits to this site are counted, and you can turn this off at any time.' }
      : choice === 'denied'
        ? { tone: 'off', text: 'Analytics is off. No analytics cookies are set, and visits are not counted.' }
        : { tone: 'none', text: 'You have not chosen yet. Analytics stays off until you allow it.' };

  return (
    <>
      <div className={styles.actions}>
        <Button variant="outline" aria-pressed={choice === 'denied'} onClick={() => choose('denied')}>
          Turn analytics off
        </Button>
        <Button variant="dark" aria-pressed={choice === 'granted'} onClick={() => choose('granted')}>
          Allow analytics
        </Button>
      </div>
      <p className={styles.status} data-tone={status.tone} role="status" aria-live="polite">
        {status.text}
      </p>
    </>
  );
}
