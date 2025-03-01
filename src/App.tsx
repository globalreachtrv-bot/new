
import { useState, createContext } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Index from "./pages/Index";
import Hotels from "./pages/Hotels";
import Flights from "./pages/Flights";
import Visas from "./pages/Visas";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import VisaApplication from "./pages/VisaApplication";
import AdminHome from "./pages/AdminHome";
import CairoHotels from "./pages/CairoHotels";
import ParisOffer from "./pages/ParisOffer";
import MoscowOffers from "./pages/MoscowOffers";
import LondonTour from "./pages/LondonTour";
import Cars from "./pages/Cars";
import PolandTour from "./pages/PolandTour";
import ItalyTour from "./pages/ItalyTour";
import CzechTour from "./pages/CzechTour";
import AustriaTour from "./pages/AustriaTour";
import SwitzerlandTour from "./pages/SwitzerlandTour";
import NetherlandsTour from "./pages/NetherlandsTour";
import RussiaTour from "./pages/RussiaTour";
import SpainTour from "./pages/SpainTour";
import BarcelonaCruise from "./pages/BarcelonaCruise";
import ItalyCruise from "./pages/ItalyCruise";
import MaldivesOffer from "./pages/MaldivesOffer";
import MauritiusMagic from "./pages/MauritiusMagic";
import BaliMagic from "./pages/BaliMagic";
import SeychellesMagic from "./pages/SeychellesMagic";
import AboutUs from "./pages/AboutUs";
import SpecialRequests from "./pages/SpecialRequests";
import Admin from "./pages/Admin";
import ThailandPackages from "./pages/ThailandPackages";
import IndonesiaPackages from "./pages/IndonesiaPackages";
import MalaysiaPackages from "./pages/MalaysiaPackages";
import SingaporePackages from "./pages/SingaporePackages";

interface LanguageContextType {
  isEnglish: boolean;
  setIsEnglish: React.Dispatch<React.SetStateAction<boolean>>;
}

export const LanguageContext = createContext<LanguageContextType>({
  isEnglish: true,
  setIsEnglish: () => {},
});

function App() {
  const [isEnglish, setIsEnglish] = useState(true);

  return (
    <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
      <Router>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/visas" element={<Visas />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/visa-application" element={<VisaApplication />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin-home" element={<AdminHome />} />
          <Route path="/cairo-hotels" element={<CairoHotels />} />
          <Route path="/paris-offer" element={<ParisOffer />} />
          <Route path="/moscow-offers" element={<MoscowOffers />} />
          <Route path="/london-tour" element={<LondonTour />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/poland-tour" element={<PolandTour />} />
          <Route path="/italy-tour" element={<ItalyTour />} />
          <Route path="/czech-tour" element={<CzechTour />} />
          <Route path="/austria-tour" element={<AustriaTour />} />
          <Route path="/switzerland-tour" element={<SwitzerlandTour />} />
          <Route path="/netherlands-tour" element={<NetherlandsTour />} />
          <Route path="/russia-tour" element={<RussiaTour />} />
          <Route path="/spain-tour" element={<SpainTour />} />
          <Route path="/barcelona-cruise" element={<BarcelonaCruise />} />
          <Route path="/italy-cruise" element={<ItalyCruise />} />
          <Route path="/maldives-offer" element={<MaldivesOffer />} />
          <Route path="/mauritius-magic" element={<MauritiusMagic />} />
          <Route path="/bali-magic" element={<BaliMagic />} />
          <Route path="/seychelles-magic" element={<SeychellesMagic />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/special-requests" element={<SpecialRequests />} />
          <Route path="/thailand-packages" element={<ThailandPackages />} />
          <Route path="/indonesia-packages" element={<IndonesiaPackages />} />
          <Route path="/malaysia-packages" element={<MalaysiaPackages />} />
          <Route path="/singapore-packages" element={<SingaporePackages />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </LanguageContext.Provider>
  );
}

export default App;
