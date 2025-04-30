
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface PackageCardFooterProps {
  price: string;
  isSelected: boolean;
  isHighlighted: boolean;
  onClick: () => void;
}

export const PackageCardFooter = ({ price, isSelected, isHighlighted, onClick }: PackageCardFooterProps) => {
  return (
    <div className="flex justify-between items-center mt-auto">
      <div className={`text-xl font-bold ${isHighlighted ? 'text-yellow-400' : 'text-[#33C3F0]'} drop-shadow-md`}>
        {price}
      </div>
      
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button 
          onClick={onClick}
          className={`
            ${isSelected 
              ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500' 
              : isHighlighted 
                ? 'bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-amber-400' 
                : 'bg-gradient-to-r from-[#33C3F0] to-[#33C3F0]/70 hover:from-[#33C3F0]/90 hover:to-[#33C3F0]/60'
            } text-white border-none font-tajawal shadow-md hover:shadow-lg transition-all
          `}
        >
          {isSelected ? "تم الاختيار" : "احجز الآن"}
        </Button>
      </motion.div>
    </div>
  );
};
