import styles from './PageHeader.module.css';

/** Intro block for inner pages: eyebrow, H1 and lead paragraph. */
export default function PageHeader({ eyebrow, title, lead, children }) {
  return (
    <section className={styles.header}>
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className={styles.title}>{title}</h1>
        {lead && <p className={`lead ${styles.lead}`}>{lead}</p>}
        {children}
      </div>
    </section>
  );
}
