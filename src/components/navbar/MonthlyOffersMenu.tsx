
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
  isEnglish?: boolean;
  onItemClick?: () => void;
  currentPath?: string;
}

export const MonthlyOffersMenu = ({ 
  title, 
  items, 
  isEnglish = true, 
  onItemClick,
  currentPath = '/'
}: MonthlyOffersMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement>(null);

  const offerPaths = {
    egyptOffer: "/cairo-hotels",
    parisOffer: "/paris-offer",
    londonOffer: "/london-tour",
    moscowOffer: "/moscow-offers"
  };

  const isOfferActive = () => {
    return Object.values(offerPaths).some(path => currentPath === path);
  };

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
      color: "#33C3F0",
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const dropdownVariants = {
    hidden: { 
      opacity: 0,
      y: -10,
      scale: 0.95,
      transition: {
        duration: 0.2
      }
    },
    visible: { 
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -5 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.2
      }
    })
  };

  const isActive = isOfferActive();

  return (
    <motion.div
      ref={menuRef}
      className="relative"
      variants={menuItemVariants}
      whileHover="hover"
    >
      <Button
        variant="ghost"
        className={`font-tajawal text-lg font-medium w-full md:w-auto justify-start md:justify-center ${isActive || isOpen ? 'text-[#33C3F0] font-bold' : 'text-black'} hover:text-[#33C3F0] hover:bg-white/10`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="flex items-center gap-1.5">
          {title}
          {isOpen ? (
            <ChevronUp className="h-4 w-4 transition-transform duration-200" />
          ) : (
            <ChevronDown className="h-4 w-4 transition-transform duration-200" />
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
            className={`absolute top-full z-50 mt-1 w-56 rounded-md bg-white shadow-xl ring-1 ring-black/5 backdrop-blur-sm focus:outline-none ${
              !isEnglish ? "right-0" : "left-0"
            }`}
          >
            <div className="py-1.5 overflow-hidden">
              <motion.button
                custom={0}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                onClick={() => handleNavigation(offerPaths.egyptOffer)}
                className={`flex w-full items-center px-4 py-2.5 text-sm font-tajawal ${currentPath === offerPaths.egyptOffer ? 'text-[#33C3F0] font-bold bg-blue-50' : 'text-gray-700'} hover:bg-blue-50 hover:text-[#33C3F0] transition-colors`}
              >
                {items.egyptOffer}
              </motion.button>
              <motion.button
                custom={1}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                onClick={() => handleNavigation(offerPaths.parisOffer)}
                className={`flex w-full items-center px-4 py-2.5 text-sm font-tajawal ${currentPath === offerPaths.parisOffer ? 'text-[#33C3F0] font-bold bg-blue-50' : 'text-gray-700'} hover:bg-blue-50 hover:text-[#33C3F0] transition-colors`}
              >
                {items.parisOffer}
              </motion.button>
              <motion.button
                custom={2}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                onClick={() => handleNavigation(offerPaths.londonOffer)}
                className={`flex w-full items-center px-4 py-2.5 text-sm font-tajawal ${currentPath === offerPaths.londonOffer ? 'text-[#33C3F0] font-bold bg-blue-50' : 'text-gray-700'} hover:bg-blue-50 hover:text-[#33C3F0] transition-colors`}
              >
                {items.londonOffer}
              </motion.button>
              <motion.button
                custom={3}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                onClick={() => handleNavigation(offerPaths.moscowOffer)}
                className={`flex w-full items-center px-4 py-2.5 text-sm font-tajawal ${currentPath === offerPaths.moscowOffer ? 'text-[#33C3F0] font-bold bg-blue-50' : 'text-gray-700'} hover:bg-blue-50 hover:text-[#33C3F0] transition-colors`}
              >
                {items.moscowOffer}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
