import { Link } from 'react-router-dom';
import Img from '../components/Img.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { projects } from '../data/projects.js';
import { services } from '../data/services.js';
import styles from './Portfolio.module.css';

const [lead, ...others] = projects.filter((p) => p.type !== 'sample');
const samples = projects.filter((p) => p.type === 'sample');

/** Project name on the left, what it is on the right. */
function Caption({ project }) {
  return (
    <div className={styles.caption}>
      <h2>{project.name}</h2>
      <p>
        {project.category}
        {project.year && `, ${project.year}`}
      </p>
    </div>
  );
}

export default function Portfolio() {
  return (
    <>
      <header className={`container ${styles.intro}`}>
        <h1>See it first.</h1>
        <p>Websites and 3D architectural visuals, made in Ghana by VOXJAQ.</p>
      </header>

      <article>
        <Link to={`/portfolio/${lead.slug}`} className={styles.lead}>
          <div className={styles.leadPicture}>
            <Img src={lead.cover.src} alt={lead.cover.alt} sizes="100vw" decoding="async" fetchPriority="high" />
          </div>
          <div className="container">
            <Caption project={lead} />
          </div>
        </Link>
        {lead.gallery?.length > 1 && (
          <div className={`container ${styles.details}`}>
            {lead.gallery.slice(1, 3).map((img) => (
              <div key={img.src} data-reveal>
                <Img src={img.src} alt={img.alt} sizes="(min-width: 48rem) 60vw, 100vw" loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
        )}
      </article>

      <div className={`container ${styles.pair}`}>
        {others.map((p) => (
          <article key={p.slug} data-reveal>
            <Link to={`/portfolio/${p.slug}`} className={styles.project}>
              <div className={styles.picture}>
                <Img src={p.cover.src} alt={p.cover.alt} sizes="(min-width: 48rem) 45vw, 100vw" loading="lazy" decoding="async" />
              </div>
              <Caption project={p} />
            </Link>
          </article>
        ))}
      </div>

      <section className={`container ${styles.services}`} aria-label="What we do">
        {services.map((s) => (
          <div key={s.id} data-reveal>
            <h2>
              <Link to={`/services#${s.id}`}>{s.name}</Link>
            </h2>
            <p>{s.short}</p>
          </div>
        ))}
      </section>

      {samples.length > 0 && (
        <section className={`container ${styles.samples}`} aria-labelledby="samples-title">
          <div className={styles.samplesHead}>
            <h2 id="samples-title">Sample imagery</h2>
            <p>
              Stock photographs, used as placeholders until more of our own visualisation work is published. They are not
              VOXJAQ projects.
            </p>
          </div>
          {samples.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </section>
      )}

      <CtaBand location="portfolio_cta" title="Have something to build?" />
    </>
  );
}
