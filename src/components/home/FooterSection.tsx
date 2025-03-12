
import { Facebook, Instagram, Twitter, Phone, Mail } from "lucide-react";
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
      altText: "Ministry Logos",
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
      altText: "شعارات الوزارات",
      contactUs: "تواصل معنا",
      importantPages: "صفحات تهمك",
      featuredDestinations: "وجهات مميزة",
      home: "الرئيسية",
      services: "خدماتنا",
      packages: "البرامج السياحية",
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

          {/* Logo and Social Links */}
          <div>
            <img
              src="/lovable-uploads/99a947d5-fd81-44c1-b178-23f22d8c971e.png"
              alt={text.altText}
              className="h-14 w-auto mb-4"
            />
            <div className="flex items-center gap-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-white/80 hover:text-white transition-colors"
              >
                <Facebook size={24} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="text-white/80 hover:text-white transition-colors"
              >
                <Twitter size={24} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white/80 hover:text-white transition-colors"
              >
                <Instagram size={24} />
              </a>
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
