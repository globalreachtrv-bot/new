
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

// Helper function to group packages by region/continent
const groupPackagesByRegion = (packages: PackageItem[]): Record<string, PackageItem[]> => {
  const groups: Record<string, PackageItem[]> = {
    "تركيا": [],
    "البوسنة": [],
    "أمريكا": [],
    "آسيا": [],
    "أوروبا": [],
    "أفريقيا": [],
    "أخرى": []
  };
  
  packages.forEach(pkg => {
    if (pkg.title.includes("تركيا") || pkg.title.includes("طرابزون") || (pkg.destinations && pkg.destinations.some(d => d.includes("تركيا")))) {
      groups["تركيا"].push(pkg);
    } else if (pkg.title.includes("البوسنة") || (pkg.destinations && pkg.destinations.some(d => d.includes("البوسنة")))) {
      groups["البوسنة"].push(pkg);
    } else if (pkg.title.includes("امريكا") || pkg.title.includes("نيويورك") || (pkg.destinations && pkg.destinations.some(d => d.includes("امريكا")))) {
      groups["أمريكا"].push(pkg);
    } else if (
      pkg.title.includes("تايلاند") || 
      pkg.title.includes("ماليزيا") || 
      pkg.title.includes("سنغافورة") || 
      pkg.title.includes("الصين") || 
      pkg.title.includes("اليابان") || 
      pkg.title.includes("كوريا") || 
      pkg.title.includes("فيتنام") ||
      pkg.title.includes("الفلبين") ||
      (pkg.destinations && (
        pkg.destinations.some(d => 
          d.includes("آسيا") || 
          d.includes("تايلاند") || 
          d.includes("ماليزيا") || 
          d.includes("سنغافورة") ||
          d.includes("الصين") ||
          d.includes("اليابان") ||
          d.includes("كوريا") ||
          d.includes("فيتنام") ||
          d.includes("الفلبين")
        )
      ))
    ) {
      groups["آسيا"].push(pkg);
    } else if (
      pkg.title.includes("اليونان") || 
      pkg.title.includes("اوروبا") || 
      pkg.title.includes("بولندا") || 
      pkg.title.includes("روسيا") ||
      (pkg.destinations && (
        pkg.destinations.some(d => 
          d.includes("اوروبا") || 
          d.includes("اليونان") || 
          d.includes("بولندا") || 
          d.includes("روسيا")
        )
      ))
    ) {
      groups["أوروبا"].push(pkg);
    } else if (
      pkg.title.includes("المغرب") || 
      pkg.title.includes("مصر") || 
      pkg.title.includes("تونس") || 
      pkg.title.includes("الجزائر") || 
      pkg.title.includes("اثيوبيا") ||
      pkg.title.includes("افريقيا") ||
      (pkg.destinations && (
        pkg.destinations.some(d => 
          d.includes("افريقيا") || 
          d.includes("المغرب") || 
          d.includes("مصر") || 
          d.includes("تونس") || 
          d.includes("الجزائر") || 
          d.includes("اثيوبيا")
        )
      ))
    ) {
      groups["أفريقيا"].push(pkg);
    } else {
      groups["أخرى"].push(pkg);
    }
  });
  
  // Remove empty groups
  Object.keys(groups).forEach(key => {
    if (groups[key].length === 0) {
      delete groups[key];
    }
  });
  
  return groups;
};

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
  console.log(`Highlighted package title: ${highlightedPackageTitle}`);
  
  // تسجيل بعض الباقات المهمة للتأكد من وجودها
  const bosnaPackages = packages.filter(pkg => pkg.title.includes("باكج البوسنة"));
  const americaPackages = packages.filter(pkg => pkg.title.includes("باكج امريكا") || pkg.title.includes("باكج نيويورك"));
  const tanzaniaPackages = packages.filter(pkg => pkg.title.includes("تنزانيا"));
  const kenyaPackages = packages.filter(pkg => pkg.title.includes("كينيا"));
  
  console.log("Bosnia package found:", bosnaPackages.length > 0);
  console.log("America package found:", americaPackages.length > 0);
  console.log("Tanzania package found:", tanzaniaPackages.length > 0);
  console.log("Kenya package found:", kenyaPackages.length > 0);
  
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

  // تجميع الباقات حسب المنطقة أو البلد
  const groupedPackages = groupPackagesByRegion(packages);
  
  return (
    <div className="space-y-12">
      {Object.entries(groupedPackages).map(([region, regionPackages]) => (
        <div key={region} className="region-group">
          <h2 className="text-2xl font-bold font-tajawal mb-6 text-white relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:h-1 after:w-16 after:bg-[#33C3F0]">
            <span className="bg-gradient-to-r from-[#33C3F0] to-[#33C3F0]/70 text-transparent bg-clip-text">
              باقات {region}
            </span>
          </h2>

          <PackagesGridLayout>
            {regionPackages.map((pkg) => {
              const isSelected = selectedPackage?.id === pkg.id;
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
        </div>
      ))}
    </div>
  );
};
