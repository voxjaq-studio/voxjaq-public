import { Link, useParams } from 'react-router-dom';
import CtaBand from '../components/CtaBand.jsx';
import Button from '../components/Button.jsx';
import NotFound from './NotFound.jsx';
import { getProject, projectTypeLabel } from '../data/projects.js';
import { services } from '../data/services.js';
import styles from './ProjectDetail.module.css';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;
  const service = services.find((s) => s.id === project.service);

  return (
    <>
      <article>
        <header className={styles.header}>
          <div className="container">
            <nav aria-label="Breadcrumb" className={styles.crumbs}>
              <Link to="/portfolio">Portfolio</Link> <span aria-hidden="true">/</span> {project.name}
            </nav>
            <p className={styles.badge} data-type={project.type}>
              {projectTypeLabel[project.type]}
            </p>
            <h1>{project.name}</h1>
            <p className="lead" style={{ marginTop: 'var(--s-4)' }}>
              {project.summary}
            </p>
          </div>
        </header>

        {project.cover && (
          <div className="container">
            <img className={styles.cover} src={project.cover.src} alt={project.cover.alt} decoding="async" />
          </div>
        )}

        <div className={`container section ${styles.layout}`}>
          <dl className={styles.facts}>
            <div>
              <dt>Category</dt>
              <dd>{project.category}</dd>
            </div>
            {service && (
              <div>
                <dt>Service</dt>
                <dd>
                  <Link to={`/services#${service.id}`}>{service.name}</Link>
                </dd>
              </div>
            )}
            {project.servicesProvided?.length > 0 && (
              <div>
                <dt>Work provided</dt>
                <dd>{project.servicesProvided.join(', ')}</dd>
              </div>
            )}
            {project.technologies?.length > 0 && (
              <div>
                <dt>Technologies</dt>
                <dd>{project.technologies.join(', ')}</dd>
              </div>
            )}
            {project.year && (
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            )}
          </dl>
          <div className={styles.body}>
            {project.objective && (
              <>
                <h2>Objective</h2>
                <p>{project.objective}</p>
              </>
            )}
            {project.type === 'demo' && (
              <p className={styles.demoNote}>
                This is a demonstration project, created by VOXJAQ to show its capabilities. It is not a client
                commission.
              </p>
            )}
            {project.liveUrl && (
              <Button href={project.liveUrl} variant="outline" arrow>
                Visit live site
              </Button>
            )}
          </div>
        </div>

        {project.gallery?.length > 0 && (
          <div className={`container ${styles.gallery}`}>
            {project.gallery.map((img) => (
              <img key={img.src} src={img.src} alt={img.alt} loading="lazy" decoding="async" />
            ))}
          </div>
        )}
      </article>
      <CtaBand location="project_cta" />
    </>
  );
}
