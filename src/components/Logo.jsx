import logoDark from '../assets/voxjaq-logo.webp';
import logoLight from '../assets/voxjaq-logo-light.webp';

/** VOXJAQ mark. `tone="light"` is for dark backgrounds. */
export default function Logo({ tone = 'dark', height = 32, className, alt = 'VOXJAQ' }) {
  return (
    <img
      src={tone === 'light' ? logoLight : logoDark}
      alt={alt}
      width={Math.round(height * (661 / 321))}
      height={height}
      className={className}
      decoding="async"
    />
  );
}
