
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

interface MonthlyOffersMenuProps {
  title: string;
  items: {
    egyptOffer: string;
    parisOffer: string;
    londonOffer: string;
    moscowOffer: string;
  };
  onItemClick?: () => void;
}

export const MonthlyOffersMenu = ({ title, items, onItemClick }: MonthlyOffersMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsOpen(false);
    onItemClick?.();
  };

  const menuItemVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const dropdownVariants = {
    hidden: { 
      opacity: 0,
      y: -5,
      transition: {
        duration: 0.2
      }
    },
    visible: { 
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <motion.div
      ref={menuRef}
      className="relative"
      variants={menuItemVariants}
      whileHover="hover"
    >
      <Button
        variant="ghost"
        className="font-tajawal text-black hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="flex items-center gap-1">
          {title}
          {isOpen ? (
            <ChevronUp className="h-4 w-4 ml-1" />
          ) : (
            <ChevronDown className="h-4 w-4 ml-1" />
          )}
        </span>
      </Button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={dropdownVariants}
            className="absolute top-full z-50 mt-1 w-48 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none md:w-56"
          >
            <div className="py-1">
              <button
                onClick={() => handleNavigation("/cairo-hotels")}
                className="block w-full text-left px-4 py-2 text-sm font-tajawal text-gray-700 hover:bg-gray-100 hover:text-[#33C3F0]"
              >
                {items.egyptOffer}
              </button>
              <button
                onClick={() => handleNavigation("/paris-offer")}
                className="block w-full text-left px-4 py-2 text-sm font-tajawal text-gray-700 hover:bg-gray-100 hover:text-[#33C3F0]"
              >
                {items.parisOffer}
              </button>
              <button
                onClick={() => handleNavigation("/london-tour")}
                className="block w-full text-left px-4 py-2 text-sm font-tajawal text-gray-700 hover:bg-gray-100 hover:text-[#33C3F0]"
              >
                {items.londonOffer}
              </button>
              <button
                onClick={() => handleNavigation("/moscow-offers")}
                className="block w-full text-left px-4 py-2 text-sm font-tajawal text-gray-700 hover:bg-gray-100 hover:text-[#33C3F0]"
              >
                {items.moscowOffer}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
