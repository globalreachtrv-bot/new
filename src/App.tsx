
import { useState, useEffect, ReactNode } from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "./pages/NotFound";
import { Navbar } from "./components/Navbar";
import { LanguageContext } from "./context/LanguageContext";

// Create page component for Index/Home
import Index from "./pages/Index";

// Create basic page components for all routes
const Home = () => <Index />;
const CairoHotels = () => <div className="pt-24 container mx-auto px-4">صفحة فنادق القاهرة</div>;
const MonthlyCruise = () => <div className="pt-24 container mx-auto px-4">رحلات بحرية شهرية</div>;
const ItalyCruise = () => <div className="pt-24 container mx-auto px-4">رحلات إيطاليا البحرية</div>;
const TurkishPackages = () => <div className="pt-24 container mx-auto px-4">باقات تركيا</div>;
const CaucasusPackages = () => <div className="pt-24 container mx-auto px-4">باقات القوقاز</div>;
const BalkanPackages = () => <div className="pt-24 container mx-auto px-4">باقات البلقان</div>;
const VisaServices = () => <div className="pt-24 container mx-auto px-4">خدمات التأشيرة</div>;
const VisaApplication = () => <div className="pt-24 container mx-auto px-4">طلب تأشيرة</div>;
const RussiaTour = () => <div className="pt-24 container mx-auto px-4">جولة روسيا</div>;
const LondonTour = () => <div className="pt-24 container mx-auto px-4">جولة لندن</div>;
const ParisOffer = () => <div className="pt-24 container mx-auto px-4">عروض باريس</div>;
const ThailandPackage = () => <div className="pt-24 container mx-auto px-4">باقة تايلاند</div>;
const MoscowOffers = () => <div className="pt-24 container mx-auto px-4">عروض موسكو</div>;
const CarsService = () => <div className="pt-24 container mx-auto px-4">خدمة السيارات</div>;
const SingaporePackage = () => <div className="pt-24 container mx-auto px-4">باقة سنغافورة</div>;
const PolandTour = () => <div className="pt-24 container mx-auto px-4">جولة بولندا</div>;
const PackagesGallery = () => <div className="pt-24 container mx-auto px-4">معرض الباقات</div>;
const AsiaPackages = () => <div className="pt-24 container mx-auto px-4">باقات آسيا</div>;
const AfricaEuropePackages = () => <div className="pt-24 container mx-auto px-4">باقات أفريقيا وأوروبا</div>;
const ContactPage = () => <div className="pt-24 container mx-auto px-4">صفحة الاتصال</div>;
const SpecialRequests = () => <div className="pt-24 container mx-auto px-4">طلبات خاصة</div>;
const Dashboard = () => <div className="pt-24 container mx-auto px-4">لوحة التحكم</div>;

// Simple ScrollToTop component
const ScrollToTop = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return null;
};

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
    <BrowserRouter>
      <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
        <div className="font-tajawal">
          <ScrollToTop />
          <Navbar />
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
    </BrowserRouter>
  );
};

export default App;
