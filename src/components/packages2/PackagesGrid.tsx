import { useContext, useRef } from "react";
import { PackageItem } from "@/data/packages2";
import { LanguageContext } from "@/App";
import { PackageGroup } from "./grid/PackageGroup";
import { usePackageGroups } from "./utils/packageFilters";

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
  
  // Get all package groups using our custom hook
  const packageGroups = usePackageGroups(packages);
  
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

  // Log counts for debugging
  console.log("Bosnia packages found:", packageGroups.bosniaPackages.length);
  console.log("Turkey packages found:", packageGroups.turkeyPackages.length);
  console.log("Georgia packages found:", packageGroups.georgiaPackages.length);
  console.log("Azerbaijan packages found:", 
    packageGroups.azerbaijanPackages.mainPackages.length + 
    packageGroups.azerbaijanPackages.additionalPackages.length
  );
  console.log("Malaysia packages found:", packageGroups.malaysiaPackages.length);
  console.log("Thailand packages found:", packageGroups.thailandPackages.length);
  console.log("Europe packages found:", packageGroups.europePackages.length);
  console.log("America & China packages found:", packageGroups.americaAndChinaPackages.length);
  console.log("Italy & Spain packages found:", packageGroups.italySpainPackages.length);
  console.log("North Africa packages found:", packageGroups.northAfricaPackages.length);
  console.log("Safari packages found:", packageGroups.safariPackages.length);
  console.log("Other packages found:", packageGroups.otherPackages.length);

  return (
    <>
      {/* Render all package groups */}
      <PackageGroup
        title="باقات البوسنة المميزة"
        packages={packageGroups.bosniaPackages}
        onPackageSelect={onPackageSelect}
        selectedPackage={selectedPackage}
        highlightedPackageTitle={highlightedPackageTitle}
        highlightedRef={highlightedRef}
      />
      
      <PackageGroup
        title="باقات تركيا المميزة"
        packages={packageGroups.turkeyPackages}
        onPackageSelect={onPackageSelect}
        selectedPackage={selectedPackage}
        highlightedPackageTitle={highlightedPackageTitle}
        highlightedRef={highlightedRef}
      />
      
      <PackageGroup
        title="باقات جورجيا"
        packages={packageGroups.georgiaPackages}
        onPackageSelect={onPackageSelect}
        selectedPackage={selectedPackage}
        highlightedPackageTitle={highlightedPackageTitle}
        highlightedRef={highlightedRef}
      />
      
      <PackageGroup
        title="باقات أذربيجان الرئيسية"
        packages={packageGroups.azerbaijanPackages.mainPackages}
        onPackageSelect={onPackageSelect}
        selectedPackage={selectedPackage}
        highlightedPackageTitle={highlightedPackageTitle}
        highlightedRef={highlightedRef}
      />
      
      <PackageGroup
        title="باقات أذربيجان الإضافية"
        packages={packageGroups.azerbaijanPackages.additionalPackages}
        onPackageSelect={onPackageSelect}
        selectedPackage={selectedPackage}
        highlightedPackageTitle={highlightedPackageTitle}
        highlightedRef={highlightedRef}
      />
      
      <PackageGroup
        title="باقات ماليزيا المميزة"
        packages={packageGroups.malaysiaPackages}
        onPackageSelect={onPackageSelect}
        selectedPackage={selectedPackage}
        highlightedPackageTitle={highlightedPackageTitle}
        highlightedRef={highlightedRef}
      />
      
      <PackageGroup
        title="باقات تايلاند المميزة"
        packages={packageGroups.thailandPackages}
        onPackageSelect={onPackageSelect}
        selectedPackage={selectedPackage}
        highlightedPackageTitle={highlightedPackageTitle}
        highlightedRef={highlightedRef}
      />
      
      <PackageGroup
        title="وجهات أوروبية مميزة"
        packages={packageGroups.europePackages}
        onPackageSelect={onPackageSelect}
        selectedPackage={selectedPackage}
        highlightedPackageTitle={highlightedPackageTitle}
        highlightedRef={highlightedRef}
      />
      
      <PackageGroup
        title="باقات أمريكا والصين"
        packages={packageGroups.americaAndChinaPackages}
        onPackageSelect={onPackageSelect}
        selectedPackage={selectedPackage}
        highlightedPackageTitle={highlightedPackageTitle}
        highlightedRef={highlightedRef}
      />
      
      <PackageGroup
        title="باقات إيطاليا وإسبانيا"
        packages={packageGroups.italySpainPackages}
        onPackageSelect={onPackageSelect}
        selectedPackage={selectedPackage}
        highlightedPackageTitle={highlightedPackageTitle}
        highlightedRef={highlightedRef}
      />
      
      <PackageGroup
        title="باقات شمال أفريقيا"
        packages={packageGroups.northAfricaPackages}
        onPackageSelect={onPackageSelect}
        selectedPackage={selectedPackage}
        highlightedPackageTitle={highlightedPackageTitle}
        highlightedRef={highlightedRef}
      />
      
      <PackageGroup
        title="باقات السفاري الأفريقية"
        packages={packageGroups.safariPackages}
        onPackageSelect={onPackageSelect}
        selectedPackage={selectedPackage}
        highlightedPackageTitle={highlightedPackageTitle}
        highlightedRef={highlightedRef}
      />
      
      {/* Other packages that don't fit into specific categories */}
      {packageGroups.otherPackages.length > 0 && (
        <PackageGroup
          title="وجهات أخرى متنوعة"
          packages={packageGroups.otherPackages}
          onPackageSelect={onPackageSelect}
          selectedPackage={selectedPackage}
          highlightedPackageTitle={highlightedPackageTitle}
          highlightedRef={highlightedRef}
        />
      )}
    </>
  );
};
