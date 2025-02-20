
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
    <nav className="fixed top-0 right-0 left-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center h-16 justify-between">
          {/* Left section with navigation menu and language toggle */}
          <div className="hidden md:flex items-center gap-4">
            <NavigationMenu menuItems={text.menu} />
            <motion.div whileHover={{ scale: 1.05 }}>
              <Button 
                onClick={toggleLanguage}
                variant="outline"
                className="flex items-center gap-2 font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent"
                title={isEnglish ? "التبديل للغة العربية" : "Switch to English"}
              >
                <Globe className="w-5 h-5" />
                <span className="text-sm hidden md:inline">
                  {isEnglish ? "العربية" : "English"}
                </span>
              </Button>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#33C3F0]">
              <Menu size={24} />
            </button>
          </div>

          {/* Center section with search and phone number */}
          <div className="flex items-center gap-4 flex-1 justify-center">
            <div className="hidden md:block max-w-xs w-full">
              <SearchBar placeholder={text.search} />
            </div>
            <ContactButton whatsappNumber={whatsappNumber} />
          </div>

          {/* Right section with logo */}
          <Link to="/" className="flex items-center gap-3 justify-end">
            <h1 className="text-2xl font-tajawal font-bold text-primary hidden md:block">
              {text.logo}
            </h1>
            <img 
              src="/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png" 
              alt="Fursan Najd Logo" 
              className="h-12 w-auto"
            />
          </Link>
        </div>
        
        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="flex flex-col space-y-4 pb-4">
              <SearchBar placeholder={text.search} isMobile />
              <NavigationMenu 
                menuItems={text.menu} 
                onItemClick={() => setIsOpen(false)} 
              />
              <Button 
                onClick={toggleLanguage}
                variant="outline"
                className="flex items-center gap-2 font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent w-full justify-center"
              >
                <Globe className="w-5 h-5" />
                <span className="text-sm">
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
