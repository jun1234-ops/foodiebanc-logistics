import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleNav = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#" className="navbar-logo">
          <img src="/foodiebanc-logo.png" alt="Foodie Banc" />
        </a>

        <div className={`navbar-links${menuOpen ? ' open' : ''}`}>
          <button onClick={() => handleNav('riders')}>For Riders</button>
          <button onClick={() => handleNav('partners')}>For Businesses</button>
          <button onClick={() => handleNav('how-it-works')}>How It Works</button>
        </div>

        <div className="navbar-actions">
          <button className="btn-primary navbar-cta" onClick={() => handleNav('riders')}>
            Apply Now
          </button>
          <button className="hamburger" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
