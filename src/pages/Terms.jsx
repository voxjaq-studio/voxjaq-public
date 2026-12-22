import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { site } from '../data/site.js';
import styles from './Privacy.module.css';

/*
 * NOTE FOR REVIEW: plain-language website terms, not legal advice.
 * Project work is governed by the written quote/agreement for each project.
 * Have these reviewed (Ghana law, and any client jurisdictions) before relying on them.
 */
export default function Terms() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms of use." lead="The rules for using this website." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className={`container ${styles.prose}`}>
          <h2>About these terms</h2>
          <p>
            These terms apply to your use of the {site.name} website. By using the site you agree to them. They do not
            cover project work: each project is governed by the written quote and agreement we send you before work
            begins.
          </p>

          <h2>Information on this site</h2>
          <p>
            We aim to keep the information on this site accurate and up to date, but it is provided for general
            information only. Service descriptions are not an offer, and prices are confirmed only in a written quote.
          </p>

          <h2>Portfolio and sample imagery</h2>
          <p>
            Projects are labelled as VOXJAQ, client, in-house or sample imagery. Sample entries use free stock photography from
            Pexels as placeholders. They are not VOXJAQ projects and do not represent work carried out by VOXJAQ.
          </p>

          <h2>Intellectual property</h2>
          <p>
            The content of this site, including text, images, video and the {site.name} name and logo, belongs
            to {site.name} unless stated otherwise. Stock photography and footage from Pexels is used under the Pexels
            licence. You may share links to the site, but you may not copy or reuse its
            content without permission. Ownership of work created for clients is set out in each project agreement.
          </p>

          <h2>Enquiries</h2>
          <p>
            Sending an enquiry does not create a contract or commit either of us to a project. How we handle your
            details is explained in the <Link to="/privacy">privacy notice</Link>.
          </p>

          <h2>Links to other sites</h2>
          <p>
            Links to other websites, such as live client sites or WhatsApp, are provided for convenience. We are not
            responsible for their content or privacy practices.
          </p>

          <h2>Liability</h2>
          <p>
            We are not liable for any loss arising from use of this website, to the extent permitted by law. Nothing in
            these terms limits rights you have that cannot be limited by law.
          </p>

          <h2>Changes</h2>
          <p>We may update these terms from time to time. The current version is always the one on this page.</p>
        </div>
      </section>
    </>
  );
}
