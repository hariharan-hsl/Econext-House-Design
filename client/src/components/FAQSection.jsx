import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import './FAQSection.css';

const faqs = [
  {
    q: 'How Do I Start A Home Renovation Project?',
    a: 'The first step is to share your project goals, location, and the room you want to improve. After that, the team can review your needs, discuss the scope, and guide you toward the right next step.',
  },
  {
    q: 'Do You Provide Renovation Estimates?',
    a: 'Yes. Every project starts with a free 30-minute consult followed by a written, fixed-price estimate so you know exactly what is included before any work begins.',
  },
  {
    q: 'Are You Licensed And Insured?',
    a: 'Our crews are fully certified, licensed and insured. You receive all documentation up front, along with warranties on workmanship and installed systems.',
  },
  {
    q: 'How Long Does A Renovation Usually Take?',
    a: 'Most renovation projects run four to twelve weeks depending on scope. You receive a week-by-week schedule at planning stage with clear milestones.',
  },
  {
    q: 'Can You Help With Design And Material Selection?',
    a: 'Absolutely. Our design team helps you choose layouts, finishes and materials that match your taste, budget and energy goals.',
  },
  {
    q: 'Do I Need Permits For My Renovation?',
    a: 'For structural, electrical or plumbing changes, usually yes. We handle permit applications and inspections as part of the project management service.',
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section faq" id="faqs">
      <div className="container faq-grid">
        <div className="faq-copy">
          <p className="eyebrow">FAQs</p>
          <h2 className="section-title">Questions Before You Renovate?</h2>
          <p className="section-subtitle">
            Planning a renovation comes with many questions. Here are a few answers to help you
            understand the process before getting started.
          </p>
          <a className="btn btn-primary" href="#contact">Ask a Question</a>
        </div>

        <div className="faq-list">
          {faqs.map((f, i) => (
            <div key={f.q} className={`acc-item ${open === i ? 'open' : ''}`}>
              <button className="acc-btn" onClick={() => setOpen(open === i ? -1 : i)}>
                {f.q}
                <span className="acc-icon"><FiPlus size={16} /></span>
              </button>
              <div className="acc-panel">
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}