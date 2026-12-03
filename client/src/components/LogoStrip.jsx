import { motion } from 'framer-motion';
import './LogoStrip.css';

/* Simple, balanced vector partner marks — equal optical weight, no external assets. */
const partners = [
  {
    name: 'Verdant',
    color: '#2f7d33',
    mark: (
      <path
        d="M20 34c0-9 7-16 16-16 0 9-7 16-16 16zm0 0c0-9-7-16-16-16 0 9 7 16 16 16zm0 0v10"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    ),
  },
  {
    name: 'Solaris',
    color: '#d97706',
    mark: (
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <circle cx="20" cy="20" r="7" />
        <path d="M20 4v5M20 31v5M4 20h5M31 20h5M9 9l3.5 3.5M27.5 27.5L31 31M31 9l-3.5 3.5M12.5 27.5L9 31" />
      </g>
    ),
  },
  {
    name: 'Northform',
    color: '#0369a1',
    mark: (
      <path
        d="M8 32V12l12 9 12-9v20"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    ),
  },
  {
    name: 'Timberly',
    color: '#92400e',
    mark: (
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6l12 10v18H8V16z" />
        <path d="M16 34V24h8v10" />
      </g>
    ),
  },
  {
    name: 'Aquacore',
    color: '#0e7490',
    mark: (
      <path
        d="M6 24c5-7 9-7 14 0s9 7 14 0M6 14c5-7 9-7 14 0s9 7 14 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    ),
  },
  {
    name: 'Lumen',
    color: '#7c3aed',
    mark: (
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <path d="M20 6v6M20 28v6M6 20h6M28 20h6M10 10l4 4M26 26l4 4M30 10l-4 4M14 26l-4 4" />
        <circle cx="20" cy="20" r="5" />
      </g>
    ),
  },
];

/* Duplicate the list so the marquee loops seamlessly. */
const loop = [...partners, ...partners];

export default function LogoStrip({ title = 'Trusted by leading material & energy partners' }) {
  return (
    <section className="logostrip" aria-label="Partner logos">
      <div className="container">
        <p className="logostrip-title">{title}</p>
        <div className="logostrip-marquee" role="presentation">
          <div className="logostrip-track" onMouseEnter={(e) => (e.currentTarget.style.animationPlayState = 'paused')} onMouseLeave={(e) => (e.currentTarget.style.animationPlayState = 'running')}>
            {loop.map((p, i) => (
              <motion.div
                key={`${p.name}-${i}`}
                className="logostrip-item"
                style={{ color: p.color }}
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              >
                <svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true">
                  {p.mark}
                </svg>
                <span>{p.name.toUpperCase()}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
