
import { useContext, useRef } from "react";
import { PackageItem } from "@/data/packages2";
import { LanguageContext } from "@/App";
import { PackageGridItem } from "./grid/PackageGridItem";
import { PackagesGridLayout } from "./grid/PackagesGridLayout";

interface PackagesGridProps {
  packages: PackageItem[];
  onPackageSelect: (pkg: PackageItem) => void;
  selectedPackage?: PackageItem | null;
  highlightedPackageTitle?: string;
}

export const PackagesGrid = ({
  packages,
  onPackageSelect,
  selectedPackage = null,
  highlightedPackageTitle
}: PackagesGridProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const highlightedRef = useRef<HTMLDivElement>(null);

  // Log for debugging
  console.log(`Rendering PackagesGrid with ${packages.length} packages`);
  console.log(`Highlighted package title: ${highlightedPackageTitle || "none"}`);
  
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
    <PackagesGridLayout>
      {packages.map((pkg) => {
        const isSelected = selectedPackage?.id === pkg.id;
        const isHighlighted = highlightedPackageTitle 
          ? pkg.title.includes(highlightedPackageTitle) 
          : false;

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
    </PackagesGridLayout>
  );
};
