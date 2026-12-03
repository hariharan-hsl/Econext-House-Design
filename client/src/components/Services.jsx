import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import './Services.css';

const services = [
  {
    n: '01',
    title: 'Eco Home Construction',
    text: 'New homes planned around natural light, clean energy, and efficient living.',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    n: '02',
    title: 'Green Renovation',
    text: 'Upgrade older homes with better materials, smarter layouts, and lower waste.',
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    n: '03',
    title: 'Solar-Ready Planning',
    text: 'Prepare your home for cleaner energy systems and long-term energy savings.',
    img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
  },
];

export default function Services() {
  return (
    <section className="section services band-cream" id="services">
      <div className="container">
        <div className="services-head">
          <div>
            <p className="eyebrow">Services</p>
            <h2 className="section-title">Comprehensive Sustainable Services for Modern Homeowners.</h2>
          </div>
          <a className="btn btn-primary" href="#contact">
            View All Services <FiArrowRight />
          </a>
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              className="service-card"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
            >
              <div className="service-img">
                <img src={s.img} alt={s.title} loading="lazy" />
                <span className="service-n">{s.n}</span>
              </div>
              <div className="service-body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a className="service-link" href="#contact">
                  See All Details <FiArrowRight />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}