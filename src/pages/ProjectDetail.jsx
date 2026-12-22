import { Link, useParams } from 'react-router-dom';
import CtaBand from '../components/CtaBand.jsx';
import Button from '../components/Button.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import ShareLinks from '../components/ShareLinks.jsx';
import NotFound from './NotFound.jsx';
import { projects, getProject, projectTypeLabel } from '../data/projects.js';
import { services } from '../data/services.js';
import styles from './ProjectDetail.module.css';
import Img from '../components/Img.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;
  const service = services.find((s) => s.id === project.service);
  const others = projects.filter((p) => p.slug !== slug).slice(0, 2);

  const facts = [
    ['Type', projectTypeLabel[project.type]],
    ['Category', project.category],
    service && ['Service', <Link key="s" to={`/services#${service.id}`}>{service.name}</Link>],
    project.servicesProvided?.length && ['Work', project.servicesProvided.join(', ')],
    project.technologies?.length && ['Tools', project.technologies.join(', ')],
    project.year && ['Year', project.year],
  ].filter(Boolean);

  return (
    <>
      <article>
        <header className={`container ${styles.header}`}>
          <nav aria-label="Breadcrumb" className={styles.crumbs}>
            <Link to="/portfolio">Portfolio</Link> <span aria-hidden="true">/</span> {project.name}
          </nav>
          <h1 className={styles.title}>{project.name}</h1>
          <p className={styles.summary}>{project.summary}</p>
        </header>

        {project.cover && (
          <div className={`container ${styles.coverWrap}`}>
            <Img className={styles.cover} src={project.cover.src} alt={project.cover.alt} sizes="(min-width: 80rem) 1200px, 100vw" decoding="async" fetchPriority="high" />
            <span className={styles.badge} data-type={project.type}>
              {projectTypeLabel[project.type]}
            </span>
          </div>
        )}

        <div className={`container ${styles.info}`}>
          <dl className={styles.facts}>
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.body}>
            {project.objective && <p className={styles.objective}>{project.objective}</p>}
            {project.type === 'sample' && (
              <p className={styles.demoNote}>
                Sample imagery: free stock photography (Pexels) used as a placeholder until VOXJAQ’s own
                visualisation work is published. These buildings are not VOXJAQ projects.
              </p>
            )}
            {project.liveUrl && (
              <Button href={project.liveUrl} variant="outline" arrow>
                Visit live site
              </Button>
            )}
            <ShareLinks title={`${project.name} | VOXJAQ`} />
          </div>
        </div>

        {project.gallery?.length > 0 && (
          <div className={`container ${styles.gallery}`}>
            {project.gallery.map((img, i) => (
              <figure key={img.src} className={styles.figure} data-wide={i % 3 === 0} data-reveal>
                <Img src={img.src} alt={img.alt} sizes={i % 3 === 0 ? '100vw' : '(min-width: 48rem) 50vw, 100vw'} loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
        )}
      </article>

      {others.length > 0 && (
        <section className={`section ${styles.more}`} aria-labelledby="more-title">
          <div className="container">
            <h2 id="more-title" className={styles.moreTitle}>
              More work
            </h2>
            <div className={styles.moreGrid}>
              {others.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand location="project_cta" />
    </>
  );
}
