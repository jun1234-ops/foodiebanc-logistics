import { ArrowRight, ChevronDown } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero">
      <div className="hero-bg">
        <img
          src="Delivery-Rider.jpg"
          alt="Delivery rider"
          className="hero-bg-img"
        />
        <div className="hero-overlay" />
      </div>

      <div className="container hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          Now active in Lagos
        </div>

        <h1 className="hero-title">
          Earn ₦200,000+<br />
          <span className="hero-title-accent">Monthly.</span><br />
          No Experience Needed.
        </h1>

        <p className="hero-sub">
          Join Foodie Banc as a delivery rider. We'll train you —
          even if you can't ride yet.
        </p>

        <div className="hero-actions">
          <button className="btn-primary hero-btn" onClick={() => scrollTo('riders')}>
            Apply Now <ArrowRight size={18} />
          </button>
          <button className="btn-secondary hero-btn" onClick={() => scrollTo('partners')}>
            Partner With Us
          </button>
        </div>

        <p className="hero-social-proof">
          🏍️ Join riders already earning with us
        </p>
      </div>

      <button className="hero-scroll-hint" onClick={() => scrollTo('why-foodiebanc')} aria-label="Scroll down">
        <ChevronDown size={24} />
      </button>
    </section>
  );
}
