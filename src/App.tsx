
import { createContext, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import Home from "./pages/Home";
import CairoHotels from "./pages/CairoHotels";
import MauritiusMagic from "./pages/MauritiusMagic";
import MoscowOffers from "./pages/MoscowOffers";
import LondonTour from "./pages/LondonTour";
import AboutUs from "./pages/AboutUs";
import ThailandPackages from "./pages/ThailandPackages";
import PanamaTour from "./pages/PanamaTour";
import RussiaTour from "./pages/RussiaTour";
import ItalyTour from "./pages/ItalyTour";
import ContactUsPage from "./pages/ContactUsPage";
import MalaysiaPackages from "./pages/MalaysiaPackages";
import PolandTour from "./pages/PolandTour";
import SpecialRequests from "./pages/SpecialRequests";
import Visas from "./pages/Visas";
import Cars from "./pages/Cars";
import Cruises from "./pages/Cruises";
import Dashboard from "./pages/Dashboard";
import ItalyCruise from "./pages/ItalyCruise";

// Create the context with default Arabic values
export const LanguageContext = createContext({
  isEnglish: false,
  setIsEnglish: (value: boolean) => {}
});

function App() {
  // Always set isEnglish to false and don't allow changing it
  const [isEnglish, setIsEnglish] = useState(false);

  // Set HTML direction to RTL for Arabic
  document.documentElement.dir = 'rtl';
  document.documentElement.lang = 'ar';

  return (
    <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cairo-hotels" element={<CairoHotels />} />
          <Route path="/mauritius-magic" element={<MauritiusMagic />} />
          <Route path="/moscow-offers" element={<MoscowOffers />} />
          <Route path="/london-tour" element={<LondonTour />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/thailand-packages" element={<ThailandPackages />} />
          <Route path="/panama-tour" element={<PanamaTour />} />
          <Route path="/russia-tour" element={<RussiaTour />} />
          <Route path="/italy-tour" element={<ItalyTour />} />
          <Route path="/contact-us" element={<ContactUsPage />} />
          <Route path="/malaysia-packages" element={<MalaysiaPackages />} />
          <Route path="/poland-tour" element={<PolandTour />} />
          <Route path="/special-requests" element={<SpecialRequests />} />
          <Route path="/visas" element={<Visas />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/cruises" element={<Cruises />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/italy-cruise" element={<ItalyCruise />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </LanguageContext.Provider>
  );
}

export default App;
