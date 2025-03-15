
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";

interface BookNowButtonProps {
  onClick?: () => void;
}

export const BookNowButton = ({ onClick }: BookNowButtonProps) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Button 
        className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-tajawal"
        onClick={onClick}
      >
        {isEnglish ? "Book Now" : "احجز الآن"}
        <ChevronRight className="w-4 h-4 ml-2" />
      </Button>
    </motion.div>
  );
};
