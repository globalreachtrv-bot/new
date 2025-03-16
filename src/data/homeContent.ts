
import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "../App";
import { getGeneralContent } from "./content/generalContent";
import { getServicesContent } from "./content/servicesContent";
import { getHotDealsContent } from "./content/dealsContent";
import { getAsiaPackagesContent } from "./content/asiaContent";
import { getIslandPackagesContent } from "./content/islandContent";
import { africaPackages } from "./packages/africaPackages";
import { supabase } from "@/integrations/supabase/client";

export const useHomeContent = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [dbContent, setDbContent] = useState<any>({
    services: null,
    deals: null,
    islands: null,
    asia: null
  });

  // Fetch content from Supabase
  useEffect(() => {
    const fetchContent = async () => {
      try {
        const sections = ['services', 'deals', 'islands', 'asia'];
        const content: any = {};
        
        for (const section of sections) {
          const { data, error } = await supabase
            .from('website_content')
            .select('content')
            .eq('section', section)
            .single();
            
          if (error) {
            console.error(`Error fetching ${section} content:`, error);
            continue;
          }
          
          if (data && data.content && typeof data.content === 'object') {
            content[section] = data.content;
          }
        }
        
        setDbContent(content);
      } catch (error) {
        console.error('Error fetching content:', error);
      }
    };
    
    fetchContent();
  }, []);

  // Create content object with either database content or fallback to static content
  const content = {
    hero: getGeneralContent(isEnglish).hero,
    services: dbContent.services?.title && dbContent.services?.items?.length > 0
      ? dbContent.services
      : getServicesContent(isEnglish),
    hotDeals: dbContent.deals?.title && dbContent.deals?.packages?.length > 0
      ? {
          title: isEnglish ? dbContent.deals.title.en : dbContent.deals.title.ar,
          packages: dbContent.deals.packages
        }
      : getHotDealsContent(isEnglish),
    asiaPackages: dbContent.asia?.title && dbContent.asia?.packages?.length > 0
      ? {
          title: isEnglish ? dbContent.asia.title.en : dbContent.asia.title.ar,
          packages: dbContent.asia.packages
        }
      : getAsiaPackagesContent(isEnglish),
    contact: getGeneralContent(isEnglish).contact,
    africanPackages: {
      title: getGeneralContent(isEnglish).africanPackages.title,
      description: getGeneralContent(isEnglish).africanPackages.description,
      packages: africaPackages
    }
  };

  // Get island packages from database or fallback to static content
  const islandPackages = dbContent.islands?.title && dbContent.islands?.packages?.length > 0
    ? {
        title: isEnglish ? dbContent.islands.title.en : dbContent.islands.title.ar,
        packages: dbContent.islands.packages
      }
    : getIslandPackagesContent(isEnglish);

  return {
    content,
    islandPackages
  };
};
