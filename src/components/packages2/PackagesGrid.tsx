
import { useContext, useRef } from "react";
import { PackageItem } from "@/data/packages2";
import { LanguageContext } from "@/App";
import { PackageGridItem } from "./grid/PackageGridItem";
import { PackagesGridLayout } from "./grid/PackagesGridLayout";
import { SectionHeading } from "./grid/SectionHeading";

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
    "البلقان": [],
    "أذربيجان": [],
    "آسيا": [],
    "أوروبا": [],
    "أفريقيا": [],
    "أمريكا": [],
    "أخرى": []
  };
  
  packages.forEach(pkg => {
    // باقات تركيا
    if (pkg.title.includes("تركيا") || 
        pkg.title.includes("طرابزون") || 
        (pkg.destinations && pkg.destinations.some(d => d.includes("تركيا") || d.includes("اسطنبول") || d.includes("بورصة")))) {
      groups["تركيا"].push(pkg);
    } 
    // باقات البلقان
    else if (pkg.title.includes("البوسنة") || 
             pkg.title.includes("البانيا") ||
             pkg.title.includes("البلقان") ||
             (pkg.destinations && pkg.destinations.some(d => 
               d.includes("البوسنة") || 
               d.includes("البانيا") || 
               d.includes("البلقان") ||
               d.includes("سراييفو") ||
               d.includes("موستار")
             ))) {
      groups["البلقان"].push(pkg);
    } 
    // باقات أذربيجان
    else if (pkg.title.includes("اذربيجان") || 
             (pkg.destinations && pkg.destinations.some(d => d.includes("اذربيجان") || d.includes("باكو")))) {
      groups["أذربيجان"].push(pkg);
    }
    // باقات آسيا
    else if (
      pkg.title.includes("ماليزيا") || 
      pkg.title.includes("سنغافورة") || 
      pkg.title.includes("سنغفورة") ||
      pkg.title.includes("تايلاند") || 
      pkg.title.includes("الصين") || 
      pkg.title.includes("اليابان") || 
      pkg.title.includes("كوريا") || 
      pkg.title.includes("فيتنام") ||
      pkg.title.includes("الفلبين") ||
      (pkg.destinations && (
        pkg.destinations.some(d => 
          d.includes("آسيا") || 
          d.includes("ماليزيا") || 
          d.includes("سنغافورة") ||
          d.includes("سنغفورة") ||
          d.includes("تايلاند") || 
          d.includes("الصين") ||
          d.includes("اليابان") ||
          d.includes("كوريا") ||
          d.includes("فيتنام") ||
          d.includes("الفلبين")
        )
      ))
    ) {
      groups["آسيا"].push(pkg);
    } 
    // باقات أوروبا
    else if (
      pkg.title.includes("اليونان") || 
      pkg.title.includes("اوروبا") || 
      pkg.title.includes("روسيا") ||
      pkg.title.includes("اوكرانيا") ||
      pkg.title.includes("ايطاليا") ||
      pkg.title.includes("انجلترا") ||
      pkg.title.includes("اسكتلندا") ||
      pkg.title.includes("اسبانيا") ||
      pkg.title.includes("بولندا") ||
      (pkg.destinations && (
        pkg.destinations.some(d => 
          d.includes("اوروبا") || 
          d.includes("اليونان") || 
          d.includes("روسيا") ||
          d.includes("اوكرانيا") ||
          d.includes("ايطاليا") ||
          d.includes("انجلترا") ||
          d.includes("اسكتلندا") ||
          d.includes("اسبانيا") ||
          d.includes("بولندا")
        )
      ))
    ) {
      groups["أوروبا"].push(pkg);
    } 
    // باقات أمريكا
    else if (pkg.title.includes("امريكا") || 
             pkg.title.includes("نيويورك") || 
             (pkg.destinations && pkg.destinations.some(d => d.includes("امريكا") || d.includes("نيويورك")))) {
      groups["أمريكا"].push(pkg);
    }
    // باقات أفريقيا
    else if (
      pkg.title.includes("المغرب") || 
      pkg.title.includes("مصر") || 
      pkg.title.includes("تونس") || 
      pkg.title.includes("الجزائر") || 
      pkg.title.includes("اثيوبيا") ||
      pkg.title.includes("افريقيا") ||
      pkg.title.includes("أفريقيا") ||
      (pkg.destinations && (
        pkg.destinations.some(d => 
          d.includes("افريقيا") || 
          d.includes("أفريقيا") ||
          d.includes("المغرب") || 
          d.includes("مصر") || 
          d.includes("تونس") || 
          d.includes("الجزائر") || 
          d.includes("اثيوبيا")
        )
      ))
    ) {
      groups["أفريقيا"].push(pkg);
    } 
    // باقات أخرى
    else {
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
  
  // ترتيب المناطق بالترتيب المطلوب
  const regionOrder = ["تركيا", "البلقان", "أذربيجان", "آسيا", "أوروبا", "أمريكا", "أفريقيا", "أخرى"];
  const sortedRegions = Object.keys(groupedPackages).sort((a, b) => {
    return regionOrder.indexOf(a) - regionOrder.indexOf(b);
  });
  
  return (
    <div className="space-y-12">
      {sortedRegions.map((region) => {
        const regionPackages = groupedPackages[region];
        // تحديد عدد الأعمدة حسب عدد الباقات في المنطقة
        const columnsCount = regionPackages.length <= 2 ? 2 : 
                            regionPackages.length >= 8 ? 4 : 3;
        
        return (
          <div key={region} className="region-group">
            <SectionHeading title={`باقات ${region}`}>
              {region === "تركيا" && "استكشف رحلات تركيا المتنوعة بين اسطنبول وطرابزون"}
              {region === "البلقان" && "اكتشف سحر وجمال البوسنة والهرسك"}
              {region === "أذربيجان" && "استمتع بجمال باكو وسحر أذربيجان"}
              {region === "آسيا" && "رحلات متنوعة إلى وجهات آسيا الساحرة"}
              {region === "أوروبا" && "تجارب استثنائية في أجمل مدن أوروبا"}
              {region === "أمريكا" && "اكتشف الولايات المتحدة وجمال نيويورك"}
              {region === "أفريقيا" && "مغامرات لا تنسى في القارة السمراء"}
            </SectionHeading>

            <PackagesGridLayout columns={columnsCount}>
              {regionPackages.map((pkg) => {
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
          </div>
        );
      })}
    </div>
  );
};
