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
    console.log("Bosnia packages included:", packages.filter(p => p.title.includes("البوسنة")).length);
    console.log("Bosnia package 2 included:", packages.filter(p => p.title.includes("البوسنة والهرسك 2")).length);
    console.log("All package titles:", packages.map(p => p.title));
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

  // Group packages by region/type
  const bosniaPackages = packages.filter(pkg => pkg.title.includes("البوسنة"));
  const vietnamPackages = packages.filter(pkg => pkg.title.includes("فيتنام"));
  const singaporePackages = packages.filter(pkg => pkg.title.includes("سنغافورة"));
  const otherPackages = packages.filter(pkg => 
    !pkg.title.includes("البوسنة") && 
    !pkg.title.includes("فيتنام") && 
    !pkg.title.includes("سنغافورة")
  );

  return (
    <div className="space-y-8">
      {/* Bosnia packages row */}
      {bosniaPackages.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4 font-tajawal">باقات البوسنة</h2>
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {bosniaPackages.map((pkg, index) => (
              <PackageCard 
                key={`${pkg.id}-${index}`}
                package={pkg} 
                onClick={() => handlePackageClick(pkg)}
                isSelected={selectedPackage?.id === pkg.id}
              />
            ))}
          </motion.div>
        </div>
      )}

      {/* Vietnam packages row */}
      {vietnamPackages.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4 font-tajawal">باقات فيتنام</h2>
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
        </div>
      )}

      {/* Singapore packages row */}
      {singaporePackages.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4 font-tajawal">باقات سنغافورة</h2>
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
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
        </div>
      )}

      {/* Other packages grid */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-4 font-tajawal">باقات أخرى</h2>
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
    </div>
  );
};
