
import { useContext, useRef, useState, useMemo } from "react";
import { PackageItem } from "@/data/packages2";
import { LanguageContext } from "@/App";
import { PackageGridItem } from "./grid/PackageGridItem";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

interface SimplePackagesGridProps {
  packages: PackageItem[];
  onPackageSelect: (pkg: PackageItem) => void;
  selectedPackage?: PackageItem | null;
  highlightedPackageTitle?: string;
}

export const SimplePackagesGrid = ({
  packages,
  onPackageSelect,
  selectedPackage = null,
  highlightedPackageTitle
}: SimplePackagesGridProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const highlightedRef = useRef<HTMLDivElement>(null);
  const [searchText, setSearchText] = useState("");
  
  // Filter out Bosnia and Herzegovina packages
  const packagesWithoutBosnia = useMemo(() => {
    return packages.filter(pkg => !pkg.title.includes("باكج البوسنة"));
  }, [packages]);
  
  // تصفية الباقات بناءً على نص البحث
  const filteredPackages = useMemo(() => {
    if (!searchText) return packagesWithoutBosnia;
    
    const lowerSearchText = searchText.toLowerCase();
    return packagesWithoutBosnia.filter(pkg => 
      pkg.title.toLowerCase().includes(lowerSearchText) || 
      (pkg.destinations && pkg.destinations.some(dest => dest.toLowerCase().includes(lowerSearchText))) ||
      (pkg.description && pkg.description.some(desc => desc.toLowerCase().includes(lowerSearchText)))
    );
  }, [packagesWithoutBosnia, searchText]);

  // Log for debugging
  console.log(`Rendering SimplePackagesGrid with ${packages.length} packages`);
  console.log(`Packages without Bosnia: ${packagesWithoutBosnia.length}`);
  console.log(`Filtered packages: ${filteredPackages.length}`);
  
  if (!packages || packages.length === 0) {
    return (
      <div className="text-center p-8 text-gray-300">
        {isEnglish 
          ? "No packages available at the moment. Please check back later."
          : "لا توجد باقات متاحة حالياً. الرجاء التحقق لاحقاً."
        }
      </div>
    );
  }

  return (
    <>
      {/* شريط البحث */}
      <div className="mb-8 max-w-md mx-auto">
        <div className="relative">
          <input
            type="text"
            placeholder={isEnglish ? "Search packages..." : "البحث في الباقات..."}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full px-4 py-2 bg-white/10 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#33C3F0]/50 pr-10 font-tajawal"
          />
          <Search className="absolute top-2.5 right-3 h-5 w-5 text-gray-400" />
        </div>
      </div>
      
      {filteredPackages.length === 0 ? (
        <div className="text-center p-8 bg-white/5 rounded-lg backdrop-blur-sm">
          <h3 className="text-xl font-bold text-white mb-2">
            {isEnglish ? "No packages found" : "لم يتم العثور على باقات"}
          </h3>
          <p className="text-gray-300">
            {isEnglish ? "Please try a different search term" : "يرجى تجربة بحث آخر"}
          </p>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredPackages.map((pkg) => {
            const isSelected = selectedPackage?.id === pkg.id;
            // ابرز باكج اليونان إذا لم يتم تحديد عنوان معين للإبراز
            const isHighlighted = highlightedPackageTitle
              ? pkg.title.includes(highlightedPackageTitle)
              : pkg.title.includes("باكج اليونان");

            return (
              <PackageGridItem
                key={pkg.id}
                package={pkg}
                onClick={onPackageSelect}
                isSelected={isSelected}
                isHighlighted={isHighlighted}
                highlightedRef={isHighlighted ? highlightedRef : null}
              />
            );
          })}
        </motion.div>
      )}
    </>
  );
};
