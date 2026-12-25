import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Img from '../Img.jsx';
import { projectTypeLabel } from '../../data/projects.js';
import styles from './WorkList.module.css';

/**
 * Projects as large pictures, with an index of names that stays in view on
 * wide screens and highlights the project being looked at.
 */
export default function WorkList({ projects }) {
  const [active, setActive] = useState(projects[0]?.slug);
  const list = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id.replace('work-', ''))),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    list.current.querySelectorAll('article').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`container ${styles.layout}`}>
      <div ref={list} className={styles.list}>
        {projects.map((p) => {
          // The apartment render has just filled the screen, so open on its details.
          const [first, ...rest] = p.slug === 'apartment-building' ? p.gallery : [p.cover, ...(p.gallery || [])];
          return (
            <article key={p.slug} id={`work-${p.slug}`} className={styles.project}>
              <Link to={`/portfolio/${p.slug}`} className={styles.main} tabIndex={-1} aria-hidden="true">
                <Img src={first.src} alt="" sizes="(min-width: 60rem) 66vw, 100vw" loading="lazy" decoding="async" />
              </Link>
              <div className={styles.pair}>
                {rest.slice(0, 2).map((img) => (
                  <div key={img.src} className={styles.small}>
                    <Img src={img.src} alt={img.alt} sizes="(min-width: 60rem) 33vw, 50vw" loading="lazy" decoding="async" />
                  </div>
                ))}
              </div>
              <div className={styles.text}>
                <h3>
                  <Link to={`/portfolio/${p.slug}`}>{p.name}</Link>
                </h3>
                <p>{p.summary}</p>
                <p className={styles.meta}>
                  {projectTypeLabel[p.type]}
                  {p.year && `, ${p.year}`}
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                      Visit site<span className="visually-hidden"> for {p.name} (opens in a new tab)</span>
                    </a>
                  )}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <nav className={styles.index} aria-label="Projects on this page">
        <ul>
          {projects.map((p) => (
            <li key={p.slug}>
              <a href={`#work-${p.slug}`} aria-current={active === p.slug ? 'true' : undefined}>
                <span>{p.name}</span>
                <small>{p.category}</small>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
