import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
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
  const videoRef = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const years = useCountUp(8, 1400, inView);

  // Auto-play video when section scrolls into view (muted, loop, highest quality).
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !inView) return;
    el.play().catch(() => {});
  }, [inView]);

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

      <div className="container intro-banner">
        <video
          ref={videoRef}
          className="intro-banner-el"
          src="/videos/gemini_generated_video_090366ea.mp4"
          muted
          loop
          playsInline
          preload="auto"
          poster="https://images.unsplash.com/photo-1600596543065-94deff3c67d1?auto=format&fit=crop&w=1920&q=80"
          aria-label="House design showcase"
        />
        <div className="intro-banner-overlay">
          <div className="intro-banner-badge">
            <span className="intro-banner-dot" />
            Solar &amp; Storage Included
          </div>
          <p>Powered by clean energy — built to save you money every single month.</p>
        </div>
      </div>
    </section>
  );
}
