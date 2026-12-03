import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiArrowLeft, FiArrowRight, FiMaximize2 } from 'react-icons/fi';
import './Gallery.css';

/* Explicit areas so the grid tiles a full 4x4 with zero holes (desktop "All" view).
   Verified cell map:
     a a b c
     a a d d
     e f f g
     e h h g
*/
const shots = [
  {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    title: 'Glass House Extension',
    tag: 'Exterior',
    area: 'a',
  },
  {
    src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
    title: 'Open-Plan Living',
    tag: 'Interior',
    area: 'd',
  },
  {
    src: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=80',
    title: 'Solar Array',
    tag: 'Energy',
    area: 'b',
  },
  {
    src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
    title: 'Poolside Residence',
    tag: 'Exterior',
    area: 'c',
  },
  {
    src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80',
    title: 'Warm Minimal Bedroom',
    tag: 'Interior',
    area: 'e',
  },
  {
    src: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1400&q=80',
    title: 'Kitchen Craft',
    tag: 'Interior',
    area: 'f',
  },
  {
    src: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1400&q=80',
    title: 'Timber Stair Detail',
    tag: 'Detail',
    area: 'g',
  },
  {
    src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80',
    title: 'Suburban Build',
    tag: 'Exterior',
    area: 'h',
  },
];

const filters = ['All', 'Exterior', 'Interior', 'Energy', 'Detail'];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(null);

  const list = filter === 'All' ? shots : shots.filter((s) => s.tag === filter);
  const idx = open === null ? -1 : list.findIndex((s) => s.src === open.src);

  const step = (dir) => {
    if (idx < 0) return;
    setOpen(list[(idx + dir + list.length) % list.length]);
  };

  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <div className="gallery-head">
          <div>
            <p className="eyebrow">Gallery</p>
            <h2 className="section-title">Details Worth Looking At Twice.</h2>
          </div>
          <div className="gallery-filters">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                className={`gallery-chip ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          className={`gallery-grid ${filter === 'All' ? 'gallery-grid-areas' : ''}`}
          layout
        >
          <AnimatePresence mode="popLayout">
            {list.map((s, i) => (
              <motion.button
                key={s.src}
                type="button"
                layout
                className="gallery-cell"
                style={filter === 'All' ? { gridArea: s.area } : undefined}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: i * 0.03 }}
                onClick={() => setOpen(s)}
                aria-label={`Open ${s.title}`}
              >
                <img src={s.src} alt={s.title} loading="lazy" />
                <span className="gallery-cell-shade" />
                <span className="gallery-cell-meta">
                  <span className="gallery-cell-tag">{s.tag}</span>
                  <span className="gallery-cell-title">{s.title}</span>
                </span>
                <span className="gallery-cell-zoom">
                  <FiMaximize2 size={16} />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              className="gallery-lightbox-inner"
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={open.src} alt={open.title} />
              <div className="gallery-lightbox-bar">
                <div>
                  <span className="gallery-cell-tag">{open.tag}</span>
                  <h3>{open.title}</h3>
                </div>
                <div className="gallery-lightbox-nav">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous">
                    <FiArrowLeft />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Next">
                    <FiArrowRight />
                  </button>
                  <button type="button" onClick={() => setOpen(null)} aria-label="Close">
                    <FiX />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
