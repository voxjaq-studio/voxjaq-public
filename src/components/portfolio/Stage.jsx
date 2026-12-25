import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Img from '../Img.jsx';
import { getProject } from '../../data/projects.js';
import poster from '../../assets/portfolio/model-poster.webp';
import styles from './Stage.module.css';

const clamp = (x) => Math.min(1, Math.max(0, x));
const range = (t, a, b) => {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};

/**
 * Very slow or data-saving connections keep the still picture instead of 3D.
 * 3G is allowed: browsers often report "3g" briefly on a good connection.
 */
function canLoad3D() {
  const c = navigator.connection;
  if (c?.saveData || /2g$/.test(c?.effectiveType || '')) return false;
  return true;
}

/**
 * Opening scene of the Portfolio page. As the visitor scrolls, a white model
 * standing on a phone takes on its real materials and becomes the finished
 * render. Scrolling drives everything, so nothing runs while the page rests.
 */
export default function Stage() {
  const project = getProject('apartment-building');
  const track = useRef(null);
  const stage = useRef(null);
  const canvas = useRef(null);
  const still = useRef(null);
  const left = useRef(null);
  const right = useRef(null);
  const foot = useRef(null);
  const render = useRef(null);
  const caption = useRef(null);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (calm.matches) return; // CSS shows the picture and the render one after the other

    let model = null;
    let raf = 0;
    let now = -1;
    let turn = 0;
    let aim = 0;
    let gone = false;

    const target = () => {
      const room = track.current.offsetHeight - stage.current.offsetHeight;
      return room > 0 ? clamp(-track.current.getBoundingClientRect().top / room) : 0;
    };

    const paint = () => {
      const p = now;
      const t = clamp(p / 0.64);
      const cover = range(p, 0.6, 0.72);
      const out = range(p, 0.03, 0.24);
      const slide = out * stage.current.offsetWidth * 0.22;
      left.current.style.transform = `translate3d(${-slide}px,0,0)`;
      right.current.style.transform = `translate3d(${slide}px,0,0)`;
      left.current.style.opacity = right.current.style.opacity = 1 - out;
      foot.current.style.opacity = 1 - range(p, 0.02, 0.14);
      foot.current.style.visibility = p > 0.14 ? 'hidden' : 'visible';
      render.current.style.opacity = cover;
      const cap = range(p, 0.72, 0.82);
      caption.current.style.opacity = cap;
      caption.current.style.transform = `translate3d(0,${(1 - cap) * 24}px,0)`;
      caption.current.style.visibility = cap > 0.01 ? 'visible' : 'hidden';
      if (model) {
        canvas.current.style.opacity = 1 - range(p, 0.68, 0.76);
        if (cover < 1) model.draw(t, turn);
      } else {
        still.current.style.transform = `translate(-50%,-50%) scale(${1 + t * 0.35})`;
        still.current.style.opacity = 1 - range(p, 0.45, 0.68);
      }
    };

    const tick = () => {
      raf = 0;
      const to = target();
      // Ease towards the scroll position so mouse-wheel steps look smooth.
      const next = now < 0 || Math.abs(to - now) < 0.0004 ? to : now + (to - now) * 0.2;
      const nextTurn = Math.abs(aim - turn) < 0.0006 ? aim : turn + (aim - turn) * 0.08;
      const moved = next !== now || nextTurn !== turn;
      now = next;
      turn = nextTurn;
      if (moved) paint();
      if (now !== to || turn !== aim) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const measure = () => {
      if (!model) return;
      const W = stage.current.clientWidth;
      const H = stage.current.clientHeight;
      const box = render.current;
      // Same maths as object-fit: cover, so model and picture line up.
      const s = Math.max(box.offsetWidth / 1920, box.offsetHeight / 1080);
      const style = getComputedStyle(stage.current);
      const fx = parseFloat(style.getPropertyValue('--focus-x')) / 100;
      const picture = {
        width: 1920 * s,
        height: 1080 * s,
        x: box.offsetLeft + (box.offsetWidth - 1920 * s) * fx,
        y: box.offsetTop + (box.offsetHeight - 1080 * s) / 2,
        openY: parseFloat(style.getPropertyValue('--model-y')) / 100,
      };
      model.resize(W, H, picture);
    };
    const onResize = () => {
      measure();
      now = -1;
      wake();
    };
    const onPointer = (e) => {
      if (e.pointerType !== 'mouse' || now > 0.4) return;
      aim = (0.5 - e.clientX / window.innerWidth) * 0.5;
      wake();
    };

    const start3D = async () => {
      try {
        const { createModel } = await import('./model.js');
        if (gone) return;
        model = createModel(canvas.current);
        measure();
        now = -1;
        tick();
        still.current.style.opacity = 0;
        canvas.current.addEventListener('webglcontextlost', () => {
          model = null;
          canvas.current.style.opacity = 0;
          now = -1;
          wake();
        }, { once: true });
      } catch {
        model = null; // no WebGL: the still picture stays
      }
    };
    const later = () => {
      if (!gone && canLoad3D()) start3D();
    };

    tick();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    if (document.readyState === 'complete') later();
    else window.addEventListener('load', later, { once: true });

    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('load', later);
      model?.dispose();
    };
  }, []);

  return (
    <section ref={track} className={styles.track} aria-label="Introduction">
      <div ref={stage} className={styles.stage}>
        <h1 className={styles.title}>
          <span ref={left}>See it</span> <span ref={right}>first.</span>
        </h1>
        <img
          ref={still}
          className={styles.still}
          src={poster}
          width="1100"
          height="1100"
          alt="White model of a three-storey apartment building standing on a phone"
          fetchPriority="high"
          data-loaded=""
        />
        <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
        <div ref={foot} className={`container ${styles.foot}`}>
          <p>
            <strong>Websites and 3D architectural visuals</strong>
            <br />
            Designed and built by VOXJAQ in Ghana
          </p>
          <a href="#work" className={styles.jump}>
            See the work
          </a>
        </div>

        <div ref={render} className={styles.render}>
          <Img
            src={project.cover.src}
            alt={project.cover.alt}
            sizes="(orientation: portrait) 85vh, 100vw"
            decoding="async"
          />
        </div>
        <div ref={caption} className={`container ${styles.caption}`}>
          <div>
            <h2>{project.name}</h2>
            <p>Exterior visualisation. From model to finished render.</p>
          </div>
          <Link to={`/portfolio/${project.slug}`} className={styles.jump}>
            View project
          </Link>
        </div>
      </div>
    </section>
  );
}
