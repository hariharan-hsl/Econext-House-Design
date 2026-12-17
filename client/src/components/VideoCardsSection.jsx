import { useRef, useState, useEffect } from 'react';
import { FiPlay, FiPause, FiArrowRight } from 'react-icons/fi';
import './VideoCardsSection.css';

const videos = [
  {
    id: '1',
    src: '/videos/gemini_generated_video_da3d6c5e.mp4',
    poster:
      'https://images.unsplash.com/photo-1600596543065-94deff3c67d1?auto=format&fit=crop&w=800&q=80',
    title: 'Sustainable Home Build',
    subtitle: 'Eco-friendly construction with solar integration',
    text:
      'Modern sustainable homes built with clean energy solutions. Designed for efficiency, comfort, and long-term value.',
    cta: 'View Project',
  },
  {
    id: '2',
    src: '/videos/gemini_generated_video_090366ea.mp4',
    poster:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    title: 'Framing the Build',
    subtitle: 'On-site construction progress',
    text:
      'Our expert crew frames the structure with precision. Every beam placed for strength and durability.',
    cta: 'See Details',
  },
  {
    id: '3',
    src: '/videos/gemini_generated_video_da3d6c5e.mp4',
    poster:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    title: 'Blueprint Review',
    subtitle: 'Planning before breaking ground',
    text:
      'Detailed blueprints reviewed with clients before construction begins. Transparency from day one.',
    cta: 'Learn More',
  },
];

function VideoCard({ video }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (playing) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [playing]);

  const toggle = () => setPlaying((v) => !v);

  return (
    <article
      className={`vc-card ${hovered ? 'vc-card-hover' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="vc-media-wrap">
        <video
          ref={ref}
          className="vc-video"
          src={video.src}
          poster={video.poster}
          muted
          loop
          playsInline
          preload="auto"
          aria-label={video.title}
        />
        <div className="vc-overlay" />
        <button
          type="button"
          className={`vc-play-btn ${playing ? 'vc-playing' : ''}`}
          onClick={toggle}
          aria-label={playing ? 'Pause video' : 'Play video'}
        >
          {playing ? <FiPause size={20} /> : <FiPlay size={20} />}
        </button>
      </div>

      <div className="vc-content">
        <div className="vc-meta">
          <span className="vc-badge">{video.subtitle}</span>
        </div>
        <h3 className="vc-title">{video.title}</h3>
        <p className="vc-text">{video.text}</p>
        <a href="#contact" className="vc-cta">
          {video.cta} <FiArrowRight size={16} />
        </a>
      </div>
    </article>
  );
}

export default function VideoCardsSection() {
  return (
    <section className="vc-section" id="video-cards">
      <div className="container">
        <div className="vc-header">
          <div className="vc-header-text">
            <p className="eyebrow">Our Work</p>
            <h2 className="section-title">Featured Builds in Motion</h2>
            <p className="vc-lead">
              Watch our latest sustainable home projects come to life — from foundation to finish.
            </p>
          </div>
        </div>

        <div className="vc-grid">
          {videos.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      </div>
    </section>
  );
}
