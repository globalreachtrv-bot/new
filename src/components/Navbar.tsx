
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

  const toggleLanguage = () => {
    setIsEnglish(!isEnglish);
    document.documentElement.dir = isEnglish ? 'rtl' : 'ltr';
    document.documentElement.lang = isEnglish ? 'ar' : 'en';
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = navbarContent[currentLang];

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
          {/* Logo section - Always on the right */}
          <div className="order-last md:order-last ml-auto">
            <NavbarLogo text={text.logo} isEnglish={isEnglish} />
          </div>

          {/* Navigation menu and language toggle - Always on the left */}
          <div className="flex items-center">
            <DesktopNavigation 
              menuItems={text.menu} 
              offersDropdown={text.offersDropdown} 
              toggleLanguage={toggleLanguage}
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
              text={text} 
              isEnglish={isEnglish} 
              toggleLanguage={toggleLanguage} 
              onClose={() => setIsOpen(false)}
              currentPath={location.pathname}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
