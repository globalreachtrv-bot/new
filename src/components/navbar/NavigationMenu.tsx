
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MonthlyOffersMenu } from "./MonthlyOffersMenu";

interface NavigationMenuProps {
  menuItems: {
    home: string;
    monthlyOffers: string;
    tourismPackages: string;
    cruise: string;
    visas: string;
    cars: string;
  };
  monthlyOffersDropdown: {
    egyptOffer: string;
    parisOffer: string;
    londonOffer: string;
    moscowOffer: string;
  };
  isEnglish?: boolean;
  onItemClick?: () => void;
  currentPath?: string;
}

export const NavigationMenu = ({ 
  menuItems, 
  monthlyOffersDropdown, 
  isEnglish = true, 
  onItemClick,
  currentPath = '/'
}: NavigationMenuProps) => {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
    onItemClick?.();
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

  // المكونات مرتبة حسب الطلب: الرئيسية، عروض الشهر، باقات سياحية، كروز، التأشيرات، السيارات
  return (
    <div className={`flex flex-col md:flex-row md:items-center gap-4 ${!isEnglish ? "flex-row-reverse" : ""}`}>
      {/* الرئيسية */}
      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
        className="relative"
      >
        <Button
          variant="ghost"
          className={getButtonStyle('/')}
          onClick={() => handleNavigation("/")}
        >
          {menuItems.home}
        </Button>
      </motion.div>

      {/* عروض الشهر */}
      <MonthlyOffersMenu 
        title={menuItems.monthlyOffers}
        items={monthlyOffersDropdown}
        isEnglish={isEnglish}
        onItemClick={onItemClick}
        currentPath={currentPath}
      />

      {/* باقات سياحية */}
      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
        className="relative"
      >
        <Button
          variant="ghost"
          className={getButtonStyle('/packages2')}
          onClick={() => handleNavigation("/packages2")}
        >
          {menuItems.tourismPackages}
        </Button>
      </motion.div>

      {/* كروز */}
      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
        className="relative"
      >
        <Button
          variant="ghost"
          className={getButtonStyle('/cruise')}
          onClick={() => handleNavigation("/cruise")}
        >
          {menuItems.cruise}
        </Button>
      </motion.div>

      {/* التأشيرات */}
      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
        className="relative"
      >
        <Button
          variant="ghost"
          className={getButtonStyle('/visas')}
          onClick={() => handleNavigation("/visas")}
        >
          {menuItems.visas}
        </Button>
      </motion.div>

      {/* السيارات */}
      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
        className="relative"
      >
        <Button
          variant="ghost"
          className={getButtonStyle('/cars')}
          onClick={() => handleNavigation("/cars")}
        >
          {menuItems.cars}
        </Button>
      </motion.div>
    </div>
  );
};
