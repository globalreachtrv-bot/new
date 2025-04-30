
import { PackageItem } from "@/data/packages2/index";
import { useState, useEffect, useRef } from "react";
import { usePackageSearch } from "@/hooks/usePackageSearch";
import { SearchBar } from "./search/SearchBar";
import { SearchResultsSummary } from "./search/SearchResultsSummary";
import { NoSearchResults } from "./search/NoSearchResults";
import { PackagesGridLayout } from "./grid/PackagesGridLayout";
import { PackageGridItem } from "./grid/PackageGridItem";

interface PackagesGridProps {
  packages: PackageItem[];
  onPackageSelect?: (pkg: PackageItem) => void;
  highlightedPackageTitle?: string;
}

export const PackagesGrid = ({ packages, onPackageSelect, highlightedPackageTitle }: PackagesGridProps) => {
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);
  const highlightedPackageRef = useRef<HTMLDivElement>(null);
  const { searchQuery, setSearchQuery, filteredPackages } = usePackageSearch(packages);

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

  const handlePackageClick = (pkg: PackageItem) => {
    setSelectedPackage(pkg);
    if (onPackageSelect) {
      onPackageSelect(pkg);
    }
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
      <SearchBar 
        initialValue={searchQuery}
        onSearch={setSearchQuery}
        placeholder="ابحث عن وجهة أو باقة..."
      />
      
      {/* Search results summary */}
      <SearchResultsSummary 
        query={searchQuery}
        resultsCount={filteredPackages.length}
        onClearSearch={() => setSearchQuery('')}
      />

      <div className="mb-12">
        <PackagesGridLayout>
          {filteredPackages.map((pkg, index) => {
            // تحقق مما إذا كانت هذه الباقة هي المراد تمييزها وإضافة مرجع لها
            const isHighlighted = highlightedPackageTitle && pkg.title.includes(highlightedPackageTitle);
            return (
              <PackageGridItem
                key={`${pkg.id}-${index}`}
                package={pkg}
                onClick={handlePackageClick}
                isSelected={selectedPackage?.id === pkg.id}
                isHighlighted={isHighlighted}
                highlightedRef={isHighlighted ? highlightedPackageRef : null}
              />
            );
          })}
        </PackagesGridLayout>
        
        {/* No results message */}
        <NoSearchResults 
          searchQuery={searchQuery} 
          onResetSearch={() => setSearchQuery('')} 
        />
      </div>
    </div>
  );
};
