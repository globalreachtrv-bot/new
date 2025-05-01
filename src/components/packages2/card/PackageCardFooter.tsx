
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";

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
    <div className="mt-auto w-full">
      {/* Footer with modern design - تأكد من أن جميع البطاقات متساوية في الارتفاع */}
      <div className="flex items-center justify-between py-3 mt-4 border-t border-white/20">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClick}
          className={`bg-gradient-to-r from-[#33C3F0] to-[#33C3F0]/70 hover:from-[#33C3F0]/80 hover:to-[#33C3F0] text-white font-medium px-6 py-2.5 rounded-full text-sm flex items-center gap-2 shadow-md ${isHighlighted ? 'shadow-[#33C3F0]/30' : 'shadow-black/10'} transition-all duration-300`}
        >
          <ShoppingCart className="h-4 w-4" />
          {isEnglish ? "Book Now" : "احجز الآن"}
        </motion.button>

        <div className="text-[#33C3F0] font-bold text-xl font-tajawal bg-white/5 px-4 py-1.5 rounded-full backdrop-blur-sm">
          {formattedPrice.includes("ريال") ? formattedPrice : `${formattedPrice} ريال`}
        </div>
      </div>
    </div>
  );
};
