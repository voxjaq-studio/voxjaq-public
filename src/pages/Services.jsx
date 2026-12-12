import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import Button from '../components/Button.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { serviceImages, serviceGalleries } from '../data/media.js';
import { services, faqs } from '../data/services.js';
import { projects } from '../data/projects.js';
import { trackEvent } from '../lib/analytics.js';
import styles from './Services.module.css';

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Web development and 3D architectural visualisation."
        lead="Two distinct services with one shared standard: clear thinking, careful execution and work you can rely on."
      >
        <nav aria-label="Services on this page" className={styles.jump}>
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              <span>{s.number}</span>
              {s.name}
            </a>
          ))}
        </nav>
      </PageHeader>

      {services.map((s, i) => {
        const img = serviceImages[s.id];
        const related = projects.filter((p) => p.service === s.id && p.cover).slice(0, 3);
        const extra = serviceGalleries[s.id] || [];
        return (
          <section
            key={s.id}
            id={s.id}
            className={`section ${i % 2 ? 'section--white' : ''} ${i ? 'rule-top' : ''}`}
            aria-labelledby={`${s.id}-title`}
          >
            <div className="container">
              <div className={styles.top}>
                <div className={styles.intro} data-reveal>
                  <p className={styles.number}>{s.number}</p>
                  <h2 id={`${s.id}-title`}>{s.name}</h2>
                  <p className={styles.overview}>{s.overview}</p>
                  <Button
                    to={`/contact?service=${s.id}`}
                    arrow
                    onClick={() => trackEvent('cta_click', { location: `services_${s.id}` })}
                  >
                    {s.cta}
                  </Button>
                </div>
                <figure className={styles.figure} data-reveal>
                  <img src={img.src} alt={img.alt} loading={i ? 'lazy' : undefined} decoding="async" />
                </figure>
              </div>

              <div className={styles.columns}>
                <div data-reveal>
                  <h3 className={styles.colTitle}>What it involves</h3>
                  <ul className="check-list">
                    {s.offerings.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
                <div data-reveal>
                  <h3 className={styles.colTitle}>Problems it solves</h3>
                  <ul className="check-list">
                    {s.problems.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
                <div data-reveal>
                  <h3 className={styles.colTitle}>Key deliverables</h3>
                  <ul className="check-list">
                    {s.deliverables.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {extra.length > 0 && (
                <div className={styles.strip} data-reveal>
                  {extra.map((g) => (
                    <img key={g.src} src={g.src} alt={g.alt} loading="lazy" decoding="async" />
                  ))}
                </div>
              )}

              {related.length > 0 && (
                <div className={styles.examples}>
                  <h3 className={styles.colTitle}>Related work</h3>
                  <div className={styles.exampleGrid}>
                    {related.map((p) => (
                      <Link key={p.slug} to={`/portfolio/${p.slug}`} className={styles.example}>
                        <img src={p.cover.src} alt={p.cover.alt} loading="lazy" decoding="async" />
                        <span>{p.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      })}

      <section className="section rule-top" aria-labelledby="faq-title">
        <div className={`container ${styles.faqWrap}`}>
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title" style={{ marginTop: 'var(--s-4)', fontSize: 'var(--fs-xl)' }}>
              Common questions
            </h2>
          </div>
          <div className={styles.faq}>
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>
                  <h3>{f.q}</h3>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand location="services_cta" />
    </>
  );
}
