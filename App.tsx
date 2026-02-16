
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PainSection from './components/PainSection';
import UrgencySection from './components/UrgencySection';
import MethodSection from './components/MethodSection';
import ExpertSection from './components/ExpertSection';
import OfferSection from './components/OfferSection';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';

const App: React.FC = () => {
  useEffect(() => {
    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach((el) => observer.observe(el));
    return () => fadeElements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <main className="relative min-h-screen bg-[#1A1A1D] grid-pattern">
      <Header />
      <Hero />
      <PainSection />
      <UrgencySection />
      <MethodSection />
      <ExpertSection />
      <OfferSection />
      <Footer />
      <CookieBanner />
    </main>
  );
};

export default App;
