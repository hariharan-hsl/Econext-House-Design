import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import './CTABand.css';

export default function CTABand() {
  return (
    <section className="cta-band">
      <div className="cta-bg" aria-hidden="true" />
      <motion.div
        className="container cta-inner"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55 }}
      >
        <h2 className="cta-title">Ready to Live in a Home That Works for You?</h2>
        <p>Free, no-obligation estimate from a certified eco builder in your area.</p>
        <a className="btn btn-lime" href="#contact">
          Get Your Free Estimate <FiArrowRight />
        </a>
      </motion.div>
    </section>
  );
}