
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MonthlyOffersMenu } from "./MonthlyOffersMenu";

interface NavigationMenuProps {
  menuItems: {
    home: string;
    monthlyOffers: string;
    hotels: string;
    flights: string;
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
}

export const NavigationMenu = ({ menuItems, monthlyOffersDropdown, isEnglish = true, onItemClick }: NavigationMenuProps) => {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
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

  return (
    <div className={`flex flex-col md:flex-row md:items-center gap-4 ${!isEnglish ? "flex-row-reverse" : ""}`}>
      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
        className="relative"
      >
        <Button
          variant="ghost"
          className="font-tajawal text-black hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg font-medium relative"
          onClick={() => handleNavigation("/")}
        >
          {menuItems.home}
        </Button>
      </motion.div>

      <MonthlyOffersMenu 
        title={menuItems.monthlyOffers}
        items={monthlyOffersDropdown}
        isEnglish={isEnglish}
        onItemClick={onItemClick}
      />

      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
        className="relative"
      >
        <Button
          variant="ghost"
          className="font-tajawal text-black hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg font-medium relative"
          onClick={() => handleNavigation("/package")}
        >
          {menuItems.hotels}
        </Button>
      </motion.div>

      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
        className="relative"
      >
        <Button
          variant="ghost"
          className="font-tajawal text-black hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg font-medium relative"
          onClick={() => handleNavigation("/cruise")}
        >
          {menuItems.flights}
        </Button>
      </motion.div>

      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
        className="relative"
      >
        <Button
          variant="ghost"
          className="font-tajawal text-black hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg font-medium relative"
          onClick={() => handleNavigation("/visas")}
        >
          {menuItems.visas}
        </Button>
      </motion.div>

      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
        className="relative"
      >
        <Button
          variant="ghost"
          className="font-tajawal text-black hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg font-medium relative"
          onClick={() => handleNavigation("/cars")}
        >
          {menuItems.cars}
        </Button>
      </motion.div>
    </div>
  );
};
