import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import CtaBand from '../components/CtaBand.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { site } from '../data/site.js';
import { services, process } from '../data/services.js';
import { projects } from '../data/projects.js';
import { serviceImages } from '../data/media.js';
import { trackEvent } from '../lib/analytics.js';
import heroVideo from '../assets/video/hero.mp4';
import heroPoster from '../assets/video/hero-poster.jpg';
import styles from './Home.module.css';
import Img from '../components/Img.jsx';

const principles = ['Clear communication', 'Practical solutions', 'Attention to detail', 'Founder-led'];

export default function Home() {
  const videoRef = useRef(null);

  const [paused, setPaused] = useState(false);

  // The video starts loading as soon as the page has loaded (or after 1.5 s at
  // the latest), so it never competes with the first paint. If the browser
  // blocks autoplay (for example iPhone Low Power Mode), it starts on the
  // visitor's first tap or scroll. A pause button is always available.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    let started = false;
    const tryPlay = () => v.play().catch(() => {});
    const kick = () => {
      if (v.paused && !v.dataset.userPaused) tryPlay();
    };
    const start = () => {
      if (started) return;
      started = true;
      v.src = heroVideo;
      v.load();
      tryPlay();
    };
    const timer = setTimeout(start, 1500);
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    const events = ['touchstart', 'pointerdown', 'scroll', 'keydown'];
    events.forEach((e) => window.addEventListener(e, kick, { passive: true }));
    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', start);
      events.forEach((e) => window.removeEventListener(e, kick));
    };
  }, []);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      delete v.dataset.userPaused;
      if (!v.src) v.src = heroVideo;
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.dataset.userPaused = '1';
      v.pause();
      setPaused(true);
    }
  };

  const featured = projects.slice(0, 3);

  return (
    <>
      <section id="hero" className={styles.hero} aria-labelledby="hero-title">
        <video
          ref={videoRef}
          className={styles.video}
          poster={heroPoster}
          muted
          loop
          autoPlay
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
        <div className={styles.shade} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          <p className={styles.kicker}>{site.tagline}</p>
          <h1 id="hero-title" className={styles.heroTitle}>
            Websites &amp; <br />
            3D architectural <br />
            <span>visualisation.</span>
          </h1>
          <div className={styles.heroFoot}>
            <p className={styles.heroLead}>
              A digital design and technology studio turning ideas into websites and buildings people can see.
            </p>
            <div className={styles.heroActions}>
              <Button to="/contact" arrow onClick={() => trackEvent('cta_click', { location: 'hero' })}>
                Start a project
              </Button>
              <Button to="/portfolio" variant="outlineLight">
                View work
              </Button>
            </div>
          </div>
        </div>
        <button
          type="button"
          className={styles.videoToggle}
          onClick={toggleVideo}
          aria-label={paused ? 'Play background video' : 'Pause background video'}
        >
          {paused ? (
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>
          ) : (
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" /></svg>
          )}
        </button>
        <a href="#intro" className={styles.scrollCue} aria-label="Scroll to content">
          <span />
        </a>
      </section>

      <section id="intro" className={`section ${styles.intro}`}>
        <div className="container">
          <p className={styles.statement} data-reveal>
            {site.valueProposition}
          </p>
          <ul className={styles.principles} data-reveal>
            {principles.map((p, i) => (
              <li key={p}>
                <span>0{i + 1}</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.servicesSection} aria-labelledby="services-title">
        <div className="container">
          <div className={styles.head}>
            <h2 id="services-title">Services</h2>
            <Link to="/services" className={styles.more}>
              All services
            </Link>
          </div>
          <div className={styles.tiles}>
            {services.map((s) => (
              <Link key={s.id} to={`/services#${s.id}`} className={styles.tile} data-reveal>
                <div className={styles.tileMedia}>
                  <Img src={serviceImages[s.id].src} alt={serviceImages[s.id].alt} sizes="(min-width: 48rem) 50vw, 100vw" loading="lazy" decoding="async" />
                </div>
                <div className={styles.tileText}>
                  <span className={styles.tileNo}>{s.number}</span>
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="section" aria-labelledby="work-title">
          <div className="container">
            <div className={styles.head}>
              <h2 id="work-title">Selected work</h2>
              <Link to="/portfolio" className={styles.more}>
                View portfolio
              </Link>
            </div>
            <div className={styles.work}>
              {featured.map((p, i) => (
                <ProjectCard key={p.slug} project={p} large={i === 0} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={`section ${styles.processSection}`} aria-labelledby="process-title">
        <div className="container">
          <div className={styles.head}>
            <h2 id="process-title">How we work</h2>
          </div>
          <ol className={styles.process}>
            {process.map((p) => (
              <li key={p.step} data-reveal>
                <span className={styles.step}>{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand location="home_cta" />
    </>
  );
}
