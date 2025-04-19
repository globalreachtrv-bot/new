
import { createContext, useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { ToastProvider } from "@/hooks/use-toast";

// Import core pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Packages from "./pages/Packages";
import ContactUs from "./pages/Contact";
import AboutUs from "./pages/AboutUs";
import SpecialRequests from "./pages/SpecialRequests";
import Visas from "./pages/Visas";
import Cars from "./pages/Cars";

// Import tour pages
import MaldivesOffer from "./pages/MaldivesOffer";
import BaliMagic from "./pages/BaliMagic";
import SeychellesMagic from "./pages/SeychellesMagic";
import MauritiusMagic from "./pages/MauritiusMagic";
import VietnamTour from "./pages/VietnamTour";
import AustriaTour from "./pages/AustriaTour";
import CzechTour from "./pages/CzechTour";
import SpainTour from "./pages/SpainTour";
import SwitzerlandTour from "./pages/SwitzerlandTour";

// Import cruises and hotels
import ItalyCruise from "./pages/ItalyCruise";
import BarcelonaCruise from "./pages/BarcelonaCruise";
import FeaturedHotels from "./pages/FeaturedHotels";

// Create language context for the entire app
export const LanguageContext = createContext({
  isEnglish: false,
  setIsEnglish: (value: boolean) => {}
});

function App() {
  const [isEnglish, setIsEnglish] = useState(false);
  const [routeDebug, setRouteDebug] = useState<string | null>(null);

  useEffect(() => {
    console.log('🔍 App Routing Debug:', {
      currentPath: window.location.pathname,
      search: window.location.search,
      isEnglish: isEnglish,
      timestamp: new Date().toISOString()
    });

    if (import.meta.env.VITE_APP_DEBUG === 'true') {
      setRouteDebug(window.location.pathname);
    }
  }, [isEnglish]);

  return (
    <ToastProvider>
      <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
        <BrowserRouter>
          <Routes>
            {/* Core Routes */}
            <Route path="/" element={<Index />} />
            <Route path="/package" element={<Packages />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/special-requests" element={<SpecialRequests />} />
            <Route path="/visas" element={<Visas />} />
            <Route path="/cars" element={<Cars />} />

            {/* Tours */}
            <Route path="/maldives-offer" element={<MaldivesOffer />} />
            <Route path="/bali-magic" element={<BaliMagic />} />
            <Route path="/seychelles-magic" element={<SeychellesMagic />} />
            <Route path="/mauritius-magic" element={<MauritiusMagic />} />
            <Route path="/vietnam-tour" element={<VietnamTour />} />
            <Route path="/austria-tour" element={<AustriaTour />} />
            <Route path="/czech-tour" element={<CzechTour />} />
            <Route path="/spain-tour" element={<SpainTour />} />
            <Route path="/switzerland-tour" element={<SwitzerlandTour />} />

            {/* Cruises and Hotels */}
            <Route path="/cruise" element={<ItalyCruise />} />
            <Route path="/barcelona-cruise" element={<BarcelonaCruise />} />
            <Route path="/featured-hotels" element={<FeaturedHotels />} />

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <Toaster />
        {routeDebug && <div className="fixed bottom-0 left-0 bg-red-500 text-white p-2">Current Route: {routeDebug}</div>}
      </LanguageContext.Provider>
    </ToastProvider>
  );
}

export default App;
