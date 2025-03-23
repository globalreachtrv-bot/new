
import { createContext, useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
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
import Admin from "./pages/Admin";
import AdminHome from "./pages/AdminHome";
import AdminBookings from "./pages/AdminBookings";
import NotFound from "./pages/NotFound";

// Route debugging component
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
  
  // Add version information for debugging
  useEffect(() => {
    console.log("App version:", "1.0.6");
    console.log("Environment:", process.env.NODE_ENV);
    console.log("Base URL:", document.querySelector('base')?.getAttribute('href') || '/');
  }, []);

  return (
    <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
      <BrowserRouter>
        <RouteLogger />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/cairo-hotels" element={<CairoHotels />} />
          <Route path="/mauritius-magic" element={<MauritiusMagic />} />
          <Route path="/moscow-offers" element={<MoscowOffers />} />
          <Route path="/london-tour" element={<LondonTour />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/thailand-packages" element={<ThailandPackages />} />
          <Route path="/russia-tour" element={<RussiaTour />} />
          <Route path="/italy-tour" element={<ItalyTour />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/malaysia-packages" element={<MalaysiaPackages />} />
          <Route path="/poland-tour" element={<PolandTour />} />
          <Route path="/special-requests" element={<SpecialRequests />} />
          <Route path="/visas" element={<Visas />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/italy-cruise" element={<ItalyCruise />} />
          <Route path="/barcelona-cruise" element={<BarcelonaCruise />} />
          <Route path="/package" element={<Packages />} />
          <Route path="/cruise" element={<ItalyCruise />} />
          <Route path="/switzerland-tour" element={<SwitzerlandTour />} />
          <Route path="/austria-tour" element={<AustriaTour />} />
          <Route path="/czech-tour" element={<CzechTour />} />
          <Route path="/spain-tour" element={<SpainTour />} />
          <Route path="/vietnam-tour" element={<VietnamTour />} />
          <Route path="/maldives-offer" element={<MaldivesOffer />} />
          <Route path="/bali-magic" element={<BaliMagic />} />
          <Route path="/seychelles-magic" element={<SeychellesMagic />} />
          <Route path="/indonesia-packages" element={<IndonesiaPackages />} />
          <Route path="/singapore-packages" element={<SingaporePackages />} />
          <Route path="/paris-offer" element={<ParisOffer />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/home" element={<AdminHome />} />
          <Route path="/admin/bookings" element={<AdminBookings />} />
          {/* Add a catch-all route for 404 errors */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </LanguageContext.Provider>
  );
}

export default App;
