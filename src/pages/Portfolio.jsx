import { Link } from 'react-router-dom';
import Stage from '../components/portfolio/Stage.jsx';
import WorkList from '../components/portfolio/WorkList.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { projects } from '../data/projects.js';
import { services, process } from '../data/services.js';
import styles from './Portfolio.module.css';

const work = projects.filter((p) => p.type !== 'sample');
const samples = projects.filter((p) => p.type === 'sample');

/* Short display names; the full ones are on the Services page. */
const serviceTitle = {
  'web-development': 'Websites',
  '3d-architectural-visualisation': '3D visuals',
};

export default function Portfolio() {
  return (
    <>
      {/* id="hero" keeps the site header light while this dark part is on screen. */}
      <div id="hero" className={styles.dark}>
        <Stage />
        <section id="work" className={styles.work} aria-labelledby="work-title">
          <div className="container">
            <h2 id="work-title" className={styles.workTitle}>
              Selected work
            </h2>
          </div>
          <WorkList projects={work} />
        </section>
      </div>

      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <h2 id="services-title" className={styles.heading}>
            What we do
          </h2>
          <ul className={styles.services}>
            {services.map((s) => (
              <li key={s.id} data-reveal>
                <Link to={`/services#${s.id}`} className={styles.service}>
                  <h3>{serviceTitle[s.id] || s.name}</h3>
                  <p>{s.short}</p>
                </Link>
              </li>
            ))}
          </ul>

          <h2 className={`${styles.heading} ${styles.processHeading}`}>How a project goes</h2>
          <ol className={styles.process}>
            {process.map((p) => (
              <li key={p.step} data-reveal>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {samples.length > 0 && (
        <section className={`section section--white`} aria-labelledby="samples-title">
          <div className="container">
            <div className={styles.samplesHead}>
              <h2 id="samples-title" className={styles.heading}>
                Sample imagery
              </h2>
              <p>
                These use stock photography as placeholders until more of our own visualisation work is published. They
                are not VOXJAQ projects.
              </p>
            </div>
            <div className={styles.samples}>
              {samples.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand location="portfolio_cta" title="Want results like these for your project?" />
    </>
  );
}
