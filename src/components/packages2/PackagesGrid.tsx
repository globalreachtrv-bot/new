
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
    // Debug log to verify packages
    console.log("PackagesGrid received packages:", packages);
    console.log("Thailand packages included:", packages.filter(p => p.title.includes("تايلاند")).length);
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
  );
};
