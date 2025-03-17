
import { createContext, useState, lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { createLazyComponent } from "@/components/utils/LazyComponent";
import NotFound from "./pages/NotFound";

// Create the context with default Arabic values
export const LanguageContext = createContext({
  isEnglish: false,
  setIsEnglish: (value: boolean) => {}
});

// Lazy load all page components
const Index = createLazyComponent(() => import("./pages/Index"));
const CairoHotels = createLazyComponent(() => import("./pages/CairoHotels"));
const MauritiusMagic = createLazyComponent(() => import("./pages/MauritiusMagic"));
const MoscowOffers = createLazyComponent(() => import("./pages/MoscowOffers"));
const LondonTour = createLazyComponent(() => import("./pages/LondonTour"));
const AboutUs = createLazyComponent(() => import("./pages/AboutUs"));
const ThailandPackages = createLazyComponent(() => import("./pages/ThailandPackages"));
const RussiaTour = createLazyComponent(() => import("./pages/RussiaTour"));
const ItalyTour = createLazyComponent(() => import("./pages/ItalyTour"));
const MalaysiaPackages = createLazyComponent(() => import("./pages/MalaysiaPackages"));
const PolandTour = createLazyComponent(() => import("./pages/PolandTour"));
const SpecialRequests = createLazyComponent(() => import("./pages/SpecialRequests"));
const Visas = createLazyComponent(() => import("./pages/Visas"));
const Cars = createLazyComponent(() => import("./pages/Cars"));
const ContactUs = createLazyComponent(() => import("./pages/Contact"));
const ItalyCruise = createLazyComponent(() => import("./pages/ItalyCruise"));
const Packages = createLazyComponent(() => import("./pages/Packages"));
const SwitzerlandTour = createLazyComponent(() => import("./pages/SwitzerlandTour"));
const AustriaTour = createLazyComponent(() => import("./pages/AustriaTour"));
const CzechTour = createLazyComponent(() => import("./pages/CzechTour"));
const SpainTour = createLazyComponent(() => import("./pages/SpainTour"));
const VietnamTour = createLazyComponent(() => import("./pages/VietnamTour"));
const MaldivesOffer = createLazyComponent(() => import("./pages/MaldivesOffer"));
const BaliMagic = createLazyComponent(() => import("./pages/BaliMagic"));
const SeychellesMagic = createLazyComponent(() => import("./pages/SeychellesMagic"));
const IndonesiaPackages = createLazyComponent(() => import("./pages/IndonesiaPackages"));
const SingaporePackages = createLazyComponent(() => import("./pages/SingaporePackages"));
const ParisOffer = createLazyComponent(() => import("./pages/ParisOffer"));
const Admin = createLazyComponent(() => import("./pages/Admin"));
const AdminHome = createLazyComponent(() => import("./pages/AdminHome"));
const AdminBookings = createLazyComponent(() => import("./pages/AdminBookings"));
const KenyaPackages = createLazyComponent(() => import("./pages/KenyaPackages"));
const VisaApplication = createLazyComponent(() => import("./pages/VisaApplication"));
const CyprusPackages = createLazyComponent(() => import("./pages/CyprusPackages"));
const AmericaPackages = createLazyComponent(() => import("./pages/AmericaPackages"));

function App() {
  // Always set isEnglish to false and don't allow changing it
  const [isEnglish, setIsEnglish] = useState(false);

  // Set HTML direction to RTL for Arabic
  document.documentElement.dir = 'rtl';
  document.documentElement.lang = 'ar';

  // Common fallback for lazy loaded components
  const fallback = (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black/70 via-black/50 to-black/70">
      <div className="animate-pulse text-center">
        <div className="h-12 w-48 bg-gray-200/20 rounded-md mx-auto mb-4"></div>
        <div className="h-6 w-64 bg-gray-200/20 rounded-md mx-auto"></div>
      </div>
    </div>
  );

  return (
    <div className="App">
      <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
        <Router>
          <Suspense fallback={fallback}>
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
              <Route path="/visas/:visaType" element={<VisaApplication />} />
              <Route path="/cars" element={<Cars />} />
              <Route path="/italy-cruise" element={<ItalyCruise />} />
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
              <Route path="/kenya-packages" element={<KenyaPackages />} />
              <Route path="/cyprus-packages" element={<CyprusPackages />} />
              <Route path="/america-packages" element={<AmericaPackages />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Router>
        <Toaster />
      </LanguageContext.Provider>
    </div>
  );
}

export default App;
