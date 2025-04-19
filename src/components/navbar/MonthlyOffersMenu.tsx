
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";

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

  const handleMouseEnter = () => setIsOpen(true);
  const handleMouseLeave = () => setIsOpen(false);

  const handleNavigation = (path: string) => {
    navigate(path);
    if (onItemClick) onItemClick();
    setIsOpen(false);
  };

  const isActive = (path: string) => {
    return currentPath === path;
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

  const getButtonStyle = (path: string) => {
    const isActivePath = isActive(path);
    return `font-tajawal ${isActivePath ? 'text-[#33C3F0] font-bold' : 'text-black'} hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg font-medium relative`;
  };

  return (
    <motion.div
      variants={menuItemVariants}
      whileHover="hover"
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Button
        variant="ghost"
        className={`${getButtonStyle('/monthly-offers')} flex items-center gap-1`}
      >
        {title} <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </Button>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          className="absolute left-0 top-full mt-0 bg-white shadow-lg rounded-md overflow-hidden z-50 w-56"
        >
          <div className="py-2">
            <Button
              variant="ghost"
              className={`${getButtonStyle('/cairo-hotels')} text-sm px-3 py-2 h-auto w-full justify-start`}
              onClick={() => handleNavigation("/cairo-hotels")}
            >
              {items.egyptOffer}
            </Button>
            <Button
              variant="ghost"
              className={`${getButtonStyle('/paris-offer')} text-sm px-3 py-2 h-auto w-full justify-start`}
              onClick={() => handleNavigation("/paris-offer")}
            >
              {items.parisOffer}
            </Button>
            <Button
              variant="ghost"
              className={`${getButtonStyle('/london-tour')} text-sm px-3 py-2 h-auto w-full justify-start`}
              onClick={() => handleNavigation("/london-tour")}
            >
              {items.londonOffer}
            </Button>
            <Button
              variant="ghost"
              className={`${getButtonStyle('/moscow-offers')} text-sm px-3 py-2 h-auto w-full justify-start`}
              onClick={() => handleNavigation("/moscow-offers")}
            >
              {items.moscowOffer}
            </Button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};
