import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Button from '../components/Button.jsx';
import { projects } from '../data/projects.js';
import { services } from '../data/services.js';
import styles from './Portfolio.module.css';

const filters = [{ id: 'all', name: 'All work' }, ...services.map(({ id, name }) => ({ id, name }))];

export default function Portfolio() {
  const [active, setActive] = useState('all');
  const shown = active === 'all' ? projects : projects.filter((p) => p.service === active);
  const hasDemo = projects.some((p) => p.type === 'sample');

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Selected work."
        lead="Websites and 3D architectural visualisation. Every project is labelled, and stock-photo samples are marked clearly."
      />

      <section className={styles.body}>
        <div className="container">
          {projects.length === 0 ? (
            <div className={styles.empty}>
              <h2>Our portfolio is being prepared.</h2>
              <p className="lead">
                Project case studies will be published here shortly. In the meantime, we are happy to share relevant
                examples of our work directly. Get in touch and tell us what you are planning.
              </p>
              <Button to="/contact" arrow>
                Request examples
              </Button>
            </div>
          ) : (
            <>
              <div className={styles.toolbar}>
                <div role="group" aria-label="Filter projects by service" className={styles.filters}>
                  {filters.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={active === f.id}
                      onClick={() => setActive(f.id)}
                      className={styles.filter}
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
                {hasDemo && (
                  <p className={styles.note}>
                    <strong>Sample imagery</strong> entries use stock photography as placeholders until our own
                    visualisation work is published. They are not VOXJAQ projects.
                  </p>
                )}
              </div>
              <p className="visually-hidden" aria-live="polite">
                Showing {shown.length} project{shown.length === 1 ? '' : 's'}
              </p>
              <div className={styles.grid}>
                {shown.map((p, i) => (
                  <ProjectCard key={p.slug} project={p} headingLevel={2} large={i === 0} eager={i === 0} />
                ))}
              </div>
              {shown.length === 0 && <p className={styles.none}>No projects in this category yet.</p>}
            </>
          )}
        </div>
      </section>

      <CtaBand location="portfolio_cta" title="Want results like these for your project?" />
    </>
  );
}
