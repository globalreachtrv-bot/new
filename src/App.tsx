
import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from './pages/Index';
import Hotels from './pages/Hotels';
import Flights from './pages/Flights';
import Cars from './pages/Cars';
import Visas from './pages/Visas';
import Contact from './pages/Contact';
import VisaApplication from './pages/VisaApplication';
import NotFound from './pages/NotFound';
import CairoHotels from './pages/CairoHotels';
import ParisOffer from './pages/ParisOffer';
import MoscowOffers from './pages/MoscowOffers';
import LondonTour from './pages/LondonTour';
import PolandTour from './pages/PolandTour';
import MaldivesOffer from './pages/MaldivesOffer';
import BaliMagic from './pages/BaliMagic';
import { createContext } from 'react';

export const LanguageContext = createContext({
  isEnglish: true,
  setIsEnglish: (value: boolean) => {},
});

function App() {
  const [isEnglish, setIsEnglish] = useState(true);

  return (
    <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/visas" element={<Visas />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/visa-application" element={<VisaApplication />} />
          <Route path="/cairo-hotels" element={<CairoHotels />} />
          <Route path="/paris-offer" element={<ParisOffer />} />
          <Route path="/moscow-offers" element={<MoscowOffers />} />
          <Route path="/london-tour" element={<LondonTour />} />
          <Route path="/poland-tour" element={<PolandTour />} />
          <Route path="/maldives-offer" element={<MaldivesOffer />} />
          <Route path="/bali-magic" element={<BaliMagic />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </LanguageContext.Provider>
  )
}

export default App
