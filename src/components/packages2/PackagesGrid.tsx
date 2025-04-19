
import { PackageItem } from "@/data/packages2/index";
import { PackageCard } from "./PackageCard";
import { motion } from "framer-motion";
import { useState } from "react";

interface PackagesGridProps {
  packages: PackageItem[];
  onPackageSelect?: (pkg: PackageItem) => void;
}

export const PackagesGrid = ({ packages, onPackageSelect }: PackagesGridProps) => {
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);

  const handlePackageClick = (pkg: PackageItem) => {
    setSelectedPackage(pkg);
    if (onPackageSelect) {
      onPackageSelect(pkg);
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // Ensure we only render valid packages with proper validation
  const validPackages = Array.isArray(packages) 
    ? packages.filter(pkg => pkg && typeof pkg === 'object' && 'id' in pkg && pkg.id) 
    : [];
  
  console.log("Valid packages count:", validPackages.length);

  return (
    <div className="w-full pb-8">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8 w-full"
      >
        {validPackages.map((pkg, index) => (
          <motion.div
            key={pkg.id}
            className="h-full flex"
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { 
                opacity: 1, 
                y: 0,
                transition: { 
                  duration: 0.5,
                  delay: index * 0.1
                }
              }
            }}
          >
            <PackageCard 
              package={pkg} 
              onClick={() => handlePackageClick(pkg)}
              isSelected={selectedPackage?.id === pkg.id}
            />
          </motion.div>
        ))}
      </motion.div>
      
      {validPackages.length === 0 && (
        <div className="w-full py-12 text-center">
          <p className="text-gray-300 text-lg">لا توجد باقات متاحة حالياً</p>
        </div>
      )}
    </div>
  );
};
