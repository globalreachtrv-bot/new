
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PackagesGridLayoutProps {
  children: ReactNode;
}

export const PackagesGridLayout = ({ children }: PackagesGridLayoutProps) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 max-w-7xl mx-auto"
    >
      {children}
    </motion.div>
  );
};
