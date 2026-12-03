import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import './TestimonialsCarousel.css';

const testimonials = [
  {
    name: 'Michael R.',
    role: 'Homeowner',
    text: 'Our AC stopped working during the hottest week of summer, and Econext responded the same day. The technician was professional, explained everything clearly, and had our system running again faster than expected.',
  },
  {
    name: 'Sarah L.',
    role: 'Homeowner',
    text: 'The assessment showed exactly where we were losing energy. Two months after the retrofit our bill dropped by a third — and the house is finally warm in winter.',
  },
  {
    name: 'David K.',
    role: 'Property Developer',
    text: 'Clear process, fixed quote, no surprises. One project manager from first call to handover made a complex build feel genuinely simple.',
  },
  {
    name: 'Priya N.',
    role: 'Architect Partner',
    text: 'Beautiful execution and thoughtful material choices. Their thermal imaging reports are the most thorough I have seen from a contractor.',
  },
];

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const current = useMemo(() => testimonials[index], [index]);

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <div className="tc-head">
          <div>
            <p className="eyebrow">Client Stories</p>
            <h2 className="section-title">Results Clients Can Feel — and Measure.</h2>
          </div>
          <div className="tc-controls">
            <button className="tc-btn" onClick={prev} aria-label="Previous testimonial">
              <FiArrowLeft />
            </button>
            <button className="tc-btn" onClick={next} aria-label="Next testimonial">
              <FiArrowRight />
            </button>
          </div>
        </div>

        <div className="tc-shell">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              className="tc-card"
              initial={{ opacity: 0, x: 26 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -26 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <div className="tc-stars">★★★★★</div>
              <p className="tc-quote">{current.text}</p>
              <div className="tc-author">
                <span className="tc-avatar">{current.name.charAt(0)}</span>
                <div>
                  <strong>{current.name}</strong>
                  <span>{current.role}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="tc-dots">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                className={`tc-dot ${i === index ? 'active' : ''}`}
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}