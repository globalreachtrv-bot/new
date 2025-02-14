
import { Menu, Globe } from "lucide-react";
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../App";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isEnglish, setIsEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      logo: "Fursan Najd Travel & Tourism",
      menu: {
        home: "Home",
        hotels: "Hotels",
        flights: "Flights",
        visas: "Visas",
        cars: "Cars",
        santorini: "Romantic Santorini"
      },
      description: "Sunset views, luxurious spa, wine tasting"
    },
    ar: {
      logo: "فرسان نجد للسياحة والسفر",
      menu: {
        home: "الرئيسية",
        hotels: "الفنادق",
        flights: "الطيران",
        visas: "التأشيرات",
        cars: "السيارات",
        santorini: "سانتوريني الرومانسية"
      },
      description: "إطلالات الغروب، سبا فاخر، تذوق النبيذ"
    }
  };

  const toggleLanguage = () => {
    setIsEnglish(!isEnglish);
    document.documentElement.dir = isEnglish ? 'rtl' : 'ltr';
    document.documentElement.lang = isEnglish ? 'ar' : 'en';
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 flex items-center gap-3">
            <Link to="/">
              <img 
                src="/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png" 
                alt="Fursan Najd Logo" 
                className="h-12 w-auto"
              />
            </Link>
            <h1 className="text-2xl font-tajawal font-bold text-primary">{text.logo}</h1>
          </div>
          
          <div className={`hidden md:flex items-center ${isEnglish ? 'space-x-8' : 'space-x-8 space-x-reverse'}`}>
            <Link to="/" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.home}</Link>
            <Link to="/contact" className="font-tajawal text-gray-700 hover:text-accent transition-colors">
              <div className="flex flex-col items-center">
                <span>{text.menu.santorini}</span>
                <span className="text-xs text-gray-500">{text.description}</span>
              </div>
            </Link>
            <Link to="/hotels" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.hotels}</Link>
            <Link to="/flights" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.flights}</Link>
            <Link to="/visas" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.visas}</Link>
            <Link to="/cars" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.cars}</Link>
            
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-1 rounded-md hover:bg-gray-100 transition-colors"
              title={isEnglish ? "التبديل للغة العربية" : "Switch to English"}
            >
              <Globe className="w-5 h-5 text-accent" />
              <span className="font-tajawal text-sm text-gray-700">
                {isEnglish ? "العربية" : "English"}
              </span>
            </button>
          </div>
          
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-1"
              title={isEnglish ? "التبديل للغة العربية" : "Switch to English"}
            >
              <Globe className="w-5 h-5 text-accent" />
            </button>
            
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              <Menu size={24} />
            </button>
          </div>
        </div>
        
        {isOpen && (
          <div className="md:hidden">
            <div className="flex flex-col space-y-4 pb-4">
              <Link to="/" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.home}</Link>
              <Link to="/contact" className="font-tajawal text-gray-700 hover:text-accent transition-colors">
                <div className="flex flex-col">
                  <span>{text.menu.santorini}</span>
                  <span className="text-xs text-gray-500">{text.description}</span>
                </div>
              </Link>
              <Link to="/hotels" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.hotels}</Link>
              <Link to="/flights" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.flights}</Link>
              <Link to="/visas" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.visas}</Link>
              <Link to="/cars" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.cars}</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
