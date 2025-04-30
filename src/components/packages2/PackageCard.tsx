
import { PackageItem } from "@/data/packages2/types";
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { motion } from "framer-motion";
import { PackageCardDescription } from "./card/PackageCardDescription";
import { PackageCardImage } from "./card/PackageCardImage";
import { PackageCardFooter } from "./card/PackageCardFooter";

interface PackageCardProps {
  package: PackageItem;
  onClick: (pkg: PackageItem) => void;
  isSelected?: boolean;
  isHighlighted?: boolean;
}

export const PackageCard = ({
  package: pkg,
  onClick,
  isSelected = false,
  isHighlighted = false
}: PackageCardProps) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick(pkg)}
      className={`
        bg-gradient-to-b from-white/10 to-black/30 backdrop-blur-md rounded-lg overflow-hidden shadow-lg cursor-pointer
        border transition-all
        ${isSelected ? "ring-2 ring-[#33C3F0]/80 border-[#33C3F0]/50" : "border-white/20"}
        ${isHighlighted ? "ring-2 ring-yellow-400 border-yellow-500/50" : ""}
        hover:shadow-xl hover:shadow-[#33C3F0]/10
      `}
    >
      <PackageCardImage package={pkg} isHighlighted={isHighlighted} />
      
      <div className="p-4 backdrop-blur-sm bg-gradient-to-b from-black/20 to-black/40">
        <PackageCardDescription 
          description={pkg.description} 
          limit={4} 
          className="text-gray-100 my-3"
        />
        
        <PackageCardFooter 
          price={pkg.price} 
          isSelected={isSelected} 
          isHighlighted={isHighlighted} 
          onClick={() => onClick(pkg)} 
        />
      </div>
    </motion.div>
  );
};
