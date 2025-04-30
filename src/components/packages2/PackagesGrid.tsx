
import { PackageItem } from "@/data/packages2/index";
import { PackageCard } from "./PackageCard";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Search } from "lucide-react";

interface PackagesGridProps {
  packages: PackageItem[];
  onPackageSelect?: (pkg: PackageItem) => void;
  highlightedPackageTitle?: string;
}

export const PackagesGrid = ({ packages, onPackageSelect, highlightedPackageTitle }: PackagesGridProps) => {
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filteredPackages, setFilteredPackages] = useState<PackageItem[]>(packages);
  const highlightedPackageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    console.log("PackagesGrid received packages:", packages.length);
    // Log Japan package if exists
    const japanPackage = packages.find(pkg => 
      pkg.title.includes("اليابان") || 
      (pkg.destinations && pkg.destinations.some(d => d.includes("اليابان")))
    );
    if (japanPackage) {
      console.log("Japan package found:", japanPackage.title);
    } else {
      console.log("No Japan package found in the packages list");
    }
    // Also log the first package for verification
    if (packages.length > 0) {
      console.log("First package:", packages[0].title);
    }

    // إذا تم تحديد باقة للعرض، قم بالبحث عنها وتمييزها
    if (highlightedPackageTitle) {
      const foundPackage = packages.find(pkg => pkg.title.includes(highlightedPackageTitle));
      if (foundPackage) {
        console.log(`Highlighting package: ${foundPackage.title}`);
        setSelectedPackage(foundPackage);
        if (onPackageSelect) {
          onPackageSelect(foundPackage);
        }
        // التمرير لإظهار الباقة المحددة
        setTimeout(() => {
          if (highlightedPackageRef.current) {
            highlightedPackageRef.current.scrollIntoView({
              behavior: 'smooth',
              block: 'center'
            });
          }
        }, 500);
      }
    }
  }, [packages, highlightedPackageTitle, onPackageSelect]);

  // Filter packages when search query changes
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredPackages(packages);
    } else {
      const query = searchQuery.toLowerCase().trim();
      const filtered = packages.filter(pkg => {
        return (
          // Search in title
          pkg.title.toLowerCase().includes(query) || 
          // Search in destinations
          (pkg.destinations && pkg.destinations.some(dest => 
            dest.toLowerCase().includes(query)
          )) ||
          // Search in highlights
          (pkg.highlights && pkg.highlights.some(highlight => 
            highlight.toLowerCase().includes(query)
          )) ||
          // Search in description
          (pkg.description && pkg.description.some(desc => 
            desc.toLowerCase().includes(query)
          ))
        );
      });
      setFilteredPackages(filtered);
    }
  }, [searchQuery, packages]);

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
      {/* Search bar */}
      <div className="relative mb-6">
        <div className="flex items-center bg-white/10 backdrop-blur-md rounded-lg border border-white/20 focus-within:border-[#33C3F0] transition-all duration-200">
          <div className="p-3 text-white/50">
            <Search className="h-5 w-5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن وجهة أو باقة..."
            className="flex-grow py-3 pr-2 bg-transparent text-white border-none focus:outline-none focus:ring-0 placeholder:text-white/50"
            dir="rtl"
          />
          {searchQuery && (
            <button 
              className="px-3 text-white/50 hover:text-white" 
              onClick={() => setSearchQuery('')}
            >
              ×
            </button>
          )}
        </div>
        
        {/* Search results summary */}
        {searchQuery && (
          <div className="mt-2 text-sm text-white/70 text-right">
            {filteredPackages.length === 0 ? (
              <p>لم يتم العثور على نتائج لـ "{searchQuery}"</p>
            ) : (
              <p>تم العثور على {filteredPackages.length} باقة لـ "{searchQuery}"</p>
            )}
          </div>
        )}
      </div>

      <div className="mb-12">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredPackages.map((pkg, index) => {
            // تحقق مما إذا كانت هذه الباقة هي "باكج تنزانيا سفاري" وإضافة مرجع لها
            const isTanzania = highlightedPackageTitle && pkg.title.includes(highlightedPackageTitle);
            return (
              <motion.div 
                key={`${pkg.id}-${index}`} 
                variants={item}
                ref={isTanzania ? highlightedPackageRef : null}
                className={isTanzania ? "ring-4 ring-yellow-400/40 rounded-lg transform scale-[1.02]" : ""}
              >
                <PackageCard 
                  package={pkg} 
                  onClick={() => handlePackageClick(pkg)}
                  isSelected={selectedPackage?.id === pkg.id}
                  isHighlighted={isTanzania}
                />
              </motion.div>
            );
          })}
        </motion.div>
        
        {/* No results message */}
        {searchQuery && filteredPackages.length === 0 && (
          <div className="text-center p-8 bg-white/5 rounded-lg mt-4">
            <p className="text-lg font-medium text-white/70">لا توجد باقات متطابقة مع معايير البحث</p>
            <p className="text-sm text-white/50 mt-2">حاول استخدام كلمات مفتاحية أخرى أو تصفح جميع الباقات</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-4 px-4 py-2 bg-[#33C3F0]/80 hover:bg-[#33C3F0] rounded-md text-white transition-colors"
            >
              عرض جميع الباقات
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
