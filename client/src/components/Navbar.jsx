import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import Logo from './Logo';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const menus = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    {
      label: 'Services',
      items: [
        { label: 'Services', href: '#services' },
        { label: 'Eco Home Construction', href: '#services' },
        { label: 'Green Renovation', href: '#services' },
        { label: 'Solar-Ready Planning', href: '#services' },
      ],
    },
    {
      label: 'Projects',
      items: [
        { label: 'Projects', href: '#projects' },
        { label: 'Modern Green Residence', href: '#projects' },
        { label: 'Solar-Ready Family Home', href: '#projects' },
      ],
    },
    {
      label: 'Pages',
      items: [
        { label: 'FAQs', href: '#faqs' },
        { label: 'Pricing', href: '#savings' },
        { label: 'Journal', href: '#journal' },
        { label: 'Contact', href: '#contact' },
      ],
    },
  ];

  return (
    <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="nav-logo">
          <Logo size={34} variant="nav" id="nav" />
        </a>

        <nav className={`nav-links ${open ? 'nav-links-open' : ''}`}>
          {menus.map((m) => (
            <div
              key={m.label}
              className="nav-item"
              onMouseEnter={() => setDropdown(m.label)}
              onMouseLeave={() => setDropdown(null)}
            >
              <a href={m.href || '#'} onClick={() => setOpen(false)}>
                {m.label}
                {m.items && <FiChevronDown size={14} />}
              </a>
              {m.items && dropdown === m.label && (
                <div className="nav-dropdown">
                  {m.items.map((it) => (
                    <a key={it.label} href={it.href} onClick={() => setOpen(false)}>
                      {it.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <a href="#contact" className="btn btn-lime nav-cta">Get Free Estimate</a>
        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>
    </header>
  );
}