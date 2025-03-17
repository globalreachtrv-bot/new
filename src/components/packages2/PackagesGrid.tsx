
import React from 'react';
import { PackageItem } from '@/data/packages2/types';
import { PackageCard } from './PackageCard';
import { motion } from 'framer-motion';

interface PackagesGridProps {
  packages: PackageItem[];
  onPackageSelect: (pkg: PackageItem) => void;
}

export const PackagesGrid: React.FC<PackagesGridProps> = ({ packages, onPackageSelect }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 300, damping: 24 } 
    },
  };

  return (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {packages.map((pkg, index) => (
        <motion.div key={index} variants={item}>
          <PackageCard 
            packageItem={pkg} 
            onClick={() => onPackageSelect(pkg)}
          />
        </motion.div>
      ))}
    </motion.div>
  );
};
