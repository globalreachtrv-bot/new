
import { Menu, Globe, ChevronDown } from "lucide-react";
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../App";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { NavigationMenu } from "./navbar/NavigationMenu";
import { ContactButton } from "./navbar/ContactButton";
import { MonthlyOffersMenu } from "./navbar/MonthlyOffersMenu";

const content = {
  en: {
    logo: "Fursan Najd Travel & Tourism",
    menu: {
      home: "Home",
      monthlyOffers: "Monthly Offers",
      hotels: "Tourism Packages",
      flights: "Cruise",
      visas: "Visas",
      cars: "Cars",
      call: "Call Us"
    },
    offersDropdown: {
      egyptOffer: "Egypt Offer",
      parisOffer: "Paris Offer",
      londonOffer: "London Offer",
      moscowOffer: "Moscow Offer"
    }
  },
  ar: {
    logo: "فرسان نجد للسياحة والسفر",
    menu: {
      home: "الرئيسية",
      monthlyOffers: "عروض الشهر",
      hotels: "باقات سياحية",
      flights: "كروز",
      visas: "التأشيرات",
      cars: "السيارات",
      call: "اتصل بنا"
    },
    offersDropdown: {
      egyptOffer: "عرض مصر",
      parisOffer: "عرض باريس",
      londonOffer: "عرض لندن",
      moscowOffer: "عرض موسكو"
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
    <nav className="fixed top-0 right-0 left-0 z-50 bg-gradient-to-r from-white/95 to-white/90 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center h-20 justify-between">
          {/* Left section with navigation menu and language toggle */}
          <div className="hidden md:flex items-center gap-6">
            <NavigationMenu 
              menuItems={text.menu} 
              monthlyOffersDropdown={text.offersDropdown}
            />
            <motion.div whileHover={{ scale: 1.05 }}>
              <Button 
                onClick={toggleLanguage}
                variant="outline"
                className="flex items-center gap-2 font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent rounded-full px-6"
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
            <Button
              variant="ghost"
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#33C3F0] hover:bg-[#33C3F0]/10"
            >
              <Menu size={24} />
            </Button>
          </div>

          {/* Center section with phone number */}
          <div className="flex items-center gap-4 flex-1 justify-center">
            <ContactButton whatsappNumber={whatsappNumber} />
          </div>

          {/* Right section with logo */}
          <Link to="/" className="flex items-center gap-4 justify-end">
            <h1 className="text-2xl font-tajawal font-bold bg-gradient-to-r from-[#33C3F0] to-[#2B4C7E] bg-clip-text text-transparent hidden md:block">
              {text.logo}
            </h1>
            <motion.img 
              whileHover={{ scale: 1.05 }}
              src="/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png" 
              alt="Fursan Najd Logo" 
              className="h-14 w-auto transition-transform duration-300"
            />
          </Link>
        </div>
        
        {/* Mobile menu */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white shadow-lg rounded-b-xl"
          >
            <div className="flex flex-col space-y-4 p-6">
              <NavigationMenu 
                menuItems={text.menu} 
                monthlyOffersDropdown={text.offersDropdown}
                onItemClick={() => setIsOpen(false)} 
              />
              <Button 
                onClick={toggleLanguage}
                variant="outline"
                className="flex items-center gap-2 font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent w-full justify-center rounded-full"
              >
                <Globe className="w-5 h-5" />
                <span className="text-sm">
                  {isEnglish ? "العربية" : "English"}
                </span>
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};
