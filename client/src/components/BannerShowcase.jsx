import { motion } from 'framer-motion';
import './BannerShowcase.css';

const banners = [
  {
    title: 'Design Consultations',
    text: 'Personalized planning sessions to shape your vision.',
    img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Premium Materials',
    text: 'Carefully sourced finishes that stand the test of time.',
    img: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Turnkey Delivery',
    text: 'From permits to handover, we manage every detail.',
    img: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80',
  },
];

export default function BannerShowcase() {
  return (
    <section className="section banner-showcase" id="highlights">
      <div className="container">
        <div className="banner-head">
          <div>
            <p className="eyebrow">Signature Highlights</p>
            <h2 className="section-title">Banner moments that define our process.</h2>
          </div>
          <p className="section-subtitle">
            A quick look at how we guide, source, and deliver with a refined, transparent approach.
          </p>
        </div>
        <div className="banner-grid">
          {banners.map((b, i) => (
            <motion.div
              key={b.title}
              className="banner-card liquid-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="banner-image">
                <img src={b.img} alt={b.title} loading="lazy" />
              </div>
              <div className="banner-body">
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}