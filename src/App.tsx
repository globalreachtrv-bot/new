
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Index from "@/pages/Index";
import Visas from "@/pages/Visas";
import Contact from "@/pages/Contact";
import Cars from "@/pages/Cars";
import Flights from "@/pages/Flights";
import Hotels from "@/pages/Hotels";
import VisaApplication from "@/pages/VisaApplication";
import CairoHotels from "@/pages/CairoHotels";
import ParisOffer from "@/pages/ParisOffer";
import MaldivesOffer from "@/pages/MaldivesOffer";
import PolandTour from "@/pages/PolandTour";
import SantoriniResorts from "@/pages/SantoriniResorts";
import BaliResorts from "@/pages/BaliResorts";
import { createContext } from "react";
import NotFound from "./pages/NotFound";

export const LanguageContext = createContext({
  isEnglish: false,
  toggleLanguage: () => {},
});

function App() {
  const [isEnglish, setIsEnglish] = useState(false);

  const toggleLanguage = () => {
    setIsEnglish(!isEnglish);
  };

  return (
    <LanguageContext.Provider value={{ isEnglish, toggleLanguage }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/visas" element={<Visas />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/visa-application" element={<VisaApplication />} />
          <Route path="/cairo-hotels" element={<CairoHotels />} />
          <Route path="/paris-offer" element={<ParisOffer />} />
          <Route path="/maldives-offer" element={<MaldivesOffer />} />
          <Route path="/poland-tour" element={<PolandTour />} />
          <Route path="/santorini-resorts" element={<SantoriniResorts />} />
          <Route path="/bali-resorts" element={<BaliResorts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </LanguageContext.Provider>
  );
}

export default App;
