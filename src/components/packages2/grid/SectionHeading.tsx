
import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  children?: ReactNode;
}

export const SectionHeading = ({ title, children }: SectionHeadingProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-6"
    >
      <h2 className="text-2xl font-bold font-tajawal text-white relative inline-block">
        <span className="bg-gradient-to-r from-[#33C3F0] to-[#33C3F0]/70 text-transparent bg-clip-text">
          {title}
        </span>
        <div className="absolute bottom-[-8px] left-0 h-1 w-16 bg-[#33C3F0]" />
      </h2>
      {children && (
        <p className="mt-2 text-gray-300 text-sm">{children}</p>
      )}
    </motion.div>
  );
};
