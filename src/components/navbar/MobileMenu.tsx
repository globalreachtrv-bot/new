
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { NavigationMenu } from "./NavigationMenu";
import { Button } from "../ui/button";

interface MobileMenuProps {
  text: {
    logo: string;
    menu: {
      home: string;
      monthlyOffers: string;
      tourismPackages: string;
      cruise: string;
      visas: string;
      cars: string;
      call: string;
    };
    offersDropdown: {
      egyptOffer: string;
      parisOffer: string;
      londonOffer: string;
      moscowOffer: string;
    };
  };
  isEnglish: boolean;
  toggleLanguage: () => void;
  onClose: () => void;
  currentPath: string;
}

export const MobileMenu = ({ text, isEnglish, toggleLanguage, onClose, currentPath }: MobileMenuProps) => {
  const mobileMenuVariants = {
    hidden: { opacity: 0, y: -20, height: 0 },
    visible: { 
      opacity: 1, 
      y: 0,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    exit: {
      opacity: 0,
      y: -20,
      height: 0,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={mobileMenuVariants}
      className="md:hidden bg-white/95 backdrop-blur-md shadow-lg rounded-b-xl overflow-hidden"
    >
      <div className="flex flex-col space-y-4 p-6">
        <NavigationMenu 
          menuItems={text.menu} 
          monthlyOffersDropdown={text.offersDropdown}
          isEnglish={isEnglish}
          onItemClick={onClose}
          currentPath={currentPath}
        />
        <Button 
          onClick={toggleLanguage}
          variant="outline"
          className="flex items-center justify-center gap-2 font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent w-full rounded-full py-2.5"
        >
          <Globe className="w-5 h-5" />
          <span className="text-sm font-medium">
            {isEnglish ? "العربية" : "English"}
          </span>
        </Button>
      </div>
    </motion.div>
  );
};
