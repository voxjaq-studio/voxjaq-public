import { Link } from 'react-router-dom';
import styles from './Button.module.css';

/**
 * Renders a router Link for internal paths, an <a> for external/mailto/tel
 * links, or a <button> when no `to`/`href` is given.
 */
export default function Button({ to, href, variant = 'primary', arrow = false, className = '', children, ...rest }) {
  const cls = `${styles.btn} ${styles[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <svg className={styles.arrow} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )}
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a href={href} className={cls} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...rest}>
        {content}
      </a>
    );
  }
  return <button className={cls} {...rest}>{content}</button>;
}
