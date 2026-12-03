import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import './Journal.css';

const posts = [
  {
    title: 'Solar Power for Sustainable Homes',
    text: 'Clean energy is becoming one of the most important parts of modern home living. It is not only about...',
    img: 'https://preview.raddito.net/econext/wp-content/uploads/sites/238/2026/06/Solar-Power-for-Sustainable-Homes.webp',
    fallback: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Clean Energy for Smarter Homes',
    text: 'Clean energy is becoming one of the most important parts of modern home living. It is not only about...',
    img: 'https://preview.raddito.net/econext/wp-content/uploads/sites/238/2026/06/Clean-Energy.webp',
    fallback: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Green Renovation for Better Living',
    text: 'Clean energy is becoming one of the most important parts of modern home living. It is not only about...',
    img: 'https://preview.raddito.net/econext/wp-content/uploads/sites/238/2026/06/Green-Renovation.webp',
    fallback: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Healthy Homes for Everyday Comfort',
    text: 'Clean energy is becoming one of the most important parts of modern home living. It is not only about...',
    img: 'https://preview.raddito.net/econext/wp-content/uploads/sites/238/2026/06/Healthy-Homes.webp',
    fallback: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80',
  },
];

export default function Journal() {
  return (
    <section className="section journal band-cream" id="journal">
      <div className="container">
        <div className="journal-head">
          <div>
            <p className="eyebrow">Renovation Journal</p>
            <h2 className="section-title">Helpful Ideas Before You Renovate</h2>
            <p className="section-subtitle">
              Practical guides for homeowners who want to plan better, avoid confusion, and make
              smarter renovation decisions before starting a project.
            </p>
          </div>
          <a className="btn btn-outline" href="#contact">
            View All Articles <FiArrowRight />
          </a>
        </div>

        <div className="journal-grid">
          {posts.map((p, i) => (
            <motion.article
              key={p.title}
              className="journal-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
            >
              <div className="journal-img">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = p.fallback; }}
                />
              </div>
              <div className="journal-body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <a className="journal-link" href="#contact">Read More <FiArrowRight /></a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}