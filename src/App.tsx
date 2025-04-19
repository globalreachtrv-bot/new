import { createContext, useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { ToastProvider } from "@/hooks/use-toast";
import CairoHotels from "./pages/CairoHotels";
import MauritiusMagic from "./pages/MauritiusMagic";
import MoscowOffers from "./pages/MoscowOffers";
import LondonTour from "./pages/LondonTour";
import AboutUs from "./pages/AboutUs";
import ThailandPackages from "./pages/ThailandPackages";
import RussiaTour from "./pages/RussiaTour";
import ItalyTour from "./pages/ItalyTour";
import MalaysiaPackages from "./pages/MalaysiaPackages";
import PolandTour from "./pages/PolandTour";
import SpecialRequests from "./pages/SpecialRequests";
import Visas from "./pages/Visas";
import Cars from "./pages/Cars";
import ContactUs from "./pages/Contact";
import ItalyCruise from "./pages/ItalyCruise";
import BarcelonaCruise from "./pages/BarcelonaCruise";
import Index from "./pages/Index";
import Packages from "./pages/Packages";
import SwitzerlandTour from "./pages/SwitzerlandTour";
import AustriaTour from "./pages/AustriaTour";
import CzechTour from "./pages/CzechTour";
import SpainTour from "./pages/SpainTour";
import VietnamTour from "./pages/VietnamTour";
import MaldivesOffer from "./pages/MaldivesOffer";
import BaliMagic from "./pages/BaliMagic";
import SeychellesMagic from "./pages/SeychellesMagic";
import IndonesiaPackages from "./pages/IndonesiaPackages";
import SingaporePackages from "./pages/SingaporePackages";
import ParisOffer from "./pages/ParisOffer";
import FeaturedHotels from "./pages/FeaturedHotels";
import DubaiHotels from "./pages/DubaiHotels";
import BangkokHotels from "./pages/BangkokHotels";
import PhuketHotels from "./pages/PhuketHotels";
import MakkahHotels from "./pages/MakkahHotels";
import NotFound from "./pages/NotFound";

// Route logger component to track navigation
const RouteLogger = () => {
  const location = useLocation();
  
  useEffect(() => {
    console.log("Route changed:", {
      pathname: location.pathname,
      search: location.search,
      hash: location.hash,
      state: location.state,
      timestamp: new Date().toISOString(),
    });
  }, [location]);
  
  return null;
};

// Create language context for the entire app
export const LanguageContext = createContext({
  isEnglish: false,
  setIsEnglish: (value: boolean) => {}
});

function App() {
  const [isEnglish, setIsEnglish] = useState(false);

  // Set document direction and language
  document.documentElement.dir = 'rtl';
  document.documentElement.lang = 'ar';
  
  useEffect(() => {
    console.log("App version:", "1.0.7");
    console.log("Environment:", process.env.NODE_ENV);
    console.log("Base URL:", document.querySelector('base')?.getAttribute('href') || '/');
    
    // Clear any cached routes to prevent navigation issues
    sessionStorage.removeItem('redirect');
    localStorage.removeItem('react-router-location');
  }, []);

  return (
    <ToastProvider>
      <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
        <BrowserRouter>
          <RouteLogger />
          <Routes>
            {/* Core Routes */}
            <Route path="/" element={<Index />} />
            <Route path="/package" element={<Packages />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/visas" element={<Visas />} />
            <Route path="/cars" element={<Cars />} />
            <Route path="/cruise" element={<ItalyCruise />} />
            
            {/* Tours */}
            <Route path="/maldives-offer" element={<MaldivesOffer />} />
            <Route path="/bali-magic" element={<BaliMagic />} />
            <Route path="/seychelles-magic" element={<SeychellesMagic />} />
            <Route path="/mauritius-magic" element={<MauritiusMagic />} />
            <Route path="/vietnam-tour" element={<VietnamTour />} />
            <Route path="/austria-tour" element={<AustriaTour />} />
            <Route path="/czech-tour" element={<CzechTour />} />
            <Route path="/switzerland-tour" element={<SwitzerlandTour />} />
            <Route path="/spain-tour" element={<SpainTour />} />
            <Route path="/indonesia-packages" element={<IndonesiaPackages />} />
            <Route path="/singapore-packages" element={<SingaporePackages />} />
            <Route path="/paris-offer" element={<ParisOffer />} />
            <Route path="/thailand-packages" element={<ThailandPackages />} />
            <Route path="/russia-tour" element={<RussiaTour />} />
            <Route path="/italy-tour" element={<ItalyTour />} />
            <Route path="/malaysia-packages" element={<MalaysiaPackages />} />
            <Route path="/poland-tour" element={<PolandTour />} />
            <Route path="/london-tour" element={<LondonTour />} />
            <Route path="/moscow-offers" element={<MoscowOffers />} />
            <Route path="/barcelona-cruise" element={<BarcelonaCruise />} />
            
            {/* Hotels */}
            <Route path="/featured-hotels" element={<FeaturedHotels />} />
            <Route path="/dubaihotels" element={<DubaiHotels />} />
            <Route path="/bangkokhotels" element={<BangkokHotels />} />
            <Route path="/phukethotels" element={<PhuketHotels />} />
            <Route path="/maccahotels" element={<MakkahHotels />} />
            <Route path="/cairo-hotels" element={<CairoHotels />} />
            
            {/* Other Pages */}
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/special-requests" element={<SpecialRequests />} />
            
            {/* Catch-all for 404s */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </LanguageContext.Provider>
    </ToastProvider>
  );
}

export default App;
