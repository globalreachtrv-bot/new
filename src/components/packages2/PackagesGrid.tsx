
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
    console.log("Vietnam packages included:", packages.filter(p => p.title.includes("فيتنام")).length);
    console.log("Singapore packages included:", packages.filter(p => p.title.includes("سنغافورة")).length);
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

  // Group packages by type (Vietnam vs Singapore vs others)
  const vietnamPackages = packages.filter(pkg => pkg.title.toLowerCase().includes("فيتنام"));
  const singaporePackages = packages.filter(pkg => pkg.title.toLowerCase().includes("سنغافورة"));
  const otherPackages = packages.filter(pkg => 
    !pkg.title.toLowerCase().includes("فيتنام") && 
    !pkg.title.toLowerCase().includes("سنغافورة")
  );

  return (
    <div className="space-y-8">
      {/* Vietnam packages row */}
      {vietnamPackages.length > 0 && (
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {vietnamPackages.map((pkg, index) => (
            <PackageCard 
              key={`${pkg.id}-${index}`}
              package={pkg} 
              onClick={() => handlePackageClick(pkg)}
              isSelected={selectedPackage?.id === pkg.id}
            />
          ))}
        </motion.div>
      )}

      {/* Singapore packages row */}
      {singaporePackages.length > 0 && (
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8"
        >
          {singaporePackages.map((pkg, index) => (
            <PackageCard 
              key={`${pkg.id}-${index}`}
              package={pkg} 
              onClick={() => handlePackageClick(pkg)}
              isSelected={selectedPackage?.id === pkg.id}
            />
          ))}
        </motion.div>
      )}

      {/* Other packages grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {otherPackages.map((pkg, index) => (
          <PackageCard 
            key={`${pkg.id}-${index}`}
            package={pkg} 
            onClick={() => handlePackageClick(pkg)}
            isSelected={selectedPackage?.id === pkg.id}
          />
        ))}
      </motion.div>
    </div>
  );
};
