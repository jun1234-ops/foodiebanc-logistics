import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/foodiebanc-logo.png" alt="Foodie Banc" />
            </div>
            <p className="footer-tagline">
              Fast, reliable, and affordable delivery across Lagos —
              powered by trained riders and smart routing.
            </p>
            <div className="footer-contact-list">
              <a href="tel:+234 808 179 8532" className="footer-contact-item">
                <Phone size={15} /> +234 808 179 8532
              </a>
              <a href="mailto:logistics@foodiebanc.com" className="footer-contact-item">
                <Mail size={15} /> logistics@foodiebanc.com
              </a>
              <span className="footer-contact-item">
                <MapPin size={15} /> Lagos, Nigeria
              </span>
            </div>
          </div>

          <div className="footer-links-col">
            <h4>Quick Links</h4>
            <ul>
              <li><button onClick={() => scrollTo('why-foodiebanc')}>Why Foodie Banc</button></li>
              <li><button onClick={() => scrollTo('how-it-works')}>How It Works</button></li>
              <li><button onClick={() => scrollTo('riders')}>Become a Rider</button></li>
              <li><button onClick={() => scrollTo('partners')}>Partner With Us</button></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>Company</h4>
            <ul>
              <li>
                <a href="https://foodiebanc.com" target="_blank" rel="noopener noreferrer">
                  Main Platform <ExternalLink size={12} />
                </a>
              </li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} Foodie Banc Logistics. All rights reserved.</p>
          <p className="footer-made">Part of the Foodie Banc ecosystem.</p>
        </div>
      </div>
    </footer>
  );
}
