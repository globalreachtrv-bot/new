
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface PackageCardFooterProps {
  price: string;
  isSelected: boolean;
  isHighlighted: boolean;
  onClick: () => void;
}

export const PackageCardFooter = ({
  price,
  isSelected,
  isHighlighted,
  onClick,
}: PackageCardFooterProps) => {
  const { isEnglish } = useContext(LanguageContext);

  // تأكد من أن السعر موجود قبل استخدامه
  const formattedPrice = price ? price.trim() : "";

  return (
    <div className="flex items-center justify-between mt-auto">
      {formattedPrice && (
        <div className="text-white font-bold text-sm font-tajawal">
          <span className="text-yellow-300 mr-1">
            {isEnglish ? "Price:" : "السعر:"}
          </span>{" "}
          {formattedPrice}
        </div>
      )}

      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="ml-auto"
      >
        <Button
          size="sm"
          variant="outline"
          onClick={onClick}
          className={`
            transition-all duration-300 font-tajawal
            ${
              isSelected
                ? "bg-[#33C3F0] text-white border-transparent hover:bg-[#33C3F0]/80"
                : isHighlighted
                ? "bg-yellow-500/20 text-yellow-200 border-yellow-500/50 hover:bg-yellow-500/30"
                : "bg-white/10 text-white border-white/20 hover:bg-white/20"
            }
          `}
        >
          {isEnglish ? "Select Package" : "اختيار الباقة"}
        </Button>
      </motion.div>
    </div>
  );
};
