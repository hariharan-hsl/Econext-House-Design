import { useEffect, useRef, useState } from 'react';
import { FiPlay, FiPause } from 'react-icons/fi';
import './AutoVideo.css';

/**
 * Smooth autoplaying background/showcase video.
 * - muted + loop + playsInline (required for autoplay in all browsers)
 * - only plays while on screen (saves bandwidth)
 * - user can pause/play with the floating control
 */
export default function AutoVideo({
  src,
  poster,
  className = '',
  ratio = '16 / 9',
  controls = true,
  overlay = false,
  label,
  delay = 0,
}) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);

  // Play only when scrolled into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Respect the user's pause toggle + visibility.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (visible && playing) {
      const p = el.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } else {
      el.pause();
    }
  }, [visible, playing]);

  const toggle = () => setPlaying((v) => !v);

  return (
    <div
      className={`autovideo ${className} ${overlay ? 'autovideo-overlay' : ''}`}
      style={{ aspectRatio: ratio }}
    >
      <video
        ref={ref}
        className="autovideo-el"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        tabIndex={-1}
        aria-hidden="true"
      />
      {overlay && <span className="autovideo-shade" aria-hidden="true" />}

      {label && (
        <span className="autovideo-label" style={{ animationDelay: `${delay}s` }}>
          {label}
        </span>
      )}

      {controls && (
        <button
          type="button"
          className="autovideo-btn"
          onClick={toggle}
          aria-label={playing ? 'Pause video' : 'Play video'}
        >
          {playing ? <FiPause size={15} /> : <FiPlay size={15} />}
        </button>
      )}
    </div>
  );
}
