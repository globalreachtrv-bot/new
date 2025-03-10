
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

interface NavMenuItemProps {
  label: string;
  path: string;
  onItemClick?: () => void;
}

export const NavMenuItem = ({ label, path, onItemClick }: NavMenuItemProps) => {
  const navigate = useNavigate();

  const handleNavigation = () => {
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
    <motion.div variants={menuItemVariants} whileHover="hover">
      <Button
        variant="ghost"
        className="font-tajawal text-black hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg"
        onClick={handleNavigation}
      >
        {label}
      </Button>
    </motion.div>
  );
};
