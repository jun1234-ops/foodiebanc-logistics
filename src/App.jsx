import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyFoodieBanc from './components/WhyFoodieBanc';
import HowItWorks from './components/HowItWorks';
import RiderSection from './components/RiderSection';
import PartnerSection from './components/PartnerSection';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyFoodieBanc />
        <HowItWorks />
        <RiderSection />
        <PartnerSection />
      </main>
      <Footer />
    </>
  );
}
