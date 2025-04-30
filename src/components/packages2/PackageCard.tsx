
import { PackageItem } from "@/data/packages2";
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { motion } from "framer-motion";
import { PackageCardDescription } from "./card/PackageCardDescription";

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
        bg-white/10 backdrop-blur-md rounded-lg overflow-hidden shadow-lg cursor-pointer
        border border-white/20 transition-all
        ${isSelected ? "ring-2 ring-primary/80" : ""}
        ${isHighlighted ? "ring-2 ring-yellow-400" : ""}
      `}
    >
      <div className="h-40 overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-2">{pkg.title}</h3>
        
        <PackageCardDescription 
          description={pkg.description} 
          limit={4} 
          className="text-gray-300"
        />
        
        <div className="mt-4 flex items-center justify-between">
          <span className="text-primary font-bold">{pkg.price}</span>
          <button 
            className="bg-primary/80 hover:bg-primary text-white px-3 py-1 rounded-full text-sm font-medium"
          >
            {isEnglish ? "Book Now" : "احجز الآن"}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
