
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
    // Log Trabzon package if exists
    const trabzonPackage = packages.find(pkg => 
      pkg.title.includes("طربزون") || 
      (pkg.destinations && pkg.destinations.some(d => d.includes("طربزون")))
    );
    if (trabzonPackage) {
      console.log("Trabzon package found:", trabzonPackage.title);
    } else {
      console.log("No Trabzon package found in the packages list");
    }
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

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  // Check if packages is valid and contains items
  if (!packages || packages.length === 0) {
    return (
      <div className="text-center p-10 bg-white/10 rounded-lg">
        <p className="text-lg font-medium">لا توجد باقات متاحة حالياً</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="mb-12">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {packages.map((pkg, index) => (
            <motion.div key={`${pkg.id}-${index}`} variants={item}>
              <PackageCard 
                package={pkg} 
                onClick={() => handlePackageClick(pkg)}
                isSelected={selectedPackage?.id === pkg.id}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
