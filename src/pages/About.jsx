import PageHeader from '../components/PageHeader.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { site } from '../data/site.js';
import planImg from '../assets/projects/stock/plan-detail.webp';
import modelImg from '../assets/projects/stock/model.webp';
import styles from './About.module.css';
import Img from '../components/Img.jsx';

/*
 * NOTE FOR REVIEW: the vision and mission below are drafted from the approved
 * value proposition and positioning statement. Replace them with the final
 * approved wording when available.
 */
const vision =
  'To be a trusted studio for transforming ideas into practical, well-crafted solutions through technology and innovation.';
const mission =
  'To help businesses, organisations and design professionals present and deliver their ideas through professional websites and clear 3D visualisation, built with care and explained in plain language.';

const principles = [
  {
    title: 'Purpose before decoration',
    text: 'Every design decision should help the work do its job: inform, persuade, explain or sell. If something does not serve that purpose, it does not belong.',
  },
  {
    title: 'Clarity over complexity',
    text: 'Good technology is easy to use and easy to understand. We keep interfaces, visuals and communication simple and direct.',
  },
  {
    title: 'Quality in the details',
    text: 'Consistent spacing, accurate geometry, tested layouts and clean code are what separate professional work from work that merely looks finished.',
  },
  {
    title: 'Built to last',
    text: 'We use maintainable, standards-based methods so that what we deliver can be updated and extended as your needs change.',
  },
];

const approach = [
  ['Listen first', 'We start by understanding the problem, the audience and the constraints before proposing a solution.'],
  ['Break it down', 'Large goals become clear, manageable stages with visible progress and checkpoints for your feedback.'],
  ['Test the result', 'Websites are checked across devices and browsers; 3D models are checked against the source drawings.'],
  ['Explain the outcome', 'We hand over work with the context you need to use it, present it or build on it.'],
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A digital design and technology studio."
        lead={`${site.name} is a founder-led studio that transforms ideas into practical solutions through technology and innovation. Today, that means professional websites and 3D architectural visualisation.`}
      />

      <section className="section">
        <div className={`container ${styles.split}`}>
          <h2 className={styles.splitTitle} data-reveal>
            Who we are
          </h2>
          <div className={styles.prose} data-reveal>
            <p>
              {site.name} works with businesses, organisations, architects, property professionals and individuals who
              need their ideas presented clearly and professionally. Some clients need a website that explains what they
              do and brings in enquiries. Others need to show a building before it exists.
            </p>
            <p>
              Both problems come down to the same thing: turning an idea into something people can see, understand and
              act on. We approach each project with that goal, combining design, development and 3D technologies.
            </p>
            <p>
              Our tagline, <strong>{site.tagline}</strong>, describes how we work: thoughtful design, careful
              development and an engineering mindset that values accuracy, structure and practical results.
            </p>
          </div>
        </div>
      </section>

      <div className={`container ${styles.pair}`}>
        <figure data-reveal>
          <Img sizes="(min-width: 48rem) 50vw, 100vw" src={planImg} alt="Close-up of a 2D architectural floor plan drawing" loading="lazy" decoding="async" />
          <figcaption>01 · Drawing</figcaption>
        </figure>
        <figure data-reveal>
          <Img sizes="(min-width: 48rem) 50vw, 100vw" src={modelImg} alt="Architect measuring a white architectural scale model" loading="lazy" decoding="async" />
          <figcaption>02 · Model</figcaption>
        </figure>
      </div>

      <section className="section--dark section" aria-labelledby="vm-title">
        <div className="container">
          <h2 id="vm-title" className="visually-hidden">
            Vision and mission
          </h2>
          <div className={styles.vm}>
            <div data-reveal>
              <p className="eyebrow">Vision</p>
              <p className={styles.vmText}>{vision}</p>
            </div>
            <div data-reveal>
              <p className="eyebrow">Mission</p>
              <p className={styles.vmText}>{mission}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="philosophy-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Philosophy</p>
            <h2 id="philosophy-title">What guides our work.</h2>
          </div>
          <div className={styles.principles}>
            {principles.map((p) => (
              <div key={p.title} className={styles.principle} data-reveal>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white rule-top" aria-labelledby="approach-title">
        <div className={`container ${styles.split}`}>
          <div>
            <p className="eyebrow">Approach</p>
            <h2 id="approach-title" className={styles.splitTitle} style={{ marginTop: 'var(--s-4)' }}>
              How we solve problems.
            </h2>
          </div>
          <dl className={styles.approach}>
            {approach.map(([term, desc], i) => (
              <div key={term} data-reveal>
                <dt>
                  <span>0{i + 1}</span>
                  {term}
                </dt>
                <dd>{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="commitment-title">
        <div className={`container ${styles.commitment}`} data-reveal>
          <p className="eyebrow">Our commitment</p>
          <h2 id="commitment-title">Quality, innovation and practical solutions.</h2>
          <p className="lead">
            We commit to doing careful work, being honest about scope and timelines, and recommending what genuinely
            serves your project. We keep learning new tools and methods, and adopt them when they make the result
            better for you.
          </p>
        </div>
      </section>

      <CtaBand location="about_cta" title="Let’s talk about your idea." />
    </>
  );
}
