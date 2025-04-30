
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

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

  // Feature tags for the bottom of the card
  const features = [
    { label: isEnglish ? "Domestic Flights" : "طيران داخلي" },
    { label: isEnglish ? "Airport Transfers" : "استقبال وتوديع" },
    { label: isEnglish ? "Daily Breakfast" : "إفطار" },
    { label: isEnglish ? "5-Star Hotels" : "فنادق خمس نجوم" },
  ];

  return (
    <div className="flex flex-col">
      {/* Main highlights */}
      <div className="mb-3 py-1">
        <h4 className="text-yellow-400 mb-1 text-right font-medium">
          {isEnglish ? "Main Highlights" : "أبرز المعالم"}
        </h4>
        <Check className="h-4 w-4 text-[#33C3F0] inline-block ml-1" />
      </div>
      
      {/* Feature tags */}
      <div className="flex flex-wrap gap-1 mb-3 justify-end">
        {features.map((feature, idx) => (
          <span key={idx} className="text-xs bg-[#394150] text-gray-200 rounded-md px-2 py-1">
            {feature.label}
          </span>
        ))}
      </div>
      
      {/* Pricing and booking button */}
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/10">
        {formattedPrice && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className="bg-[#33C3F0] hover:bg-[#33C3F0]/80 text-white font-medium px-4 py-2 rounded-md text-sm"
          >
            {isEnglish ? "Book Now" : "احجز الآن"}
          </motion.button>
        )}

        <div className="text-[#33C3F0] font-bold text-xl font-tajawal">
          {formattedPrice.includes("ريال") ? formattedPrice : `${formattedPrice} ريال`}
        </div>
      </div>
    </div>
  );
};
