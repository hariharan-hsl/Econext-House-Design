import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiArrowRight } from 'react-icons/fi';
import './Projects.css';

const projects = [
  {
    title: 'Modern Green Residence',
    tag: 'Case Study',
    text: 'Insulation upgrade, passive lighting, and low-waste material planning.',
    badge: '28% Less Energy Waste',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    fallback: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Solar-Ready Family Home',
    tag: 'New Build',
    text: 'Future-focused energy solar planning with modern comfort.',
    badge: '28% Less Energy Waste',
    img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=80',
    fallback: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Forest Cabin Rebuild',
    tag: 'Renovation',
    text: 'Safer finishes, ventilation updates, and comfortable living spaces.',
    badge: '28% Less Energy Waste',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
    fallback: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80',
  },
];

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section className="section projects band-cream" id="projects">
      <div className="container">
        <div className="projects-head">
          <div>
            <p className="eyebrow">Featured Projects</p>
            <h2 className="section-title">Homes that Perform — and Feel Like Home.</h2>
          </div>
          <a className="btn btn-outline" href="#contact">
            View All Projects <FiArrowRight />
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              className="project-card"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -8 }}
              onClick={() => setActive(p)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setActive(p)}
            >
              <div className="project-image-wrap">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = p.fallback; }}
                />
                <span className="project-badge">{p.badge}</span>
                <div className="project-overlay"><span>View Project</span></div>
              </div>
              <div className="project-info">
                <span className="project-tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="project-modal"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="project-modal-close" onClick={() => setActive(null)} aria-label="Close">
                <FiX />
              </button>
              <img
                src={active.img}
                alt={active.title}
                onError={(e) => { e.currentTarget.src = active.fallback; }}
              />
              <div className="project-modal-body">
                <span className="project-tag">{active.tag}</span>
                <h3>{active.title}</h3>
                <p>{active.text}</p>
                <span className="project-badge static">{active.badge}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}