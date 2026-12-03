import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import './ProcessSteps.css';

const steps = [
  {
    n: '01',
    week: 'Week 1',
    title: 'Consultation',
    text: 'Quick scheduling and fast technician response when your heating or cooling system needs urgent attention.',
    star: 'dark',
  },
  {
    n: '02',
    week: 'Week 2',
    title: 'Assessment',
    text: "On-site audit with blower door and thermal imaging to quantify what's leaking energy.",
    star: 'dark',
  },
  {
    n: '03',
    week: 'Week 3',
    title: 'Planning',
    text: 'A custom design with transparent specs, a fixed quote and projected savings.',
    star: 'dark',
  },
  {
    n: '04',
    week: 'Week 4',
    title: 'Build',
    text: 'Certified crews led by one accountable project manager from day one to handover.',
    star: 'lime',
  },
];

export default function ProcessSteps() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="process-head">
          <div>
            <p className="eyebrow">Our Process</p>
            <h2 className="section-title">Four Clear Steps. No Surprises.</h2>
          </div>
          <p className="section-subtitle">
            A proven path from first call to long-term support — designed to keep you informed,
            in control, and on budget at every stage.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              className="process-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="process-top">
                <span className={`process-star ${s.star}`}>★</span>
                <span className="process-week">{s.week}</span>
              </div>
              <span className="process-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="process-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h3>Ready to Start? Most Projects Begin with a Free 30-Minute Consult.</h3>
          </div>
          <a className="btn btn-lime" href="#contact">
            Book a Free Consultation <FiArrowRight />
          </a>
        </motion.div>
      </div>
    </section>
  );
}