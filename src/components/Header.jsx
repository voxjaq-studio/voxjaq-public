import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import FluidMenu from './FluidMenu.jsx';
import styles from './Header.module.css';

/**
 * Fixed header. On the homepage it is transparent with light content over
 * the hero video, then turns solid once the hero has scrolled away.
 */
export default function Header() {
  const { pathname } = useLocation();
  const overHero = pathname === '/';
  const [solid, setSolid] = useState(!overHero);

  useEffect(() => {
    if (!overHero) {
      setSolid(true);
      return;
    }
    const onScroll = () => {
      const hero = document.getElementById('hero');
      const limit = hero ? hero.offsetHeight - 80 : 400;
      setSolid(window.scrollY > limit);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [overHero]);

  const tone = solid ? 'dark' : 'light';
  return (
    <header className={styles.header} data-solid={solid} data-tone={tone}>
      <div className={`container ${styles.bar}`}>
        <Link to="/" className={styles.brand} aria-label="VOXJAQ home">
          <Logo height={26} alt="" tone={tone === 'light' ? 'light' : 'dark'} />
          <span className={styles.wordmark}>VOXJAQ</span>
        </Link>
      </div>
      <FluidMenu tone={tone} />
    </header>
  );
}
