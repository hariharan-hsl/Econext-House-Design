import { motion } from 'framer-motion';
import './BrandsMarquee.css';

const brands = [
  'Atlas Build Co.',
  'Northline Studio',
  'Forma Materials',
  'Oak & Steel',
  'Lumen Architects',
  'Summit Homes',
  'BluePeak Supply',
  'Evergreen Interiors',
];

export default function BrandsMarquee() {
  const loop = [...brands, ...brands];

  return (
    <section className="brands-section" aria-label="Trusted brands">
      <div className="container brands-head">
        <p className="eyebrow">Trusted By</p>
        <h3 className="brands-title">Brands and partners we build with</h3>
      </div>
      <div className="brands-marquee" role="presentation">
        <motion.div
          className="brands-track"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
        >
          {loop.map((name, idx) => (
            <div className="brand-pill" key={`${name}-${idx}`}>
              <span className="brand-dot" />
              <span>{name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}