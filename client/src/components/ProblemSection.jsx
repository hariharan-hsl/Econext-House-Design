import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import './ProblemSection.css';

const problems = [
  {
    title: 'High Energy Bills',
    text: 'Inefficient systems waste 30–40% of what you pay every month.',
    icon: '⚡',
  },
  {
    title: 'Poor Insulation',
    text: 'Drafty walls and thin windows turn comfort into a daily battle.',
    icon: '🏠',
  },
  {
    title: 'Bad Air Quality',
    text: 'Stale indoor air and hidden moisture affect health every day.',
    icon: '🌿',
  },
];

const benefits = [
  {
    title: 'Lower Energy Bills',
    text: 'Cut monthly utility costs by 30–60% with high-performance insulation, heat pumps, and smart controls engineered as one system.',
  },
  {
    title: 'Healthier Living',
    text: 'Continuous filtered ventilation and low-VOC materials keep indoor air clean, dry, and comfortable all year round.',
  },
  {
    title: 'Higher Property Value',
    text: 'Certified performance and documented savings make your home more attractive to buyers and appraisers.',
  },
  {
    title: 'Eco-friendly Material',
    text: 'Responsibly sourced timber, recycled insulation and low-waste planning reduce the footprint of your build.',
  },
];

export default function ProblemSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section problem" id="why">
      {/* The Problem */}
      <div className="container">
        <div className="problem-head">
          <p className="eyebrow">The Problem</p>
          <h2 className="section-title">Most Homes Weren't Built For How We Live Now.</h2>
          <p className="section-subtitle">
            Rising bills, inconsistent comfort, and poor air quality aren't just annoyances —
            they're signs your home is leaking energy and value.
          </p>
        </div>

        <div className="problem-grid">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              className="problem-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <div className="problem-icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Why Econext */}
      <div className="container why-grid">
        <div className="why-copy">
          <p className="eyebrow">Why Econext</p>
          <h2 className="section-title">Engineered as a System, Not a Patch.</h2>
          <p className="section-subtitle">
            Every Econext home is engineered as a system — envelope, energy, air and materials
            working together to deliver real performance you can measure on your utility bill.
          </p>
          <a className="btn btn-outline" href="#contact">Learn More</a>

          <div className="why-acc">
            {benefits.map((b, i) => (
              <div key={b.title} className={`acc-item ${open === i ? 'open' : ''}`}>
                <button className="acc-btn" onClick={() => setOpen(open === i ? -1 : i)}>
                  {b.title}
                  <span className="acc-icon"><FiPlus size={16} /></span>
                </button>
                <div className="acc-panel">
                  <p>{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="why-images">
          <div className="why-img why-img-1">
            <img
              src="https://preview.raddito.net/econext/wp-content/uploads/sites/238/2026/06/faq-image-2.webp"
              alt="Filtered ventilation"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src =
                  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80';
              }}
            />
            <span className="why-tag">Continuous Filtered Ventilation, Low-VOC</span>
          </div>
          <div className="why-img why-img-2">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
              alt="Warm bright interior"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}