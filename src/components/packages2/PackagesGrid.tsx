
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

  // Group packages by regions
  const turkeyPackages = packages.filter(pkg => 
    pkg.title.toLowerCase().includes("تركيا") || 
    pkg.destinations.some(d => ["طربزون", "إسطنبول", "بورصة"].includes(d))
  );
  
  const bosniaPackages = packages.filter(pkg => 
    pkg.title.includes("البوسنة") || 
    pkg.destinations.some(d => ["سراييفو", "موستار"].includes(d))
  );
  
  const azerbaijanPackages = packages.filter(pkg => 
    pkg.title.includes("أذربيجان") || 
    pkg.destinations.some(d => ["باكو", "قبالا"].includes(d))
  );
  
  const georgiaPackages = packages.filter(pkg => 
    pkg.title.includes("جورجيا") || 
    pkg.destinations.some(d => ["تبليسي", "باتومي"].includes(d))
  );

  const thailandPackages = packages.filter(pkg => 
    pkg.title.includes("تايلاند") || 
    pkg.destinations.some(d => d.includes("تايلاند"))
  );

  const malaysiaPackages = packages.filter(pkg => 
    pkg.title.includes("ماليزيا") || 
    pkg.destinations.some(d => ["كوالالمبور", "بينانغ"].includes(d))
  );

  const otherPackages = packages.filter(pkg => 
    !turkeyPackages.includes(pkg) &&
    !bosniaPackages.includes(pkg) &&
    !azerbaijanPackages.includes(pkg) &&
    !georgiaPackages.includes(pkg) &&
    !thailandPackages.includes(pkg) &&
    !malaysiaPackages.includes(pkg)
  );

  const renderPackageSection = (title: string, packagesGroup: PackageItem[]) => {
    if (packagesGroup.length === 0) return null;
    
    return (
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6 font-tajawal">{title}</h2>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {packagesGroup.map((pkg, index) => (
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

  return (
    <div className="space-y-8">
      {renderPackageSection("باقات تركيا", turkeyPackages)}
      {renderPackageSection("باقات البوسنة والهرسك", bosniaPackages)}
      {renderPackageSection("باقات أذربيجان", azerbaijanPackages)}
      {renderPackageSection("باقات جورجيا", georgiaPackages)}
      {renderPackageSection("باقات تايلاند", thailandPackages)}
      {renderPackageSection("باقات ماليزيا", malaysiaPackages)}
      {renderPackageSection("باقات أخرى", otherPackages)}
    </div>
  );
};
