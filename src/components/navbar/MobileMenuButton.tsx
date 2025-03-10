
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";

interface MobileMenuButtonProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const MobileMenuButton = ({ isOpen, setIsOpen }: MobileMenuButtonProps) => {
  return (
    <div className="md:hidden">
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Button
          variant="ghost"
          onClick={() => setIsOpen(!isOpen)}
          className="text-[#33C3F0] hover:bg-[#33C3F0]/10 rounded-full"
          aria-label="Toggle menu"
        >
          <Menu size={24} />
        </Button>
      </motion.div>
    </div>
  );
};
