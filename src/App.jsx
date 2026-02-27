import { useEffect } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import Features from './components/Features';
import DashboardPreview from './components/DashboardPreview';
import Pricing from './components/Pricing';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
        }
      });
    }, {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    });

    const hiddenElements = document.querySelectorAll('.reveal-on-scroll');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      {/* Background radial orbs */}
      <div className="bg-orb orb-top"></div>
      <div className="bg-orb orb-bottom"></div>
      <div className="vignette"></div>

      <div className="main-wrapper">
        <div className="main-container">
          <Navbar />
          <Hero />

          <div className="reveal-on-scroll">
            <TrustedBy />
          </div>

          <div className="reveal-on-scroll">
            <Features />
          </div>

          <div className="reveal-on-scroll">
            <DashboardPreview />
          </div>

          <div className="reveal-on-scroll">
            <Pricing />
          </div>
        </div>
      </div>

      {/* Sections outside main container for full-width bleeding if needed */}
      <div className="reveal-on-scroll">
        <FinalCTA />
      </div>
      <Footer />

      <div className="developer-watermark">
        made by devKetanGoswami
      </div>
    </>
  );
}

export default App;
