
import { PackageItem } from "@/data/packages2";
import { useMemo } from "react";

// Helper function to filter packages by titles
export const filterPackagesByTitles = (packages: PackageItem[], titles: string[]): PackageItem[] => {
  return packages.filter(pkg => titles.some(title => pkg.title === title));
};

// Hook to get all package groups
export const usePackageGroups = (packages: PackageItem[]) => {
  // Bosnia packages - kept for reference but will not be displayed
  const bosniaPackages = useMemo(() => {
    return filterPackagesByTitles(packages, [
      "باكج البوسنة والهرسك 1", 
      "باكج البوسنة والهرسك 2",
      "باكج البوسنة والهرسك 3",
      "باكج البوسنة 3"
    ]);
  }, [packages]);
  
  // Turkey packages
  const turkeyPackages = useMemo(() => {
    return filterPackagesByTitles(packages, [
      "باكج تركيا (إسطنبول - بورصة)", 
      "باكج طرابزون ( تركيا )", 
      "باكج شمال تركيا",
      "باكج تركيا (اسطنبول)"
    ]);
  }, [packages]);
  
  // Georgia packages
  const georgiaPackages = useMemo(() => {
    return filterPackagesByTitles(packages, [
      "باكج جورجيا 1", 
      "باكج جورجيا 2", 
      "باكج جورجيا 3"
    ]);
  }, [packages]);
  
  // Azerbaijan main packages
  const azerbaijanMainPackages = useMemo(() => {
    return filterPackagesByTitles(packages, [
      "باكج اذربيجان 1", 
      "باكج اذربيجان 2", 
      "باكج اذربيجان 3"
    ]);
  }, [packages]);
  
  // Azerbaijan additional packages
  const azerbaijanAdditionalPackages = useMemo(() => {
    return filterPackagesByTitles(packages, [
      "باكج اذربيجان 4", 
      "باكج اذربيجان 5", 
      "باكج اذربيجان 6"
    ]);
  }, [packages]);
  
  // Malaysia packages
  const malaysiaPackages = useMemo(() => {
    return filterPackagesByTitles(packages, [
      "باكج ماليزيا 1", 
      "باكج ماليزيا 2", 
      "باكج ماليزيا 3"
    ]);
  }, [packages]);
  
  // Thailand packages
  const thailandPackages = useMemo(() => {
    return filterPackagesByTitles(packages, [
      "باكج تايلاند 1", 
      "باكج تايلاند 2", 
      "باكج تايلاند 3"
    ]);
  }, [packages]);
  
  // Europe packages
  const europePackages = useMemo(() => {
    return filterPackagesByTitles(packages, [
      "باكج روسيا", 
      "باكج بولندا", 
      "باكج اليونان"
    ]);
  }, [packages]);
  
  // America and China packages
  const americaAndChinaPackages = useMemo(() => {
    return filterPackagesByTitles(packages, [
      "باكج امريكا", 
      "باكج نيويورك امريكا", 
      "باكج الصين"
    ]);
  }, [packages]);
  
  // Italy and Spain packages
  const italySpainPackages = useMemo(() => {
    return filterPackagesByTitles(packages, [
      "باكج ايطاليا (ميلانو)", 
      "باكج ايطاليا روما", 
      "باكج اسبانيا"
    ]);
  }, [packages]);
  
  // North Africa packages
  const northAfricaPackages = useMemo(() => {
    return filterPackagesByTitles(packages, [
      "باكج المغرب", 
      "باكج تونس", 
      "باكج الجزائر"
    ]);
  }, [packages]);
  
  // Safari packages
  const safariPackages = useMemo(() => {
    return filterPackagesByTitles(packages, [
      "باكج جنوب افريقيا", 
      "باكج تنزانيا سفاري", 
      "باكج كينيا سفاري"
    ]);
  }, [packages]);
  
  // Calculate other packages that are not categorized
  const otherPackages = useMemo(() => {
    const allFilteredPackages = [
      // Note: We exclude bosniaPackages from this array to not include them in otherPackages
      ...turkeyPackages,
      ...georgiaPackages,
      ...azerbaijanMainPackages,
      ...azerbaijanAdditionalPackages,
      ...malaysiaPackages,
      ...thailandPackages,
      ...europePackages,
      ...americaAndChinaPackages,
      ...italySpainPackages,
      ...northAfricaPackages,
      ...safariPackages
    ];
    
    const allFilteredIds = new Set(allFilteredPackages.map(pkg => pkg.id));
    
    // Filter out Bosnia packages from otherPackages as well
    return packages.filter(pkg => {
      const isBosnia = pkg.title.includes("باكج البوسنة") || pkg.title.includes("باكج البوسنة والهرسك");
      return !allFilteredIds.has(pkg.id) && !isBosnia;
    });
  }, [packages, turkeyPackages, georgiaPackages, azerbaijanMainPackages, azerbaijanAdditionalPackages, malaysiaPackages, thailandPackages, europePackages, americaAndChinaPackages, italySpainPackages, northAfricaPackages, safariPackages]);

  return {
    bosniaPackages, // Still return but won't be used
    turkeyPackages,
    georgiaPackages,
    azerbaijanPackages: {
      mainPackages: azerbaijanMainPackages,
      additionalPackages: azerbaijanAdditionalPackages
    },
    malaysiaPackages,
    thailandPackages,
    europePackages,
    americaAndChinaPackages,
    italySpainPackages,
    northAfricaPackages,
    safariPackages,
    otherPackages
  };
};
