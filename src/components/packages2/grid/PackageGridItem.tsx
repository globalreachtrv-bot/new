
import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { PackageItem } from "@/data/packages2/types";
import { PackageCard } from "../PackageCard";

interface PackageGridItemProps {
  package: PackageItem;
  onClick: (pkg: PackageItem) => void;
  isSelected: boolean;
  isHighlighted: boolean;
  highlightedRef: React.RefObject<HTMLDivElement> | null;
}

export const PackageGridItem = ({
  package: pkg,
  onClick,
  isSelected,
  isHighlighted,
  highlightedRef
}: PackageGridItemProps) => {
  const itemRef = useRef<HTMLDivElement>(null);

  // Scroll into view if this is a highlighted package
  useEffect(() => {
    if (isHighlighted && itemRef.current && highlightedRef) {
      setTimeout(() => {
        itemRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }, 500);
    }
  }, [isHighlighted, highlightedRef]);

  return (
    <motion.div
      ref={isHighlighted ? (highlightedRef || itemRef) : itemRef}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className={`h-full ${isHighlighted ? 'relative z-10' : ''}`}
    >
      <PackageCard
        package={pkg}
        onClick={onClick}
        isSelected={isSelected}
        isHighlighted={isHighlighted}
      />
    </motion.div>
  );
};
