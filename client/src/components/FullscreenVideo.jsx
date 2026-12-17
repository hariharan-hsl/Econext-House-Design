import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiPlay, FiPause, FiArrowRight } from 'react-icons/fi';
import './FullscreenVideo.css';

export default function FullscreenVideo() {
  const videoRef = useRef(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);

  // Play/pause when section enters viewport (smooth, bandwidth-friendly).
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (inView && playing) {
      const p = el.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } else if (!inView) {
      el.pause();
    }
  }, [inView, playing]);

  const toggle = () => setPlaying((v) => !v);

  const contentVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.9, ease: 'easeOut' },
    },
  };

  const badgeVariants = {
    hidden: { opacity: 0, y: 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: 0.15, ease: 'easeOut' },
    },
  };

  return (
    <section
      className="fullvideo"
      id="showreel"
      ref={ref}
    >
      {/* Background video — full viewport, smooth cover */}
      <div className="fullvideo-wrap">
        <video
          ref={videoRef}
          className="fullvideo-el"
          src="/videos/gemini_generated_video_090366ea.mp4"
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          poster="https://images.unsplash.com/photo-1600596543065-94deff3c67d1?auto=format&fit=crop&w=1920&q=80"
          aria-label="House design showcase"
        />
        <div className="fullvideo-shade" />
      </div>

      {/* Overlay content — animates in smoothly */}
      <motion.div
        className="fullvideo-content"
        initial="hidden"
        animate={visible ? 'show' : 'hidden'}
        variants={contentVariants}
        transition={{ duration: 0.9 }}
      >
        <div className="container">
          <motion.div className="fullvideo-badge" variants={badgeVariants} whileHover={{ scale: 1.05 }}>
            <span className="fullvideo-dot" /> Our Latest Build
          </motion.div>

          <motion.h2 className="fullvideo-title" variants={contentVariants} custom={0.1}>
            Watch a Home Come to Life.
          </motion.h2>

          <motion.p className="fullvideo-lead" variants={contentVariants} custom={0.2}>
            Real crews, real sites — smooth cinematic footage from our latest sustainable builds.
          </motion.p>

          <motion.div className="fullvideo-actions" variants={contentVariants} custom={0.3}>
            <a className="btn btn-primary" href="#contact">
              Request a Quote <FiArrowRight />
            </a>
            <a className="btn btn-outline" href="#projects">
              See Finished Projects <FiArrowRight />
            </a>
            <button
              type="button"
              className="fullvideo-toggle"
              onClick={toggle}
              aria-label={playing ? 'Pause video' : 'Play video'}
            >
              {playing ? <FiPause size={14} /> : <FiPlay size={14} />}
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="fullvideo-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <span className="fullvideo-scroll-line" />
        <span className="fullvideo-scroll-text">Scroll</span>
      </motion.div>
    </section>
  );
}
