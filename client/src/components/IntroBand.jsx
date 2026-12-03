import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiArrowRight, FiPlay } from 'react-icons/fi';
import './IntroBand.css';

function useCountUp(target, duration = 1400, start = false) {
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

export default function IntroBand() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const years = useCountUp(8, 1400, inView);

  return (
    <section className="section intro-band" id="about">
      <div className="container intro-grid">
        <div className="intro-left">
          <p className="eyebrow">About Us</p>
          <h2 className="section-title">
            A Construction Partner Dedicated to Building Your Smarter, Greener Homes.
          </h2>

          <div className="intro-years-row" ref={ref}>
            <div className="intro-years">
              <strong>{years}<em>+</em></strong>
              <span>Years of Experience</span>
            </div>
            <p className="intro-years-copy">
              Building sustainable, high-performance homes that stand the test of time.
            </p>
          </div>
        </div>

        <div className="intro-right">
          <p>
            We combine sustainable building methods with modern design to create homes that
            perform better and cost less to run — without compromising comfort or aesthetics.
          </p>
          <a className="btn btn-outline" href="#contact">
            More About Us <FiArrowRight />
          </a>
        </div>
      </div>

      <motion.div
        className="container intro-banner"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
      >
        <img
          src="https://preview.raddito.net/econext/wp-content/uploads/sites/238/2026/06/faq-image.webp"
          alt="Modern sustainable home with solar panels"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1800&q=80';
          }}
        />
        <button className="intro-play" aria-label="Play video">
          <FiPlay />
        </button>
        <div className="intro-banner-overlay">
          <div className="intro-banner-badge">
            <span className="intro-banner-dot" />
            Solar &amp; Storage Included
          </div>
          <p>Powered by clean energy — built to save you money every single month.</p>
        </div>
      </motion.div>
    </section>
  );
}