import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import CtaBand from '../components/CtaBand.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { PlanTo3D, ResponsiveLayout } from '../components/Visuals.jsx';
import { site } from '../data/site.js';
import { services, process } from '../data/services.js';
import { projects } from '../data/projects.js';
import { trackEvent } from '../lib/analytics.js';
import styles from './Home.module.css';

const reasons = [
  {
    title: 'Clear communication',
    text: 'Plain explanations, agreed scope and regular updates. You always know what is being done and why.',
  },
  {
    title: 'Practical solutions',
    text: 'We focus on what your project actually needs, not on features or effects that add cost without value.',
  },
  {
    title: 'Attention to detail',
    text: 'From clean, responsive code to accurate 3D models, the quality of the details is what makes work feel professional.',
  },
  {
    title: 'Founder-led',
    text: 'You work directly with the person designing and building your project, from the first conversation to delivery.',
  },
];

export default function Home() {
  const featured = projects.slice(0, 3);
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <p className="eyebrow">{site.tagline}</p>
            <h1 className={styles.heroTitle}>
              Websites and 3D architectural visuals, <span>built to move ideas forward.</span>
            </h1>
            <p className={styles.heroLead}>
              VOXJAQ is a digital design and technology studio. We build professional websites for businesses and
              organisations, and turn architectural drawings into 3D models and visualisations.
            </p>
            <div className={styles.heroActions}>
              <Button to="/contact" arrow onClick={() => trackEvent('cta_click', { location: 'hero' })}>
                Start a project
              </Button>
              <Button to="/services" variant="outline">
                Explore services
              </Button>
            </div>
          </div>
          <div className={styles.heroVisual} aria-hidden="false">
            <PlanTo3D className={styles.heroSvg} />
            <p className={styles.caption}>
              <span>2D plan</span>
              <span aria-hidden="true">→</span>
              <span>3D model</span>
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section">
        <div className={`container ${styles.intro}`} data-reveal>
          <p className="eyebrow">About VOXJAQ</p>
          <p className={styles.introText}>
            {site.valueProposition} We combine design thinking with modern web development and 3D technologies to give
            businesses, architects and property professionals work they can present with confidence.
          </p>
          <Link to="/about" className={styles.textLink}>
            More about our approach
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="section section--white rule-top" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow">Services</p>
              <h2 id="services-title" style={{ marginTop: 'var(--s-4)' }}>
                Two focused services, done properly.
              </h2>
            </div>
            <p className="lead">
              We concentrate on two disciplines so that each project gets real depth of expertise rather than a long
              list of loosely related offers.
            </p>
          </div>

          <div className={styles.services}>
            {services.map((s, i) => (
              <article key={s.id} className={styles.service} data-reveal>
                <div className={styles.serviceVisual}>
                  {i === 0 ? <ResponsiveLayout /> : <PlanTo3D />}
                </div>
                <div className={styles.serviceBody}>
                  <span className={styles.serviceNo}>{s.number}</span>
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                  <ul className="check-list">
                    {s.offerings.slice(0, 4).map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                  <Link to={`/services#${s.id}`} className={styles.textLink}>
                    {s.name} details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio preview: only shown once real projects exist */}
      {featured.length > 0 && (
        <section className="section" aria-labelledby="work-title">
          <div className="container">
            <div className="section-head section-head--split">
              <div>
                <p className="eyebrow">Selected work</p>
                <h2 id="work-title" style={{ marginTop: 'var(--s-4)' }}>
                  Recent projects
                </h2>
              </div>
              <Button to="/portfolio" variant="outline" arrow>
                View portfolio
              </Button>
            </div>
            <div className={styles.projects}>
              {featured.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why VOXJAQ */}
      <section className="section rule-top" aria-labelledby="why-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Why VOXJAQ</p>
            <h2 id="why-title">A studio that treats your project as its own.</h2>
          </div>
          <div className={styles.reasons}>
            {reasons.map((r, i) => (
              <div key={r.title} className={styles.reason} data-reveal>
                <span className={styles.reasonNo}>0{i + 1}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section section--white rule-top" aria-labelledby="process-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow">How we work</p>
              <h2 id="process-title" style={{ marginTop: 'var(--s-4)' }}>
                A simple, transparent process.
              </h2>
            </div>
            <p className="lead">The same four stages apply whether we are building a website or a 3D visualisation.</p>
          </div>
          <ol className={styles.process}>
            {process.map((p) => (
              <li key={p.step} data-reveal>
                <span className={styles.step}>{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand location="home_cta" />
    </>
  );
}
