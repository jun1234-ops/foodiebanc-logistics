import { Banknote, GraduationCap, Clock } from 'lucide-react';
import './WhyFoodieBanc.css';

const cards = [
  {
    icon: <Banknote size={30} />,
    title: 'Earn ₦200,000+ Monthly',
    desc: 'Real income, real fast. Our riders earn competitive pay per delivery — the more you ride, the more you make.',
  },
  {
    icon: <GraduationCap size={30} />,
    title: 'Free Rider Training',
    desc: "Never ridden before? No problem. We train you from scratch — even if you can't ride yet. Zero experience needed.",
  },
  {
    icon: <Clock size={30} />,
    title: 'Flexible Hours',
    desc: 'You set your schedule. Ride in the morning, evening, or full-time. Foodie Banc works around your life.',
  },
];

export default function WhyFoodieBanc() {
  return (
    <section className="why-fb" id="why-foodiebanc">
      <div className="container">
        <div className="why-fb-header">
          <span className="section-label">Why Foodie Banc?</span>
          <h2 className="section-title">More Than Just a Delivery Job</h2>
          <p className="section-sub">
            We're building the most rider-friendly logistics company in Nigeria. Here's what that means for you.
          </p>
        </div>

        <div className="why-fb-cards">
          {cards.map((c, i) => (
            <div className="why-fb-card" key={i}>
              <div className="why-fb-icon">{c.icon}</div>
              <h3 className="why-fb-title">{c.title}</h3>
              <p className="why-fb-desc">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
