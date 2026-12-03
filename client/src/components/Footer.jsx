import { useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import Logo from './Logo';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setSent(true);
    setEmail('');
    setTimeout(() => setSent(false), 3000);
  };

  const cols = [
    {
      title: 'Quick Links',
      links: ['About', 'Case Studies', 'Pricing', 'Contact'],
    },
    {
      title: 'Services',
      links: ['Energy Retrofits', 'New Eco Builds', 'Solar & Insulation', 'Indoor Air Quality'],
    },
    {
      title: 'Resources',
      links: ['Blog', 'FAQ', 'Privacy Policy', 'Terms & Conditions'],
    },
    {
      title: 'Social Media',
      links: ['Instagram', 'Facebook', 'Twitter', 'Linkedin'],
    },
  ];

  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand-col">
          <a href="#home" className="footer-logo">
            <Logo size={46} variant="stacked" id="foot" tagline="Build Better. Live Greener." onDark />
          </a>
          <p>Sustainable construction, renovation, and energy-smart home upgrades.</p>
        </div>

        <div className="footer-cols">
          {cols.map((c) => (
            <div key={c.title} className="footer-col">
              <h4>{c.title}</h4>
              {c.links.map((l) => (
                <a key={l} href="#home">{l}</a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container newsletter">
        <div className="newsletter-copy">
          <h3>Stay Informed, At Your Own Pace</h3>
          <p>Monthly guides on energy savings, green materials and renovation planning.</p>
        </div>
        <form className="newsletter-form" onSubmit={submit}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button className="btn btn-lime" type="submit">
            Subscribe <FiArrowRight />
          </button>
        </form>
        {sent && <span className="newsletter-ok">Thanks — you're subscribed!</span>}
      </div>

      <div className="container footer-bottom">
        <span>Copyright ©2026 Econext | Powered by Raddito.Agency</span>
        <div className="footer-legal">
          <a href="#home">Privacy Policy</a>
          <a href="#home">Terms Of Use</a>
        </div>
      </div>

      <div className="footer-ghost" aria-hidden="true">Sustainable Home</div>
    </footer>
  );
}