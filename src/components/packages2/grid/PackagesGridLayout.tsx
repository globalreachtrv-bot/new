
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PackagesGridLayoutProps {
  children: ReactNode;
  variants?: any;
  initial?: string;
  animate?: string;
}

export const PackagesGridLayout = ({ 
  children, 
  variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  },
  initial = "hidden", 
  animate = "show" 
}: PackagesGridLayoutProps) => {
  return (
    <motion.div
      variants={variants}
      initial={initial}
      animate={animate}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      {children}
    </motion.div>
  );
};
