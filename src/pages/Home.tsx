
import React, { useContext } from 'react';
import { LanguageContext } from '../App';
import { HeroSection } from '../components/home/HeroSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { HotDealsSection } from '../components/home/HotDealsSection';
import { TimelineSection } from '../components/home/TimelineSection';
import { ContactSection } from '../components/home/ContactSection';
import { NewsTicker } from '../components/home/NewsTicker';

const Home = () => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <main className="min-h-screen">
      <NewsTicker />
      <HeroSection />
      <ServicesSection />
      <HotDealsSection />
      <TimelineSection />
      <ContactSection />
    </main>
  );
};

export default Home;
