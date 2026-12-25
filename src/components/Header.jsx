import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import FluidMenu from './FluidMenu.jsx';
import styles from './Header.module.css';

/**
 * Fixed header. On the Home and Portfolio pages it is transparent with light
 * content over the dark opening (#hero), then turns solid once that has
 * scrolled away. #work, where content scrolls underneath, adds a navy veil.
 */
export default function Header() {
  const { pathname } = useLocation();
  const overHero = /^\/(portfolio\/?)?$/.test(pathname);
  const [solid, setSolid] = useState(!overHero);
  const [veil, setVeil] = useState(false);

  useEffect(() => {
    if (!overHero) {
      setSolid(true);
      setVeil(false);
      return;
    }
    const onScroll = () => {
      const hero = document.getElementById('hero');
      const limit = hero ? hero.offsetHeight - 80 : 400;
      setSolid(window.scrollY > limit);
      const work = document.getElementById('work');
      setVeil(Boolean(work) && work.getBoundingClientRect().top < 80);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [overHero, pathname]);

  const tone = solid ? 'dark' : 'light';
  return (
    <header className={styles.header} data-solid={solid} data-veil={veil && !solid} data-tone={tone}>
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
