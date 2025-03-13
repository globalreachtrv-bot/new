
import { Phone, Mail } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { Link } from "react-router-dom";

export const FooterSection = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      copyright: "© 2025 All rights reserved to Fursan Najd Travel & Tourism",
      terms: "Terms & Conditions",
      about: "About Us",
      altText: "Ministry and Travel Authority Logos",
      contactUs: "Contact Us",
      importantPages: "Important Pages",
      featuredDestinations: "Featured Destinations",
      home: "Home",
      services: "Our Services",
      packages: "Tourism Packages",
      destinations: {
        indonesia: "Indonesia",
        russia: "Russia",
        mauritius: "Mauritius",
        thailand: "Thailand",
        poland: "Poland",
        malaysia: "Malaysia"
      }
    },
    ar: {
      copyright: "© جميع الحقوق محفوظة لوكالة فرسان نجد للسفر والسياحة 2025",
      terms: "الشروط والأحكام",
      about: "من نحن",
      altText: "شعارات الوزارات وهيئات السفر",
      contactUs: "تواصل معنا",
      importantPages: "صفحات تهمك",
      featuredDestinations: "وجهات مميزة",
      home: "الرئيسية",
      services: "خدماتنا",
      packages: "باكجات سياحية",
      destinations: {
        indonesia: "اندونيسيا",
        russia: "روسيا",
        mauritius: "موريشيوس",
        thailand: "تايلند",
        poland: "بولندا",
        malaysia: "ماليزيا"
      }
    }
  };

  const text = isEnglish ? content.en : content.ar;

  return (
    <footer className="py-12 bg-black/80">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-4 mb-8">
          {/* Contact Section */}
          <div>
            <h3 className="text-white font-tajawal font-bold text-lg mb-4">
              {text.contactUs}
            </h3>
            <div className="space-y-2">
              <a 
                href="tel:00966535199242" 
                className="flex items-center text-white/80 hover:text-white transition-colors gap-2 font-tajawal"
              >
                <Phone size={16} />
                <span dir="ltr">00966535199242</span>
              </a>
              <a 
                href="mailto:info@fursnajd.com" 
                className="flex items-center text-white/80 hover:text-white transition-colors gap-2 font-tajawal"
              >
                <Mail size={16} />
                <span>info@fursnajd.com</span>
              </a>
            </div>
          </div>

          {/* Important Pages */}
          <div>
            <h3 className="text-white font-tajawal font-bold text-lg mb-4">
              {text.importantPages}
            </h3>
            <div className="space-y-2">
              <Link 
                to="/" 
                className="block text-white/80 hover:text-white transition-colors font-tajawal"
              >
                {text.home}
              </Link>
              <Link 
                to="/about" 
                className="block text-white/80 hover:text-white transition-colors font-tajawal"
              >
                {text.about}
              </Link>
              <Link 
                to="/services" 
                className="block text-white/80 hover:text-white transition-colors font-tajawal"
              >
                {text.services}
              </Link>
              <Link 
                to="/packages" 
                className="block text-white/80 hover:text-white transition-colors font-tajawal"
              >
                {text.packages}
              </Link>
            </div>
          </div>

          {/* Featured Destinations */}
          <div>
            <h3 className="text-white font-tajawal font-bold text-lg mb-4">
              {text.featuredDestinations}
            </h3>
            <div className="space-y-2">
              <Link 
                to="/indonesia-packages" 
                className="block text-white/80 hover:text-white transition-colors font-tajawal"
              >
                {text.destinations.indonesia}
              </Link>
              <Link 
                to="/russia-tour" 
                className="block text-white/80 hover:text-white transition-colors font-tajawal"
              >
                {text.destinations.russia}
              </Link>
              <Link 
                to="/mauritius-magic" 
                className="block text-white/80 hover:text-white transition-colors font-tajawal"
              >
                {text.destinations.mauritius}
              </Link>
              <Link 
                to="/thailand-packages" 
                className="block text-white/80 hover:text-white transition-colors font-tajawal"
              >
                {text.destinations.thailand}
              </Link>
              <Link 
                to="/poland-tour" 
                className="block text-white/80 hover:text-white transition-colors font-tajawal"
              >
                {text.destinations.poland}
              </Link>
              <Link 
                to="/malaysia-packages" 
                className="block text-white/80 hover:text-white transition-colors font-tajawal"
              >
                {text.destinations.malaysia}
              </Link>
            </div>
          </div>

          {/* Logos Section */}
          <div>
            <div className="flex flex-wrap gap-4 justify-center">
              {/* Ministry of Tourism */}
              <img
                src="/lovable-uploads/db85381e-e66e-4d92-b1de-bd43d7d12fdc.png"
                alt="Ministry of Tourism"
                className="h-14 w-auto"
              />
              
              {/* Tourism Authority */}
              <img
                src="/lovable-uploads/53250239-dabd-422a-a97e-6f4e1b0e8a50.png"
                alt="Tourism Authority"
                className="h-14 w-auto"
              />
              
              {/* Ministry of Commerce */}
              <img
                src="/lovable-uploads/e853912d-561a-4ee6-a7d9-82fde2f8ab17.png"
                alt="Ministry of Commerce"
                className="h-14 w-auto"
              />
              
              {/* Fursan Najd Travel */}
              <img
                src="/lovable-uploads/e5fe00f1-38c8-4cfc-8555-f76e0e044fc1.png"
                alt="Fursan Najd Travel"
                className="h-14 w-auto"
              />
              
              {/* IATA */}
              <img
                src="/lovable-uploads/53b26d22-f6af-4d79-80a9-8cc60768fbec.png"
                alt="IATA"
                className="h-14 w-auto"
              />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-4 px-4">
          <p className="text-white/80 font-tajawal text-sm text-center">
            {text.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};
