
import { useContext } from "react";
import { LanguageContext } from "../App";
import { getGeneralContent } from "./content/generalContent";
import { getServicesContent } from "./content/servicesContent";
import { getHotDealsContent } from "./content/dealsContent";
import { getAsiaPackagesContent } from "./content/asiaContent";
import { getIslandPackagesContent } from "./content/islandContent";
import { africaPackages } from "./packages/africaPackages";
import { getBestHotels } from "./bestHotels";

export const useHomeContent = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    hero: getGeneralContent(isEnglish).hero,
    services: getServicesContent(isEnglish),
    hotDeals: getHotDealsContent(isEnglish),
    asiaPackages: getAsiaPackagesContent(isEnglish),
    contact: getGeneralContent(isEnglish).contact,
    africanPackages: {
      title: getGeneralContent(isEnglish).africanPackages.title,
      description: getGeneralContent(isEnglish).africanPackages.description,
      packages: africaPackages
    },
    bestHotels: getBestHotels(isEnglish)
  };

  const islandPackages = getIslandPackagesContent(isEnglish);

  return {
    content,
    islandPackages
  };
};
