import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import './StatsTestimonials.css';

function useCountUp(target, duration = 1200, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      setValue(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration, start]);
  return value;
}

function Stat({ label, to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const val = useCountUp(to, 1400, inView);
  return (
    <div className="stat-card liquid-card" ref={ref}>
      <h3>{val}{suffix}</h3>
      <p>{label}</p>
    </div>
  );
}

const testimonials = [
  {
    name: 'Alicia Gomez',
    role: 'Homeowner',
    text: 'They made the entire build feel organized and calm. The quality and communication were excellent.',
  },
  {
    name: 'Daniel Park',
    role: 'Developer',
    text: 'A reliable team with strong attention to detail. Every milestone was clear and on schedule.',
  },
  {
    name: 'Rina Patel',
    role: 'Interior Partner',
    text: 'Beautiful execution and thoughtful design choices. Our clients loved the result.',
  },
];

export default function StatsTestimonials() {
  return (
    <section className="section stats-section" id="testimonials">
      <div className="container">
        <div className="stats-grid">
          <Stat to={320} suffix="+" label="Projects Delivered" />
          <Stat to={18} suffix="+" label="Years Experience" />
          <Stat to={96} suffix="%" label="On-Time Delivery" />
          <Stat to={42} suffix="+" label="Specialists" />
        </div>

        <div className="testimonials-head">
          <div>
            <p className="eyebrow">Testimonials</p>
            <h2 className="section-title">Trusted by homeowners and partners.</h2>
          </div>
          <p className="section-subtitle">
            We prioritize transparency, craftsmanship, and a smooth experience from start to finish.
          </p>
        </div>

        <div className="grid testimonials-grid">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="card testimonial-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <p className="testimonial-text">“{t.text}”</p>
              <div className="testimonial-author">
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}