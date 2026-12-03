import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import './SavingsPanel.css';

export default function SavingsPanel() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setInView(true),
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="section savings band-cream" id="savings">
      <div className="container savings-grid">
        <div className="savings-copy">
          <p className="eyebrow">Cost &amp; Savings</p>
          <h2 className="section-title">Eco Upgrades that Make Financial Sense.</h2>
          <p className="section-subtitle">
            Sustainable construction is not only about better materials. It is about reducing
            long-term living costs, improving comfort, and increasing the value of your home.
          </p>

          <div className="savings-stats">
            <div className="savings-stat">
              <strong>15<em>%</em></strong>
              <span>Average energy saving potential</span>
            </div>
            <div className="savings-stat">
              <strong>15<em>mo</em></strong>
              <span>Common upgrade planning window</span>
            </div>
          </div>
        </div>

        <motion.div
          ref={ref}
          className={`savings-panel ${inView ? 'in-view' : ''}`}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <div className="savings-panel-head">
            <h3>Monthly Energy View</h3>
            <span className="savings-chip">Savings Estimate</span>
          </div>

          <div className="savings-row">
            <span>Current Energy Cost</span>
            <strong>$280<em>/mo</em></strong>
          </div>
          <div className="savings-row">
            <span>After Eco Upgrade</span>
            <strong className="good">$190<em>/mo</em></strong>
          </div>
          <div className="savings-row">
            <span>Possible Monthly Savings</span>
            <strong className="good">$90<em>/mo</em></strong>
          </div>

          <div className="savings-bar">
            <div className="savings-bar-fill" />
          </div>

          <div className="savings-total">
            <span>Possible Yearly Savings</span>
            <strong>$1,080</strong>
          </div>

          <p className="savings-note">
            Exact savings depend on home size, insulation, materials, &amp; energy use. Start
            with an assessment for a clearer estimate.
          </p>
        </motion.div>
      </div>
    </section>
  );
}