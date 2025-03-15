
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollPosition } from "../hooks/use-scroll";
import { DesktopNavigation } from "./navbar/DesktopNavigation";
import { MobileMenuButton } from "./navbar/MobileMenuButton";
import { MobileMenu } from "./navbar/MobileMenu";
import { navbarContent } from "./navbar/navbarContent";
import { useLocation } from "react-router-dom";
import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const scrollPosition = useScrollPosition();
  const isScrolled = scrollPosition > 20;
  const location = useLocation();
  const { isEnglish } = useContext(LanguageContext);

  // Close mobile menu when changing routes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const text = isEnglish ? navbarContent.en : navbarContent.ar;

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
      dir={isEnglish ? "ltr" : "rtl"}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center h-20 justify-between">
          {/* Company name */}
          <div className="text-gray-800 font-tajawal font-bold text-lg">
            {text.logo}
          </div>
          
          {/* Navigation menu */}
          <div className="flex items-center justify-center">
            <DesktopNavigation 
              menuItems={text.menu} 
              offersDropdown={text.offersDropdown} 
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
              onClose={() => setIsOpen(false)}
              currentPath={location.pathname}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
