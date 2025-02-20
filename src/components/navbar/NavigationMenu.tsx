
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

interface NavigationMenuProps {
  menuItems: {
    home: string;
    hotels: string;
    flights: string;
    visas: string;
    cars: string;
  };
  onItemClick?: () => void;
}

export const NavigationMenu = ({ menuItems, onItemClick }: NavigationMenuProps) => {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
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

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4">
      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
      >
        <Button
          variant="ghost"
          className="font-tajawal text-gray-700 hover:text-[#33C3F0] hover:bg-[#33C3F0]/10 w-full md:w-auto justify-start md:justify-center text-lg"
          onClick={() => handleNavigation("/")}
        >
          {menuItems.home}
        </Button>
      </motion.div>

      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
      >
        <Button
          variant="ghost"
          className="font-tajawal text-gray-700 hover:text-[#33C3F0] hover:bg-[#33C3F0]/10 w-full md:w-auto justify-start md:justify-center text-lg"
          onClick={() => handleNavigation("/special-requests")}
        >
          {menuItems.hotels}
        </Button>
      </motion.div>

      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
      >
        <Button
          variant="ghost"
          className="font-tajawal text-gray-700 hover:text-[#33C3F0] hover:bg-[#33C3F0]/10 w-full md:w-auto justify-start md:justify-center text-lg"
          onClick={() => handleNavigation("/flights")}
        >
          {menuItems.flights}
        </Button>
      </motion.div>

      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
      >
        <Button
          variant="ghost"
          className="font-tajawal text-gray-700 hover:text-[#33C3F0] hover:bg-[#33C3F0]/10 w-full md:w-auto justify-start md:justify-center text-lg"
          onClick={() => handleNavigation("/visas")}
        >
          {menuItems.visas}
        </Button>
      </motion.div>

      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
      >
        <Button
          variant="ghost"
          className="font-tajawal text-gray-700 hover:text-[#33C3F0] hover:bg-[#33C3F0]/10 w-full md:w-auto justify-start md:justify-center text-lg"
          onClick={() => handleNavigation("/cars")}
        >
          {menuItems.cars}
        </Button>
      </motion.div>
    </div>
  );
};
