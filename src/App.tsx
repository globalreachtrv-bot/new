
import { createContext, useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { toast } from "sonner";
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
import Admin from "./pages/Admin";
import AdminHome from "./pages/AdminHome";
import NotFound from "./pages/NotFound";
import ItalyCruise from "./pages/ItalyCruise";
import BarcelonaCruise from "./pages/BarcelonaCruise";
import EnglandScotlandPackages from "./pages/EnglandScotlandPackages";

// Enhanced RouteLogger component
const RouteLogger = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  useEffect(() => {
    console.log("Route changed:", {
      pathname: location.pathname,
      search: location.search,
      hash: location.hash,
      state: location.state,
      timestamp: new Date().toISOString(),
    });
    
    // Handle direct URL navigation
    if (window.directUrlAccess && window.directUrlAccess.path === location.pathname) {
      // We've matched the direct URL, clear the flag
      console.log("Handling direct URL access in RouteLogger:", window.directUrlAccess);
      window.directUrlAccess = null;
    }
    
    // Listen for the custom event for direct navigation
    const handleDirectNavigation = (event: CustomEvent) => {
      console.log("Received spa-direct-navigation event:", event.detail);
      if (event.detail.path !== location.pathname) {
        console.log(`Navigating from ${location.pathname} to ${event.detail.path}`);
        navigate(event.detail.path + (event.detail.search || '') + (event.detail.hash || ''));
      }
    };
    
    window.addEventListener('spa-direct-navigation', handleDirectNavigation as EventListener);
    return () => {
      window.removeEventListener('spa-direct-navigation', handleDirectNavigation as EventListener);
    };
  }, [location, navigate]);
  
  return null;
};

export const LanguageContext = createContext({
  isEnglish: false,
  setIsEnglish: (value: boolean) => {}
});

// Router guard component to handle direct navigation
const RouterGuard = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check if we need to handle a deep link navigation
    if (location.pathname !== '/' && sessionStorage.getItem('directDeepLink') === location.pathname) {
      // We've successfully navigated to the deep link, clear the session flag
      sessionStorage.removeItem('directDeepLink');
      toast.success("ناجح! تم التنقل إلى الصفحة المطلوبة", {
        duration: 3000,
      });
    }
    
    // Capture direct navigation attempts to improve compatibility
    if (location.pathname !== '/' && !document.referrer) {
      sessionStorage.setItem('directDeepLink', location.pathname);
      console.log("Direct navigation detected to:", location.pathname);
    }
  }, [location, navigate]);
  
  return <>{children}</>;
};

function App() {
  const [isEnglish, setIsEnglish] = useState(false);

  document.documentElement.dir = 'rtl';
  document.documentElement.lang = 'ar';
  
  useEffect(() => {
    console.log("App version:", "1.6.0");
    console.log("Environment:", process.env.NODE_ENV);
    console.log("Base URL:", document.querySelector('base')?.getAttribute('href') || '/');
    
    // Handle direct URL access from the window object set in index.html
    if (window.directUrlAccess) {
      console.log("App detected direct URL access:", window.directUrlAccess);
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
      <BrowserRouter>
        <RouterGuard>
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
            <Route path="/package" element={<Packages />} />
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
            <Route path="/featured-hotels" element={<FeaturedHotels />} />
            <Route path="/italy-cruise" element={<ItalyCruise />} />
            <Route path="/barcelona-cruise" element={<BarcelonaCruise />} />
            <Route path="/england-scotland-packages" element={<EnglandScotlandPackages />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/home" element={<AdminHome />} />
            
            {/* Special redirect routes for common issues */}
            <Route path="/packages" element={<Navigate to="/package" replace />} />
            <Route path="/contact" element={<Navigate to="/contact-us" replace />} />
            <Route path="/england-scotland" element={<Navigate to="/england-scotland-packages" replace />} />
            
            {/* Catch-all route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </RouterGuard>
      </BrowserRouter>
      <Toaster />
    </LanguageContext.Provider>
  );
}

export default App;
