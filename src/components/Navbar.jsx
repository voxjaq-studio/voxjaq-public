import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import Button from './Button.jsx';
import { navItems } from '../data/site.js';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.bar}`}>
        <Link to="/" className={styles.brand} aria-label="VOXJAQ home">
          <Logo height={28} alt="" />
          <span className={styles.wordmark}>VOXJAQ</span>
        </Link>

        <nav aria-label="Main" className={styles.desktopNav}>
          <ul>
            {navItems.slice(1).map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={({ isActive }) => (isActive ? styles.active : undefined)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Button to="/contact" variant="dark" className={styles.cta}>
          Start a project
        </Button>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          <span className={styles.bars} data-open={open} aria-hidden="true" />
        </button>
      </div>

      <nav id="mobile-nav" aria-label="Mobile" className={styles.mobileNav} data-open={open} hidden={!open}>
        <ul className="container">
          {navItems.map((item, i) => (
            <li key={item.to}>
              <NavLink to={item.to} end className={({ isActive }) => (isActive ? styles.active : undefined)}>
                <span className={styles.idx}>0{i + 1}</span>
                {item.label}
              </NavLink>
            </li>
          ))}
          <li className={styles.mobileCta}>
            <Button to="/contact" arrow>
              Start a project
            </Button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
