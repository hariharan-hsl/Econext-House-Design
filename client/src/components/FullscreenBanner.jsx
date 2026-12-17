import { useEffect, useRef, useState } from 'react';
import './FullscreenBanner.css';

export default function FullscreenBanner() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  // Auto-play at highest quality when mounted.
  useEffect(() => {
    const el = videoRef.current;
    if (!el || playing) return;
    el.play().catch(() => {});
    setPlaying(true);
  }, [playing]);

  return (
    <section className="fullscreen-banner" aria-label="Fullscreen hero banner">
      <div className="banner-wrap">
        <video
          ref={videoRef}
          className="banner-el"
          src="/videos/gemini_generated_video_da3d6c5e.mp4"
          muted
          loop
          playsInline
          preload="auto"
          poster="https://images.unsplash.com/photo-1600596543065-94deff3c67d1?auto=format&fit=crop&w=1920&q=80"
          aria-label="House design showcase"
        />
      </div>
    </section>
  );
}
