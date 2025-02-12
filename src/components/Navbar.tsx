
import { Menu, Globe } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  isEnglish: boolean;
  setIsEnglish: (value: boolean) => void;
}

export const Navbar = ({ isEnglish, setIsEnglish }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const content = {
    en: {
      logo: "Fursan Najd Travel & Tourism",
      menu: {
        home: "Home",
        hotels: "Hotels",
        flights: "Flights",
        visas: "Visas",
        cars: "Cars"
      }
    },
    ar: {
      logo: "فرسان نجد للسياحة والسفر",
      menu: {
        home: "الرئيسية",
        hotels: "الفنادق",
        flights: "الطيران",
        visas: "التأشيرات",
        cars: "السيارات"
      }
    }
  };

  const toggleLanguage = () => {
    setIsEnglish(!isEnglish);
    // Update HTML dir and lang attributes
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
            {/* Automatic Logo */}
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <span className="text-xl font-bold text-white font-tajawal">
                {isEnglish ? 'F' : 'ف'}
              </span>
            </div>
            <h1 className="text-2xl font-tajawal font-bold text-primary">{text.logo}</h1>
          </div>
          
          <div className={`hidden md:flex items-center ${isEnglish ? 'space-x-8' : 'space-x-8 space-x-reverse'}`}>
            <a href="#" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.home}</a>
            <a href="#hotels" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.hotels}</a>
            <a href="#flights" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.flights}</a>
            <a href="#visas" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.visas}</a>
            <a href="#cars" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.cars}</a>
            
            {/* Language Toggle Button */}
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
            {/* Mobile Language Toggle */}
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-1"
              title={isEnglish ? "التبديل للغة العربية" : "Switch to English"}
            >
              <Globe className="w-5 h-5 text-accent" />
            </button>
            
            {/* Mobile Menu Button */}
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              <Menu size={24} />
            </button>
          </div>
        </div>
        
        {isOpen && (
          <div className="md:hidden">
            <div className="flex flex-col space-y-4 pb-4">
              <a href="#" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.home}</a>
              <a href="#hotels" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.hotels}</a>
              <a href="#flights" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.flights}</a>
              <a href="#visas" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.visas}</a>
              <a href="#cars" className="font-tajawal text-gray-700 hover:text-accent transition-colors">{text.menu.cars}</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
