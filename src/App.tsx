
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { createContext, useState, useEffect } from "react";
import Index from "./pages/Index";
import Packages from "./pages/Packages2"; // Renamed for clarity while keeping the file name
import Flights from "./pages/Flights";
import Visas from "./pages/Visas";
import Cars from "./pages/Cars";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import VisaApplication from "./pages/VisaApplication";
import PolandTour from "./pages/PolandTour";
import AustriaTour from "./pages/AustriaTour";
import ItalyTour from "./pages/ItalyTour";
import RussiaTour from "./pages/RussiaTour";
import SpainTour from "./pages/SpainTour";
import SwitzerlandTour from "./pages/SwitzerlandTour";
import CzechTour from "./pages/CzechTour";
import NetherlandsTour from "./pages/NetherlandsTour";
import CairoHotels from "./pages/CairoHotels";
import ParisOffer from "./pages/ParisOffer";
import MaldivesOffer from "./pages/MaldivesOffer";
import MoscowOffers from "./pages/MoscowOffers";
import BaliMagic from "./pages/BaliMagic";
import MauritiusMagic from "./pages/MauritiusMagic";
import SeychellesMagic from "./pages/SeychellesMagic";
import IndonesiaPackages from "./pages/IndonesiaPackages";
import ThailandPackages from "./pages/ThailandPackages";
import MalaysiaPackages from "./pages/MalaysiaPackages";
import SingaporePackages from "./pages/SingaporePackages";
import BarcelonaCruise from "./pages/BarcelonaCruise";
import ItalyCruise from "./pages/ItalyCruise";
import LondonTour from "./pages/LondonTour";
import SpecialRequests from "./pages/SpecialRequests";
import Admin from "./pages/Admin";
import AdminHome from "./pages/AdminHome";
import AdminCRM from "./pages/AdminCRM";
import AboutUs from "./pages/AboutUs";

const queryClient = new QueryClient();

export const LanguageContext = createContext({
  isEnglish: false,
  setIsEnglish: (value: boolean) => {}
});

const App = () => {
  const [isEnglish, setIsEnglish] = useState(false);
  
  // إضافة تحسينات للجوال
  useEffect(() => {
    // تعطيل تكبير المستخدم على الأجهزة المحمولة
    document.addEventListener('touchmove', function(event) {
      if (event.touches && event.touches.length > 1) { 
        event.preventDefault();
      }
    }, { passive: false });
    
    // تحسين عرض الصفحة على الأجهزة المحمولة
    const setViewportHeight = () => {
      document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
    };
    
    setViewportHeight();
    window.addEventListener('resize', setViewportHeight);
    window.addEventListener('orientationchange', setViewportHeight);
    
    return () => {
      window.removeEventListener('resize', setViewportHeight);
      window.removeEventListener('orientationchange', setViewportHeight);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
        <BrowserRouter basename="/">
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <Routes>
              {/* Main Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/package" element={<Packages />} />
              {/* Redirect old package2 route to new package route */}
              <Route path="/package2" element={<Navigate to="/package" replace />} />
              <Route path="/cruise" element={<Flights />} />
              {/* Redirect old flights route to new cruise route */}
              <Route path="/flights" element={<Navigate to="/cruise" replace />} />
              <Route path="/visas" element={<Visas />} />
              <Route path="/cars" element={<Cars />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<AboutUs />} />

              {/* European Tour Routes */}
              <Route path="/poland-tour" element={<PolandTour />} />
              <Route path="/austria-tour" element={<AustriaTour />} />
              <Route path="/italy-tour" element={<ItalyTour />} />
              <Route path="/russia-tour" element={<RussiaTour />} />
              <Route path="/spain-tour" element={<SpainTour />} />
              <Route path="/switzerland-tour" element={<SwitzerlandTour />} />
              <Route path="/czech-tour" element={<CzechTour />} />
              <Route path="/netherlands-tour" element={<NetherlandsTour />} />
              <Route path="/london-tour" element={<LondonTour />} />

              {/* Hotel Routes */}
              <Route path="/cairo-hotels" element={<CairoHotels />} />

              {/* Special Offers */}
              <Route path="/paris-offer" element={<ParisOffer />} />
              <Route path="/maldives-offer" element={<MaldivesOffer />} />
              <Route path="/moscow-offers" element={<MoscowOffers />} />

              {/* Magical Destinations */}
              <Route path="/bali-magic" element={<BaliMagic />} />
              <Route path="/mauritius-magic" element={<MauritiusMagic />} />
              <Route path="/seychelles-magic" element={<SeychellesMagic />} />

              {/* Asian Packages */}
              <Route path="/indonesia-packages" element={<IndonesiaPackages />} />
              <Route path="/thailand-packages" element={<ThailandPackages />} />
              <Route path="/malaysia-packages" element={<MalaysiaPackages />} />
              <Route path="/singapore-packages" element={<SingaporePackages />} />

              {/* Cruise Routes */}
              <Route path="/barcelona-cruise" element={<BarcelonaCruise />} />
              <Route path="/italy-cruise" element={<ItalyCruise />} />

              {/* Visa Applications */}
              <Route path="/visas/:visaType" element={<VisaApplication />} />

              {/* Special Services */}
              <Route path="/special-requests" element={<SpecialRequests />} />

              {/* Admin Routes */}
              <Route path="/admin" element={<Admin />} />
              <Route path="/admin/home" element={<AdminHome />} />
              <Route path="/admin/crm" element={<AdminCRM />} />

              {/* Redirect old routes */}
              <Route path="/london" element={<Navigate to="/contact" replace />} />
              {/* Remove this redirect as it creates a circular dependency */}
              {/* <Route path="/package" element={<Navigate to="/package2" replace />} /> */}
              <Route path="/hotels" element={<Navigate to="/package" replace />} />

              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </TooltipProvider>
        </BrowserRouter>
      </LanguageContext.Provider>
    </QueryClientProvider>
  );
};

export default App;
