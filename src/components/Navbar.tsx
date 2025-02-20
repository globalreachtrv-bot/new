
import { Menu, Globe } from "lucide-react";
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../App";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { SearchBar } from "./navbar/SearchBar";
import { NavigationMenu } from "./navbar/NavigationMenu";
import { ContactButton } from "./navbar/ContactButton";

const content = {
  en: {
    logo: "Fursan Najd Travel & Tourism",
    search: "Search packages, visas, hotels...",
    menu: {
      home: "Home",
      hotels: "Packages",
      flights: "Cruise",
      visas: "Visas",
      cars: "Cars",
      call: "Call Us"
    }
  },
  ar: {
    logo: "فرسان نجد للسياحة والسفر",
    search: "ابحث عن الباقات والتأشيرات والفنادق...",
    menu: {
      home: "الرئيسية",
      hotels: "الباقات",
      flights: "كروز",
      visas: "التأشيرات",
      cars: "السيارات",
      call: "اتصل بنا"
    }
  }
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isEnglish, setIsEnglish } = useContext(LanguageContext);
  const whatsappNumber = "966535199242";

  const toggleLanguage = () => {
    setIsEnglish(!isEnglish);
    document.documentElement.dir = isEnglish ? 'rtl' : 'ltr';
    document.documentElement.lang = isEnglish ? 'ar' : 'en';
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-white/90 backdrop-blur-md shadow-md">
      <div className="container mx-auto px-6">
        <div className="flex items-center h-20 justify-between">
          {/* Left section with navigation menu and language toggle */}
          <div className="hidden md:flex items-center space-x-8">
            <NavigationMenu menuItems={text.menu} />
            <div className="h-8 w-[1px] bg-gray-200"></div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Button 
                onClick={toggleLanguage}
                variant="outline"
                className="flex items-center gap-2 font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent px-4"
                title={isEnglish ? "التبديل للغة العربية" : "Switch to English"}
              >
                <Globe className="w-5 h-5" />
                <span className="text-sm hidden md:inline font-medium">
                  {isEnglish ? "العربية" : "English"}
                </span>
              </Button>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-[#33C3F0] hover:text-[#33C3F0]/80 transition-colors p-2"
            >
              <Menu size={28} />
            </button>
          </div>

          {/* Center section with search and phone number */}
          <div className="flex items-center gap-6 flex-1 justify-center max-w-2xl mx-auto px-4">
            <div className="hidden md:block flex-1 max-w-md">
              <SearchBar placeholder={text.search} />
            </div>
            <ContactButton whatsappNumber={whatsappNumber} />
          </div>

          {/* Right section with logo */}
          <Link 
            to="/" 
            className="flex items-center gap-4 justify-end hover:opacity-90 transition-opacity"
          >
            <h1 className="text-2xl font-tajawal font-bold text-primary hidden md:block">
              {text.logo}
            </h1>
            <img 
              src="/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png" 
              alt="Fursan Najd Logo" 
              className="h-14 w-auto"
            />
          </Link>
        </div>
        
        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden animate-fade-up">
            <div className="flex flex-col space-y-5 py-6 border-t border-gray-100">
              <SearchBar placeholder={text.search} isMobile />
              <div className="px-2">
                <NavigationMenu 
                  menuItems={text.menu} 
                  onItemClick={() => setIsOpen(false)} 
                />
              </div>
              <div className="h-[1px] w-full bg-gray-100"></div>
              <Button 
                onClick={toggleLanguage}
                variant="outline"
                className="flex items-center gap-2 font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent w-full justify-center"
              >
                <Globe className="w-5 h-5" />
                <span className="text-sm font-medium">
                  {isEnglish ? "العربية" : "English"}
                </span>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
