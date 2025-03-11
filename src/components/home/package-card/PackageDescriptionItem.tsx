
import { ReactNode } from "react";
import { motion } from "framer-motion";

interface PackageDescriptionItemProps {
  icon: ReactNode;
  text: string;
  index: number;
  isRightToLeft: boolean;
  highlight?: boolean;
}

export const PackageDescriptionItem = ({ 
  icon, 
  text, 
  index, 
  isRightToLeft,
  highlight = false
}: PackageDescriptionItemProps) => {
  return (
    <motion.div 
      className="flex items-center gap-2 mb-2.5"
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.05 }}
    >
      <span className="flex-shrink-0">
        {icon}
      </span>
      <span className={`text-gray-700 text-sm font-tajawal ${highlight ? 'font-semibold' : ''} ${isRightToLeft ? 'text-right' : 'text-left'}`}>
        {text.replace(/^- /, '')}
      </span>
    </motion.div>
  );
};
