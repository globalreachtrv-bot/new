
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createContext, useState } from "react";
import Index from "./pages/Index";
import Hotels from "./pages/Hotels";
import Flights from "./pages/Flights";
import Visas from "./pages/Visas";
import Cars from "./pages/Cars";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import VisaApplication from "./pages/VisaApplication";
import PolandTour from "./pages/PolandTour";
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
import ContentManagement from "./pages/ContentManagement";
import { VisitorTracker } from "./components/VisitorTracker";

const queryClient = new QueryClient();

export const LanguageContext = createContext({
  isEnglish: false,
  setIsEnglish: (value: boolean) => {}
});

const App = () => {
  const [isEnglish, setIsEnglish] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
        <BrowserRouter>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <VisitorTracker />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/hotels" element={<Hotels />} />
              <Route path="/flights" element={<Flights />} />
              <Route path="/visas" element={<Visas />} />
              <Route path="/visas/:visaType" element={<VisaApplication />} />
              <Route path="/cars" element={<Cars />} />
              <Route path="/london" element={<Contact />} />
              <Route path="/london-tour" element={<LondonTour />} />
              <Route path="/poland-tour" element={<PolandTour />} />
              <Route path="/cairo-hotels" element={<CairoHotels />} />
              <Route path="/paris-offer" element={<ParisOffer />} />
              <Route path="/maldives-offer" element={<MaldivesOffer />} />
              <Route path="/moscow-offers" element={<MoscowOffers />} />
              <Route path="/bali-magic" element={<BaliMagic />} />
              <Route path="/mauritius-magic" element={<MauritiusMagic />} />
              <Route path="/seychelles-magic" element={<SeychellesMagic />} />
              <Route path="/indonesia-packages" element={<IndonesiaPackages />} />
              <Route path="/thailand-packages" element={<ThailandPackages />} />
              <Route path="/malaysia-packages" element={<MalaysiaPackages />} />
              <Route path="/singapore-packages" element={<SingaporePackages />} />
              <Route path="/barcelona-cruise" element={<BarcelonaCruise />} />
              <Route path="/italy-cruise" element={<ItalyCruise />} />
              <Route path="/special-requests" element={<SpecialRequests />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/admin/content" element={<ContentManagement />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </TooltipProvider>
        </BrowserRouter>
      </LanguageContext.Provider>
    </QueryClientProvider>
  );
};

export default App;
