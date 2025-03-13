
import { PackageItem } from "@/data/packages2Content";
import { PackageCard } from "./PackageCard";
import { motion } from "framer-motion";
import { useState } from "react";

interface PackagesGridProps {
  packages: PackageItem[];
}

export const PackagesGrid = ({ packages }: PackagesGridProps) => {
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);

  const handlePackageClick = (pkg: PackageItem) => {
    setSelectedPackage(pkg);
    // Scroll to booking form or open modal if needed
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
      {packages.map((pkg) => (
        <PackageCard 
          key={pkg.id}
          package={pkg} 
          onClick={() => handlePackageClick(pkg)}
        />
      ))}
    </motion.div>
  );
};
