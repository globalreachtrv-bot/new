
import { createContext, useState, useEffect, ReactNode } from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import Home from "./pages/Home";
import CairoHotels from "./pages/CairoHotels";
import MonthlyCruise from "./pages/MonthlyCruise";
import ItalyCruise from "./pages/ItalyCruise";
import TurkishPackages from "./pages/TurkishPackages";
import CaucasusPackages from "./pages/CaucasusPackages";
import BalkanPackages from "./pages/BalkanPackages";
import VisaServices from "./pages/VisaServices";
import VisaApplication from "./pages/VisaApplication";
import RussiaTour from "./pages/RussiaTour";
import LondonTour from "./pages/LondonTour";
import ParisOffer from "./pages/ParisOffer";
import ThailandPackage from "./pages/ThailandPackage";
import MoscowOffers from "./pages/MoscowOffers";
import CarsService from "./pages/CarsService";
import SingaporePackage from "./pages/SingaporePackage";
import PolandTour from "./pages/PolandTour";
import PackagesGallery from "./pages/PackagesGallery";
import AsiaPackages from "./pages/AsiaPackages";
import AfricaEuropePackages from "./pages/AfricaEuropePackages";
import ContactPage from "./pages/ContactPage";
import SpecialRequests from "./pages/SpecialRequests";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";
import Dashboard from "./pages/admin/Dashboard";

// Create context for language
export const LanguageContext = createContext({
  isEnglish: false,
  setIsEnglish: (value: boolean) => {}
});

interface AppProps {
  children?: ReactNode;
}

const App = ({ children }: AppProps) => {
  // Always set to false to use Arabic
  const [isEnglish, setIsEnglish] = useState(false);

  // Set document direction to RTL for Arabic
  useEffect(() => {
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'ar';
  }, []);

  return (
    <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
      <div className="font-tajawal">
        <ScrollToTop />
        <Toaster />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cairo-hotels" element={<CairoHotels />} />
          <Route path="/cruise" element={<MonthlyCruise />} />
          <Route path="/italy-cruise" element={<ItalyCruise />} />
          <Route path="/turkish-packages" element={<TurkishPackages />} />
          <Route path="/caucasus-packages" element={<CaucasusPackages />} />
          <Route path="/balkan-packages" element={<BalkanPackages />} />
          <Route path="/visa-services" element={<VisaServices />} />
          <Route path="/visa-application/:visaType" element={<VisaApplication />} />
          <Route path="/russia-tour" element={<RussiaTour />} />
          <Route path="/london-tour" element={<LondonTour />} />
          <Route path="/paris-offer" element={<ParisOffer />} />
          <Route path="/thailand-package" element={<ThailandPackage />} />
          <Route path="/moscow-offers" element={<MoscowOffers />} />
          <Route path="/cars" element={<CarsService />} />
          <Route path="/singapore-package" element={<SingaporePackage />} />
          <Route path="/poland-tour" element={<PolandTour />} />
          <Route path="/packages-gallery" element={<PackagesGallery />} />
          <Route path="/asia-packages" element={<AsiaPackages />} />
          <Route path="/africa-europe-packages" element={<AfricaEuropePackages />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/special-requests" element={<SpecialRequests />} />
          <Route path="/admin/*" element={<Dashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export default App;
