import { Link } from 'react-router-dom';
import { projectTypeLabel } from '../data/projects.js';
import styles from './ProjectCard.module.css';
import Img from './Img.jsx';

/** Image-first project card. `large` gives a wider, cinematic crop. */
export default function ProjectCard({ project, headingLevel = 3, large = false, eager = false }) {
  const H = `h${headingLevel}`;
  return (
    <article className={`${styles.card} ${large ? styles.large : ''}`} data-reveal>
      <Link to={`/portfolio/${project.slug}`} className={styles.link}>
        <div className={styles.media}>
          {project.cover && (
            <Img
              src={project.cover.src}
              sizes={large ? '(min-width: 56rem) 90vw, 100vw' : '(min-width: 56rem) 45vw, 100vw'}
              alt={project.cover.alt}
              loading={eager ? undefined : 'lazy'}
              fetchPriority={eager ? 'high' : undefined}
              decoding="async"
            />
          )}
          <span className={styles.badge} data-type={project.type}>
            {projectTypeLabel[project.type]}
          </span>
        </div>
        <div className={styles.caption}>
          <H className={styles.title}>{project.name}</H>
          <p className={styles.meta}>
            {project.category}
            {project.year && ` · ${project.year}`}
          </p>
        </div>
      </Link>
    </article>
  );
}
