import { motion } from 'framer-motion';
import './About.css';

export default function About() {
  return (
    <section className="section about" id="about-detail">
      <div className="container about-grid">
        <motion.div
          className="about-media card"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <img
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80"
            alt="Design team at work"
          />
        </motion.div>
        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="eyebrow">About Our Studio</p>
          <h2 className="section-title">We build with intention and detail.</h2>
          <p className="section-subtitle">
            Our team blends architecture, interior design, and construction management to deliver homes that feel balanced, functional, and timeless.
          </p>
          <div className="about-list">
            <div>
              <h4>Dedicated project leads</h4>
              <p>One point of contact from concept to completion.</p>
            </div>
            <div>
              <h4>Quality-first process</h4>
              <p>Detailed planning, trusted trades, and consistent site reviews.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}