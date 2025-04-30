
import { useState, useContext, useEffect } from "react";
import { LanguageContext } from "../App";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollPosition } from "../hooks/use-scroll";
import { DesktopNavigation } from "./navbar/DesktopNavigation";
import { MobileMenuButton } from "./navbar/MobileMenuButton";
import { NavbarLogo } from "./navbar/NavbarLogo";
import { MobileMenu } from "./navbar/MobileMenu";
import { navbarContent } from "./navbar/navbarContent";
import { useLocation } from "react-router-dom";
import { Globe } from "lucide-react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isEnglish, setIsEnglish } = useContext(LanguageContext);
  const scrollPosition = useScrollPosition();
  const isScrolled = scrollPosition > 20;
  const location = useLocation();

  // Close mobile menu when changing routes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = navbarContent[currentLang];

  const toggleLanguage = () => {
    setIsEnglish(!isEnglish);
  };

  const navbarVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.nav 
      initial="hidden"
      animate="visible"
      variants={navbarVariants}
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-md" 
          : "bg-gradient-to-r from-white/90 to-white/85 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center h-20 justify-between">
          {/* Left side: Logo (اسم الشركة في الزاوية اليسرى) */}
          <div className="flex-shrink-0">
            <NavbarLogo isEnglish={isEnglish} />
          </div>

          {/* Middle: Language Toggle */}
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-1 mx-2 px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors duration-200 shadow-sm border border-white/10"
          >
            <Globe className="h-4 w-4" />
            <span className="text-sm font-medium">
              {isEnglish ? "العربية" : "English"}
            </span>
          </button>

          {/* Right side: Navigation */}
          <div className="flex items-center">
            <DesktopNavigation 
              menuItems={navbarContent[currentLang].destinations} 
              services={navbarContent[currentLang].services}
              specialOffers={navbarContent[currentLang].specialOffers}
              isEnglish={isEnglish}
              currentPath={location.pathname}
            />

            {/* Mobile menu button */}
            <MobileMenuButton isOpen={isOpen} setIsOpen={setIsOpen} />
          </div>
        </div>
        
        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <MobileMenu 
              destinations={navbarContent[currentLang].destinations}
              services={navbarContent[currentLang].services}
              specialOffers={navbarContent[currentLang].specialOffers}
              isEnglish={isEnglish} 
              onClose={() => setIsOpen(false)}
              currentPath={location.pathname}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
