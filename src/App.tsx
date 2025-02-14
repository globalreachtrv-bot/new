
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
import Dashboard from "./pages/admin/Dashboard";
import CairoHotels from "./pages/CairoHotels";
import ParisOffer from "./pages/ParisOffer";
import LondonOffer from "./pages/LondonOffer";
import LondonHotels from "./pages/LondonHotels";
import MaldivesOffer from "./pages/MaldivesOffer";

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
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/hotels" element={<Hotels />} />
              <Route path="/flights" element={<Flights />} />
              <Route path="/visas" element={<Visas />} />
              <Route path="/visas/:visaType" element={<VisaApplication />} />
              <Route path="/cars" element={<Cars />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/poland-tour" element={<PolandTour />} />
              <Route path="/admin" element={<Dashboard />} />
              <Route path="/cairo-hotels" element={<CairoHotels />} />
              <Route path="/paris-offer" element={<ParisOffer />} />
              <Route path="/london-offer" element={<LondonOffer />} />
              <Route path="/london-hotels" element={<LondonHotels />} />
              <Route path="/maldives-offer" element={<MaldivesOffer />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </TooltipProvider>
        </BrowserRouter>
      </LanguageContext.Provider>
    </QueryClientProvider>
  );
};

export default App;
