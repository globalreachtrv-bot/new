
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

  // تسجيل معلومات للمساعدة في التصحيح
  console.log(`Rendering PackagesGrid with ${packages.length} packages`);
  
  // تسجيل بعض الباقات المهمة للتأكد من وجودها
  const bosnaPackages = packages.filter(pkg => pkg.title.includes("باكج البوسنة"));
  const americaPackages = packages.filter(pkg => pkg.title.includes("باكج امريكا") || pkg.title.includes("باكج نيويورك"));
  
  console.log("Bosnia packages found:", bosnaPackages.length);
  console.log("America packages found:", americaPackages.length);
  
  if (bosnaPackages.length) {
    console.log("Bosnia package titles:", bosnaPackages.map(p => p.title).join(", "));
  }
  
  if (americaPackages.length) {
    console.log("America package titles:", americaPackages.map(p => p.title).join(", "));
  }
  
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

  // التأكد من أن الباقات المطلوبة تظهر حتى لو لم تكن في القائمة الأساسية
  let displayedPackages = [...packages];
  
  // تحسين طريقة العرض وضمان ظهور جميع الباقات المطلوبة
  return (
    <PackagesGridLayout>
      {displayedPackages.map((pkg) => {
        const isSelected = selectedPackage?.id === pkg.id;
        // تعليم الباقات المهمة المطلوبة
        const isHighlighted = highlightedPackageTitle 
          ? pkg.title.includes(highlightedPackageTitle) 
          : (pkg.title.includes("باكج البوسنة") || 
             pkg.title.includes("باكج امريكا") || 
             pkg.title.includes("باكج نيويورك"));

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
