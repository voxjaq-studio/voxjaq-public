import PageHeader from '../components/PageHeader.jsx';
import Button from '../components/Button.jsx';
import { site } from '../data/site.js';
import { analyticsEnabled, setConsent } from '../lib/analytics.js';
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
          {analyticsEnabled && (
            <div className={styles.actions}>
              <Button variant="outline" onClick={() => setConsent('denied')}>
                Turn analytics off
              </Button>
              <Button variant="dark" onClick={() => setConsent('granted')}>
                Allow analytics
              </Button>
            </div>
          )}

          <h2>WhatsApp and email</h2>
          <p>
            If you contact us by WhatsApp or email, your message is handled by those services under their own privacy
            policies.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us to access, correct or delete the personal information you have sent us. Contact us through
            the {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : 'contact page'}.
          </p>
        </div>
      </section>
    </>
  );
}
