import { useLayoutEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiPlay } from 'react-icons/fi';
import gsap from 'gsap';
import HouseScene from './HouseScene';
import './Hero.css';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.1 + i * 0.08, ease: 'easeOut' } }),
};

const stats = [
  { value: '15', suffix: '%', label: 'Energy Saving' },
  { value: '120', suffix: '+', label: 'Projects Completed' },
  { value: '15', suffix: '+', label: 'Client Reviews' },
];

export default function Hero() {
  const ghost = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ghost.current,
        { xPercent: -2, opacity: 0.85 },
        { xPercent: 2, opacity: 1, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut' }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-ghost" ref={ghost} aria-hidden="true">Sustainable Home</div>

      <div className="container hero-grid">
        <motion.div className="hero-content" initial="hidden" animate="show">
          <motion.span className="hero-eyebrow" variants={fadeUp} custom={0}>
            <span className="hero-eyebrow-dot" />
            Sustainable Homes for Modern Living
          </motion.span>

          <motion.h1 className="hero-title" variants={fadeUp} custom={1}>
            Build a Home That Saves Energy
          </motion.h1>

          <motion.p className="hero-lead" variants={fadeUp} custom={2}>
            Fast, reliable heating and cooling with certified technicians, same-day service,
            and trusted local support for homes and businesses.
          </motion.p>

          <motion.div className="hero-stats" variants={fadeUp} custom={3}>
            {stats.map((s) => (
              <div className="hero-stat" key={s.label}>
                <strong>{s.value}<em>{s.suffix}</em></strong>
                <span>{s.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div className="hero-actions" variants={fadeUp} custom={4}>
            <a className="btn btn-primary" href="#contact">
              Request a Quote <FiArrowRight />
            </a>
            <a className="btn btn-outline" href="#projects">
              <FiPlay /> View Projects
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="hero-scene-wrap">
            <div className="hero-scene-badge">360° Rotating 3D Home</div>
            <HouseScene />
          </div>

          <motion.div
            className="hero-feature-card"
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
          >
            <div className="hero-feature-icon"><FiPlay /></div>
            <div>
              <p className="hero-feature-title">Modern Eco Home</p>
              <p className="hero-feature-text">Clean Energy. Built for tomorrow.</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}