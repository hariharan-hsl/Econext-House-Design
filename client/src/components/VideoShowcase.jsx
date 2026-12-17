import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import AutoVideo from './AutoVideo';
import './VideoShowcase.css';

const V = (id) => `https://assets.mixkit.co/videos/${id}/${id}-720.mp4`;

const clips = [
  {
    src: V(1459),
    label: 'On site — framing the build',
    span: 'wide',
    poster:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80',
  },
  {
    src: V(21230),
    label: 'Blueprints reviewed before we break ground',
    span: 'tall',
    poster:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
  },
  {
    src: V(6788),
    label: 'Timelapse — structure to handover',
    span: 'tall',
    poster:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
  },
  {
    src: '/videos/gemini_generated_video_090366ea.mp4',
    label: 'AI-generated house design showcase',
    span: 'wide',
    poster:
      'https://images.unsplash.com/photo-1600596543065-94deff3c67d1?auto=format&fit=crop&w=1400&q=80',
  },
];

export default function VideoShowcase() {
  return (
    <section className="section vshow" id="showreel">
      <div className="container">
        <div className="vshow-head">
          <div>
            <p className="eyebrow">Showreel</p>
            <h2 className="section-title">Watch a Home Come to Life.</h2>
          </div>
          <div className="vshow-head-right">
            <p className="section-subtitle">
              Real crews, real sites — smooth autoplay clips from our latest builds. No cuts, no
              staging, just the work.
            </p>
            <a className="btn btn-outline" href="#projects">
              See Finished Projects <FiArrowRight />
            </a>
          </div>
        </div>

        <div className="vshow-grid">
          {clips.map((c, i) => (
            <motion.div
              key={c.src}
              className={`vshow-cell vshow-${c.span}`}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
            >
              <AutoVideo
                src={c.src}
                poster={c.poster}
                label={c.label}
                overlay
                ratio={c.span === 'wide' ? '16 / 9' : '4 / 5'}
                delay={i * 0.15}
                className="autovideo-framed"
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="vshow-strip"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          <AutoVideo
            src={V(4145)}
            poster="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80"
            label="Crane + houses — full site time lapse"
            overlay
            ratio="21 / 9"
            delay={0.2}
            className="autovideo-framed"
          />
        </motion.div>
      </div>
    </section>
  );
}
