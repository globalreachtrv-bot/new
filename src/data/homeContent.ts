
import { useContext } from "react";
import { LanguageContext } from "../App";
import { getGeneralContent } from "./content/generalContent";
import { getServicesContent } from "./content/servicesContent";
import { getHotDealsContent } from "./content/dealsContent";
import { getAsiaPackagesContent } from "./content/asiaContent";
import { getIslandPackagesContent } from "./content/islandContent";
import { africaPackages } from "./packages/africaPackages";

export const useHomeContent = () => {
  const { isEnglish } = useContext(LanguageContext);

  // استرجاع باقات الصفحة الرئيسية من مصدرها
  const hotDealsContent = getHotDealsContent(isEnglish);
  let filteredHotDealsPackages = hotDealsContent.packages;

  // حذف بطاقة فنادق تركيا إذا كانت موجودة حسب العنوان (تكرار احترازي إضافي)
  filteredHotDealsPackages = filteredHotDealsPackages.filter(
    pkg =>
      pkg.title !== (isEnglish ? "Turkey Hotels" : "فنادق تركيا")
  );

  const content = {
    hero: getGeneralContent(isEnglish).hero,
    services: getServicesContent(isEnglish),

    hotDeals: {
      ...hotDealsContent,
      packages: filteredHotDealsPackages
    },
    asiaPackages: getAsiaPackagesContent(isEnglish),
    contact: getGeneralContent(isEnglish).contact,
    africanPackages: {
      title: getGeneralContent(isEnglish).africanPackages.title,
      description: getGeneralContent(isEnglish).africanPackages.description,
      packages: africaPackages
    }
  };

  const islandPackages = getIslandPackagesContent(isEnglish);

  return {
    content,
    islandPackages
  };
};
