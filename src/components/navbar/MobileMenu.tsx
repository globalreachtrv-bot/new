
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { NavItem, NavServiceItem } from "@/types/admin";
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Globe } from "lucide-react";

interface MobileMenuProps {
  destinations: NavItem[];
  services: NavServiceItem[];
  specialOffers: NavServiceItem[];
  isEnglish: boolean;
  onClose: () => void;
  currentPath: string;
}

export const MobileMenu = ({ 
  destinations, 
  services, 
  specialOffers, 
  isEnglish, 
  onClose, 
  currentPath 
}: MobileMenuProps) => {
  const { setIsEnglish } = useContext(LanguageContext);
  
  const isActive = (path: string) => {
    return currentPath === path;
  };

  const toggleLanguage = () => {
    setIsEnglish(!isEnglish);
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="lg:hidden overflow-hidden"
    >
      <div className="py-4 bg-white shadow-md rounded-b-lg">
        <nav className="flex flex-col space-y-1 font-tajawal">
          {/* Language Toggle */}
          <button 
            onClick={toggleLanguage} 
            className="flex items-center gap-2 px-4 py-3 text-primary border-b border-gray-100"
          >
            <Globe className="h-4 w-4" />
            <span>{isEnglish ? "تغيير للعربية" : "Switch to English"}</span>
          </button>
          
          {/* Home */}
          <Link 
            to="/" 
            className={`px-4 py-2 hover:bg-gray-100 ${isActive("/") ? "text-primary" : ""}`}
            onClick={onClose}
          >
            {isEnglish ? "Home" : "الرئيسية"}
          </Link>
          
          {/* Destinations Section */}
          <div className="px-4 py-2 font-semibold border-t border-gray-100">
            {isEnglish ? "Destinations" : "باكجات"}
          </div>
          
          {destinations.map((item, index) => (
            <Link 
              key={index}
              to={item.link || "#"} 
              className={`px-6 py-2 hover:bg-gray-100 ${isActive(item.link || "") ? "text-primary" : ""}`}
              onClick={onClose}
            >
              {item.name}
            </Link>
          ))}
          
          {/* Services Section */}
          <div className="px-4 py-2 font-semibold border-t border-gray-100">
            {isEnglish ? "Our Services" : "خدماتنا"}
          </div>
          
          {services.map((item, index) => (
            <Link 
              key={index}
              to={item.link || "#"} 
              className={`px-6 py-2 hover:bg-gray-100 ${isActive(item.link || "") ? "text-primary" : ""}`}
              onClick={onClose}
            >
              {item.name}
            </Link>
          ))}
          
          {/* Special Offers Section */}
          <div className="px-4 py-2 font-semibold border-t border-gray-100">
            {isEnglish ? "Special Offers" : "عروض مميزة"}
          </div>
          
          {specialOffers.map((item, index) => (
            <Link 
              key={index}
              to={item.link || "#"} 
              className={`px-6 py-2 hover:bg-gray-100 ${isActive(item.link || "") ? "text-primary" : ""}`}
              onClick={onClose}
            >
              {item.name}
            </Link>
          ))}
          
          {/* Contact */}
          <Link 
            to="/contact-us" 
            className={`px-4 py-2 hover:bg-gray-100 border-t border-gray-100 ${isActive("/contact-us") ? "text-primary" : ""}`}
            onClick={onClose}
          >
            {isEnglish ? "Contact Us" : "اتصل بنا"}
          </Link>
        </nav>
      </div>
    </motion.div>
  );
};
