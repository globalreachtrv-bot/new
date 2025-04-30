
import { motion } from "framer-motion";
import { PackageItem } from "@/data/packages2/index";
import { PackageCard } from "../PackageCard";
import { RefObject } from "react";

interface PackageGridItemProps {
  package: PackageItem;
  onClick: (pkg: PackageItem) => void;
  isSelected: boolean;
  isHighlighted: boolean;
  highlightedRef?: RefObject<HTMLDivElement> | null;
}

export const PackageGridItem = ({ 
  package: pkg, 
  onClick, 
  isSelected, 
  isHighlighted, 
  highlightedRef = null 
}: PackageGridItemProps) => {
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={item}
      ref={isHighlighted ? highlightedRef : null}
      className={isHighlighted 
        ? "ring-4 ring-yellow-400/40 rounded-lg transform scale-[1.02] shadow-xl shadow-yellow-500/20" 
        : "hover:shadow-lg transition-shadow duration-300"
      }
    >
      <PackageCard 
        package={pkg} 
        onClick={() => onClick(pkg)}
        isSelected={isSelected}
        isHighlighted={isHighlighted}
      />
    </motion.div>
  );
};
