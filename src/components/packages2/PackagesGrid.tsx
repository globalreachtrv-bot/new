
import { PackageItem } from "@/data/packages2/index";
import { PackageCard } from "./PackageCard";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface PackagesGridProps {
  packages: PackageItem[];
  onPackageSelect?: (pkg: PackageItem) => void;
}

export const PackagesGrid = ({ packages, onPackageSelect }: PackagesGridProps) => {
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);

  useEffect(() => {
    console.log("PackagesGrid received packages:", packages.length);
  }, [packages]);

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

  return (
    <div className="space-y-8">
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6 font-tajawal">باقات متنوعة</h2>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {packages.map((pkg, index) => (
            <PackageCard 
              key={`${pkg.id}-${index}`}
              package={pkg} 
              onClick={() => handlePackageClick(pkg)}
              isSelected={selectedPackage?.id === pkg.id}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};
