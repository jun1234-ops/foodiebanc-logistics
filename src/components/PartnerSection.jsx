import { useState } from 'react';
import { CheckCircle2, Loader2, Truck, Clock, BadgePercent, Users } from 'lucide-react';
import './PartnerSection.css';

const PARTNER_FORM_URL = 'https://script.google.com/macros/s/AKfycbwcE1WYU6d8G0ppESoXQdT4-7Bdvpt6IrcXuhrthvABaFVu190T0Xwqsbm9nqrHQSU-AA/exec';

const benefits = [
  {
    icon: <Truck size={22} />,
    title: 'Stop Stressing About Deliveries',
    desc: 'We handle your last-mile so you can focus on running your business.',
  },
  {
    icon: <BadgePercent size={22} />,
    title: 'Reduce Delivery Costs',
    desc: 'Volume pricing means the more you ship, the less you pay per order.',
  },
  {
    icon: <Clock size={22} />,
    title: 'Faster, Reliable Fulfilment',
    desc: 'Same-day deliveries across Yaba, Surulere, and the wider Lagos area.',
  },
  {
    icon: <Users size={22} />,
    title: 'Grow Your Customer Base',
    desc: "Reach more customers by offering delivery. Don't let distance cost you sales.",
  },
];

const whoIsThisFor = [
  { emoji: '🍽️', label: 'Restaurants & Food Vendors' },
  { emoji: '🛒', label: 'Supermarkets & Groceries' },
  { emoji: '💊', label: 'Pharmacies' },
  { emoji: '📦', label: 'E-commerce & Retail Stores' },
  { emoji: '🏢', label: 'Corporate & Office Catering' },
  { emoji: '🧴', label: 'FMCG & Consumer Goods' },
];

export default function PartnerSection() {
  const [form, setForm] = useState({ businessName: '', phone: '', location: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.businessName.trim()) e.businessName = 'Business name is required.';
    if (!form.phone.trim()) e.phone = 'Phone number is required.';
    if (!form.location.trim()) e.location = 'Location is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitting(true);

    try {
      await fetch(PARTNER_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestType: 'Business Partnership',
          businessName: form.businessName,
          phone: form.phone,
          location: form.location,
        }),
      });
    } catch (err) {
      console.error('Submission error:', err);
    }

    setSubmitting(false);
    setSubmitted(true);
  };
  return (
    <section className="partner-section" id="partners">
      <div className="container">

        {/* Section header */}
        <div className="partner-header">
          <span className="section-label partner-label">For Businesses</span>
          <h2 className="section-title">
            Stop Stressing About Deliveries.<br />
            <span className="partner-title-accent">Let Us Handle It.</span>
          </h2>
          <p className="section-sub">
            Foodie Banc Logistics is the delivery partner for vendors and businesses
            in Yaba, Surulere, and across Lagos. Fast, affordable, and reliable.
          </p>
        </div>

        {/* Who is this for */}
        <div className="partner-who">
          <p className="partner-who-label">Who is this for?</p>
          <div className="partner-who-grid">
            {whoIsThisFor.map((w, i) => (
              <div className="partner-who-card" key={i}>
                <span className="who-emoji">{w.emoji}</span>
                <span className="who-label">{w.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits + Form */}
        <div className="partner-inner">

          {/* Left — benefits */}
          <div className="partner-benefits-col">
            <h3 className="partner-benefits-title">What You Get</h3>
            <div className="partner-benefits-list">
              {benefits.map((b, i) => (
                <div className="partner-benefit" key={i}>
                  <div className="benefit-icon">{b.icon}</div>
                  <div>
                    <strong>{b.title}</strong>
                    <p>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social proof image */}
            <div className="partner-img-wrap">
              <img
                src="Partnership.jpg"
                alt="Business delivery partnership"
              />
              <div className="partner-img-tag">
                <span className="p-tag-num">Yaba & Surulere</span>
                <span className="p-tag-sub">Primary coverage zones</span>
              </div>
            </div>
          </div>

          {/* Right — inline form */}
          <div className="partner-form-col">
            <div className="inline-form-card partner-form-card">
              {submitted ? (
                <div className="form-success">
                  <div className="form-success-icon">
                    <CheckCircle2 size={44} />
                  </div>
                  <h3>Request Received!</h3>
                  <p>
                    Our team will contact you within <strong>24 hours</strong> to
                    discuss a delivery plan for your business.
                  </p>
                </div>
              ) : (
                <>
                  <div className="inline-form-header">
                    <h3>Get Started as a Partner</h3>
                    <p>Tell us about your business — takes under a minute.</p>
                  </div>

                  <div className="inline-form-fields">
                    <div className="field-group">
                      <label className="field-label">Business Name <span className="field-req">*</span></label>
                      <input
                        type="text"
                        className={`field-input${errors.businessName ? ' error' : ''}`}
                        placeholder="e.g. Mama Cass Restaurant"
                        value={form.businessName}
                        onChange={e => handleChange('businessName', e.target.value)}
                      />
                      {errors.businessName && <span className="field-error">{errors.businessName}</span>}
                    </div>

                    <div className="field-group">
                      <label className="field-label">Phone Number <span className="field-req">*</span></label>
                      <input
                        type="tel"
                        className={`field-input${errors.phone ? ' error' : ''}`}
                        placeholder="e.g. 08012345678"
                        value={form.phone}
                        onChange={e => handleChange('phone', e.target.value)}
                      />
                      {errors.phone && <span className="field-error">{errors.phone}</span>}
                    </div>

                    <div className="field-group">
                      <label className="field-label">Business Location <span className="field-req">*</span></label>
                      <input
                        type="text"
                        className={`field-input${errors.location ? ' error' : ''}`}
                        placeholder="e.g. Yaba, Lagos"
                        value={form.location}
                        onChange={e => handleChange('location', e.target.value)}
                      />
                      {errors.location && <span className="field-error">{errors.location}</span>}
                    </div>

                    <button
                      className="btn-green inline-form-submit"
                      onClick={handleSubmit}
                      disabled={submitting}
                    >
                      {submitting
                        ? <><Loader2 size={16} className="spin" /> Submitting...</>
                        : 'Request a Partnership'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
