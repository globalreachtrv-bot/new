
import { useState, useContext } from "react";
import { LanguageContext } from "../App";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollPosition } from "../hooks/use-scroll";
import { DesktopNavigation } from "./navbar/DesktopNavigation";
import { MobileMenuButton } from "./navbar/MobileMenuButton";
import { ContactButton } from "./navbar/ContactButton";
import { NavbarLogo } from "./navbar/NavbarLogo";
import { MobileMenu } from "./navbar/MobileMenu";
import { navbarContent } from "./navbar/navbarContent";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isEnglish, setIsEnglish } = useContext(LanguageContext);
  const whatsappNumber = "966535199242";
  const scrollPosition = useScrollPosition();
  const isScrolled = scrollPosition > 20;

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
          {/* Left section with navigation menu and language toggle */}
          <DesktopNavigation 
            menuItems={text.menu} 
            offersDropdown={text.offersDropdown} 
            toggleLanguage={toggleLanguage}
            isEnglish={isEnglish}
          />

          {/* Mobile menu button */}
          <MobileMenuButton isOpen={isOpen} setIsOpen={setIsOpen} />

          {/* Center section with phone number */}
          <div className="flex items-center gap-4 flex-1 justify-center">
            <ContactButton whatsappNumber={whatsappNumber} />
          </div>

          {/* Right section with logo */}
          <NavbarLogo text={text.logo} />
        </div>
        
        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <MobileMenu 
              text={text} 
              isEnglish={isEnglish} 
              toggleLanguage={toggleLanguage} 
              onClose={() => setIsOpen(false)} 
            />
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
