import { Link } from 'react-router-dom';
import { projectTypeLabel } from '../data/projects.js';
import { services } from '../data/services.js';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project, headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  const service = services.find((s) => s.id === project.service);
  return (
    <article className={styles.card} data-reveal>
      <Link to={`/portfolio/${project.slug}`} className={styles.link}>
        <div className={styles.media}>
          {project.cover ? (
            <img src={project.cover.src} alt={project.cover.alt} loading="lazy" decoding="async" />
          ) : (
            <div className={styles.noImage} aria-hidden="true" />
          )}
          <span className={styles.badge} data-type={project.type}>
            {projectTypeLabel[project.type]}
          </span>
        </div>
        <div className={styles.body}>
          <p className={styles.meta}>
            {project.category}
            {service && <> · {service.name}</>}
          </p>
          <H className={styles.title}>{project.name}</H>
          <p className={styles.summary}>{project.summary}</p>
        </div>
      </Link>
    </article>
  );
}
