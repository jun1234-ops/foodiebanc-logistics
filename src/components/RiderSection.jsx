import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import './RiderSection.css';

const RIDER_FORM_URL = 'https://script.google.com/macros/s/AKfycbwcE1WYU6d8G0ppESoXQdT4-7Bdvpt6IrcXuhrthvABaFVu190T0Xwqsbm9nqrHQSU-AA/exec';

export default function RiderSection() {
  const [form, setForm] = useState({ fullName: '', phone: '', location: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required.';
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
      await fetch(RIDER_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestType: 'Become a Rider',
          fullName: form.fullName,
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
    <section className="rider-section" id="riders">
      <div className="container">
        <div className="rider-inner">

          <div className="rider-pitch">
            <span className="section-label">For Riders</span>
            <h2 className="rider-pitch-title">
              Ready to Start<br />Earning?
            </h2>
            <p className="rider-pitch-sub">
              You don't need experience. You don't need your own bike right now.
              Just show up — we'll handle the rest.
            </p>

            <div className="rider-pitch-img">
              <img
                src="Rider-photo.jpg"
                alt="Delivery rider"
              />
              <div className="rider-pitch-img-badge">
                <span>🏍️</span>
                <div>
                  <strong>Active in Lagos</strong>
                  <span>Training spots available</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rider-form-col">
            <div className="inline-form-card">
              {submitted ? (
                <div className="form-success">
                  <div className="form-success-icon">
                    <CheckCircle2 size={44} />
                  </div>
                  <h3>Application Received!</h3>
                  <p>
                    We'll reach out to you shortly to schedule your
                    <strong> free training session</strong>.
                  </p>
                </div>
              ) : (
                <>
                  <div className="inline-form-header">
                    <h3>Submit Your Application</h3>
                    <p>Takes less than 60 seconds. No CV needed.</p>
                  </div>

                  <div className="inline-form-fields">
                    <div className="field-group">
                      <label className="field-label">Full Name <span className="field-req">*</span></label>
                      <input
                        type="text"
                        className={`field-input${errors.fullName ? ' error' : ''}`}
                        placeholder="e.g. Emeka Okafor"
                        value={form.fullName}
                        onChange={e => handleChange('fullName', e.target.value)}
                      />
                      {errors.fullName && <span className="field-error">{errors.fullName}</span>}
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
                      <label className="field-label">Location / Area <span className="field-req">*</span></label>
                      <input
                        type="text"
                        className={`field-input${errors.location ? ' error' : ''}`}
                        placeholder="e.g. Surulere, Lagos"
                        value={form.location}
                        onChange={e => handleChange('location', e.target.value)}
                      />
                      {errors.location && <span className="field-error">{errors.location}</span>}
                    </div>

                    <button
                      className="btn-primary inline-form-submit"
                      onClick={handleSubmit}
                      disabled={submitting}
                    >
                      {submitting
                        ? <><Loader2 size={16} className="spin" /> Submitting...</>
                        : 'Submit Application'}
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