import { ClipboardList, GraduationCap, Wallet } from 'lucide-react';
import './HowItWorks.css';

const steps = [
  {
    icon: <ClipboardList size={28} />,
    number: '01',
    title: 'Apply Online',
    desc: 'Fill out our quick 3-field form below. No CV, no stress — just your name, number, and area.',
  },
  {
    icon: <GraduationCap size={28} />,
    number: '02',
    title: 'Get Trained',
    desc: "We'll contact you and bring you in for free rider training. We handle everything — even if you're starting from zero.",
  },
  {
    icon: <Wallet size={28} />,
    number: '03',
    title: 'Start Earning',
    desc: 'Once you\'re ready, go live on the Foodie Banc network and start earning ₦200,000+ monthly.',
  },
];

export default function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <div className="hiw-header">
          <span className="section-label">Simple Process</span>
          <h2 className="section-title">How It Works</h2>
          <p className="section-sub">Three steps. That's all it takes to start your new income.</p>
        </div>

        <div className="hiw-steps">
          {steps.map((step, i) => (
            <div className="hiw-step" key={i}>
              <div className="step-top">
                <div className="step-number-badge">{step.number}</div>
                {i < steps.length - 1 && <div className="step-line" />}
              </div>
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
