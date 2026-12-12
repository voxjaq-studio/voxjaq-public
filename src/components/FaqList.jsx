import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './FaqList.module.css';

/** FAQ accordion with a live search over questions and answers. */
export default function FaqList({ faqs }) {
  const [q, setQ] = useState('');
  const id = useId();
  const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const shown = faqs.filter((f) => terms.every((t) => `${f.q} ${f.a}`.toLowerCase().includes(t)));

  return (
    <div>
      <div className={styles.search}>
        <label htmlFor={id} className="visually-hidden">
          Search questions
        </label>
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <circle cx="7.5" cy="7.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="m12 12 4.5 4.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        <input
          id={id}
          type="search"
          placeholder="Search questions, e.g. cost, drawings, mobile"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoComplete="off"
        />
        {q && (
          <button type="button" onClick={() => setQ('')} className={styles.clear}>
            Clear
          </button>
        )}
      </div>
      <p className="visually-hidden" aria-live="polite">
        {shown.length} question{shown.length === 1 ? '' : 's'} found
      </p>
      <div className={styles.faq}>
        {shown.map((f) => (
          <details key={f.q} open={terms.length > 0 ? true : undefined}>
            <summary>
              <h3>{f.q}</h3>
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
        {shown.length === 0 && (
          <p className={styles.empty}>
            No matching questions. <Link to="/contact">Ask us directly</Link> and we will reply.
          </p>
        )}
      </div>
    </div>
  );
}
