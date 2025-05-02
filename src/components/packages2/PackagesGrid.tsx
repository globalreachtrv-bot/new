
import { useContext, useRef, useMemo } from "react";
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
  
  // البحث عن بطاقات البوسنة المحددة
  const bosniaPackages = useMemo(() => {
    return packages.filter(pkg => 
      pkg.title === "باكج البوسنة والهرسك 1" || 
      pkg.title === "باكج البوسنة والهرسك 2"
    );
  }, [packages]);
  
  console.log("Bosnia packages found:", bosniaPackages.length);
  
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

  // نعرض بطاقات البوسنة المحددة فقط إذا وجدت، وإلا نعرض جميع الباقات
  const packagesToDisplay = bosniaPackages.length > 0 ? bosniaPackages : packages;

  return (
    <>
      {bosniaPackages.length > 0 && (
        <PackagesGridLayout groupTitle="باقات البوسنة المميزة" packagesCount={bosniaPackages.length}>
          {bosniaPackages.map((pkg) => {
            const isSelected = selectedPackage?.id === pkg.id;
            const isHighlighted = true; // تمييز باقات البوسنة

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
      )}
      
      {bosniaPackages.length === 0 && (
        <PackagesGridLayout packagesCount={packages.length}>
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
      )}
    </>
  );
};
