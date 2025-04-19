
import { useState, useContext, useEffect } from "react";
import { LanguageContext } from "../App";
import { motion, AnimatePresence } from "framer-motion";
import { DesktopNavigation } from "./navbar/DesktopNavigation";
import { MobileMenuButton } from "./navbar/MobileMenuButton";
import { NavbarLogo } from "./navbar/NavbarLogo";
import { MobileMenu } from "./navbar/MobileMenu";
import { navbarContent } from "./navbar/navbarContent";
import { useLocation } from "react-router-dom";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isEnglish } = useContext(LanguageContext);
  
  // Safely track scroll position with state
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Use useEffect to safely apply the scroll position hook in client-side only
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    // Set initial value
    handleScroll();
    
    // Add event listener
    window.addEventListener("scroll", handleScroll);
    
    // Cleanup
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when changing routes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Debug route changes
  useEffect(() => {
    console.log('Navbar - Current path:', location.pathname);
  }, [location.pathname]);

  const currentLang = 'ar';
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
          {/* Left side: Logo (اسم الشركة في الزاوية اليسرى) */}
          <div className="flex-shrink-0">
            <NavbarLogo text={text.logo} isEnglish={isEnglish} />
          </div>

          {/* Right side: Navigation */}
          <div className="flex items-center">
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
