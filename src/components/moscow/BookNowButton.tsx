
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useContext } from "react";
import { LanguageContext } from "../../App";

interface BookNowButtonProps {
  onClick: () => void;
}

export const BookNowButton = ({ onClick }: BookNowButtonProps) => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Button 
        onClick={onClick}
        variant="outline" 
        size="sm" 
        className="font-tajawal bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent hover:from-purple-600 hover:to-pink-600 hover:text-white"
      >
        {isEnglish ? "Book Now" : "احجز الآن"}
      </Button>
    </motion.div>
  );
};
