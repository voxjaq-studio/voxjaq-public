import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Button from './Button.jsx';
import { services } from '../data/services.js';
import { trackEvent } from '../lib/analytics.js';
import styles from './ContactForm.module.css';

/*
 * Submits to Formspree (https://formspree.io). The form ID is a public
 * identifier, not a secret; set it in VITE_FORMSPREE_FORM_ID.
 * Spam protection: honeypot field (_gotcha), a minimum fill time, and
 * Formspree's server-side spam filtering.
 */
const FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID || '';
const ENDPOINT = FORM_ID ? `https://formspree.io/f/${FORM_ID}` : '';
const MIN_FILL_MS = 3000;

const serviceOptions = [
  ...services.map((s) => ({ value: s.id, label: s.name })),
  { value: 'not-sure', label: 'Not sure yet' },
];
const timelineOptions = ['As soon as possible', 'Within 1 month', '1–3 months', 'More than 3 months', 'Flexible'];

const LIMITS = { name: 100, email: 254, phone: 24, description: 3000, budget: 80 };

// Remove control characters and trim; React escapes output, Formspree handles storage.
const clean = (v) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();

function validate(v) {
  const e = {};
  if (v.name.length < 2) e.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Please enter a valid email address.';
  const digits = v.phone.replace(/\D/g, '');
  if (!/^[+\d\s()-]+$/.test(v.phone) || digits.length < 7 || digits.length > 15)
    e.phone = 'Please enter a valid phone or WhatsApp number, including country code if outside Ghana.';
  if (!v.service) e.service = 'Please choose the service you need.';
  if (v.description.length < 20) e.description = 'Please describe your project in a little more detail (at least 20 characters).';
  return e;
}

export default function ContactForm() {
  const [params] = useSearchParams();
  const preset = serviceOptions.some((o) => o.value === params.get('service')) ? params.get('service') : '';
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const startedAt = useRef(Date.now());
  const tracked = useRef(false);
  const summaryRef = useRef(null);
  const formRef = useRef(null);
  const serviceRef = useRef(null);

  // Apply ?service= after mount: prerendered HTML has no query string, and
  // hydration does not update defaultValue.
  useEffect(() => {
    if (preset && serviceRef.current && !serviceRef.current.value) serviceRef.current.value = preset;
  }, [preset]);

  const onFirstInput = () => {
    if (!tracked.current) {
      tracked.current = true;
      trackEvent('form_start', { form: 'contact' });
    }
  };

  async function onSubmit(ev) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const values = Object.fromEntries(
      ['name', 'email', 'phone', 'service', 'description', 'budget', 'timeline', '_gotcha'].map((k) => [
        k,
        clean(fd.get(k)).slice(0, LIMITS[k] || 200),
      ]),
    );

    const found = validate(values);
    setErrors(found);
    setServerError('');
    if (Object.keys(found).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    // Bots: filled the hidden field, or submitted implausibly fast. Pretend success.
    if (values._gotcha || Date.now() - startedAt.current < MIN_FILL_MS) {
      setStatus('success');
      return;
    }

    if (!ENDPOINT) {
      setStatus('error');
      setServerError('The enquiry form is not connected yet. Please try again later or use another contact option on this page.');
      return;
    }

    setStatus('submitting');
    const serviceLabel = serviceOptions.find((o) => o.value === values.service)?.label;
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          service: serviceLabel,
          description: values.description,
          budget: values.budget || 'Not specified',
          timeline: values.timeline || 'Not specified',
          _subject: `New enquiry: ${serviceLabel} from ${values.name}`,
          _replyto: values.email,
          _gotcha: values._gotcha,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.errors?.map((x) => x.message).join(' ') || `Request failed (${res.status})`);
      }
      setStatus('success');
      formRef.current?.reset();
      trackEvent('generate_lead', { form: 'contact', service: values.service });
    } catch (err) {
      setStatus('error');
      setServerError(
        'Sorry, your enquiry could not be sent. Please check your connection and try again, or use another contact option on this page.',
      );
      console.error('Contact form submission failed:', err);
    }
  }

  if (status === 'success') {
    return (
      <div className={styles.success} role="status" tabIndex={-1} ref={(el) => el?.focus()}>
        <h2>Thank you. Your enquiry has been sent.</h2>
        <p>We will review your message and reply by email or phone. Please check your spam folder if you do not hear from us.</p>
        <Button variant="outline" onClick={() => { startedAt.current = Date.now(); setStatus('idle'); }}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  const errorList = Object.entries(errors);
  const field = (name) => ({
    id: `f-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `e-${name}` : undefined,
    maxLength: LIMITS[name],
  });
  const Err = ({ name }) =>
    errors[name] ? (
      <p id={`e-${name}`} className={styles.error}>
        {errors[name]}
      </p>
    ) : null;

  return (
    <form ref={formRef} className={styles.form} onSubmit={onSubmit} onInput={onFirstInput} noValidate>
      {errorList.length > 0 && (
        <div className={styles.summary} role="alert" tabIndex={-1} ref={summaryRef}>
          <p>Please correct the following:</p>
          <ul>
            {errorList.map(([k, msg]) => (
              <li key={k}>
                <a href={`#f-${k}`}>{msg}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="f-name">Full name</label>
          <input type="text" autoComplete="name" required {...field('name')} />
          <Err name="name" />
        </div>
        <div className={styles.field}>
          <label htmlFor="f-email">Email address</label>
          <input type="email" autoComplete="email" inputMode="email" required {...field('email')} />
          <Err name="email" />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="f-phone">Phone or WhatsApp number</label>
          <input type="tel" autoComplete="tel" inputMode="tel" placeholder="+233 …" required {...field('phone')} />
          <Err name="phone" />
        </div>
        <div className={styles.field}>
          <label htmlFor="f-service">Service required</label>
          <select ref={serviceRef} defaultValue="" required {...field('service')}>
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <Err name="service" />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="f-description">Project description</label>
        <p className={styles.hint} id="h-description">
          What do you need, who is it for, and is there anything we should know (existing website, drawings, deadlines)?
        </p>
        <textarea rows={6} required {...field('description')} aria-describedby={errors.description ? 'e-description h-description' : 'h-description'} />
        <Err name="description" />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="f-budget">
            Budget <span className={styles.optional}>(optional)</span>
          </label>
          <input type="text" placeholder="e.g. GHS 5,000 or USD 800" {...field('budget')} />
        </div>
        <div className={styles.field}>
          <label htmlFor="f-timeline">
            Expected timeline <span className={styles.optional}>(optional)</span>
          </label>
          <select id="f-timeline" name="timeline" defaultValue="">
            <option value="">Select a timeline</option>
            {timelineOptions.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Honeypot: hidden from people, often filled by bots. */}
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor="f-gotcha">Leave this field empty</label>
        <input id="f-gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'error' && (
        <p className={styles.serverError} role="alert">
          {serverError}
        </p>
      )}

      <div className={styles.submitRow}>
        <Button type="submit" arrow disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Send enquiry'}
        </Button>
        <p className={styles.hint}>We only use your details to respond to this enquiry.</p>
      </div>
    </form>
  );
}
