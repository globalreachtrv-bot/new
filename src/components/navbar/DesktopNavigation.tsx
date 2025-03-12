
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { Button } from "../ui/button";
import { NavigationMenu } from "./NavigationMenu";

interface DesktopNavigationProps {
  menuItems: {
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
  toggleLanguage: () => void;
  isEnglish: boolean;
  currentPath: string;
}

export const DesktopNavigation = ({ 
  menuItems, 
  offersDropdown, 
  toggleLanguage, 
  isEnglish,
  currentPath
}: DesktopNavigationProps) => {
  return (
    <div className="hidden md:flex items-center gap-6">
      {/* زر تبديل اللغة (يظهر أولاً من اليسار) */}
      <motion.div whileHover={{ scale: 1.05 }}>
        <Button 
          onClick={toggleLanguage}
          variant="outline"
          className="flex items-center gap-2 font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent rounded-full px-6"
          title={isEnglish ? "التبديل للغة العربية" : "Switch to English"}
        >
          <Globe className="w-5 h-5" />
          <span className="text-sm hidden md:inline font-medium">
            {isEnglish ? "العربية" : "English"}
          </span>
        </Button>
      </motion.div>
      
      {/* قائمة التنقل (العناصر الرئيسية) */}
      <NavigationMenu 
        menuItems={menuItems} 
        monthlyOffersDropdown={offersDropdown}
        isEnglish={isEnglish}
        currentPath={currentPath}
      />
    </div>
  );
};
