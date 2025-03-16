
import { supabase } from "@/integrations/supabase/client";
import { WebsiteContent, ContentSection, JsonContentSection } from "@/types/admin";
import { Json } from "@/integrations/supabase/types";

// Default content for initialization
const defaultContent = {
  services: {
    title: { en: "Our Services", ar: "خدماتنا" },
    items: [],
    visible: true
  },
  deals: {
    title: { en: "Monthly Offers", ar: "العروض الشهرية" },
    packages: [],
    visible: true
  },
  islands: {
    title: { en: "Paradise Islands", ar: "جزر الجنة" },
    items: [],
    visible: true
  },
  asia: {
    title: { en: "Asia Packages", ar: "باقات آسيا" },
    packages: [],
    visible: true
  },
  social_media: {
    links: [],
    visible: true
  }
};

// Function to convert ContentSection to JsonContentSection (JSON-compatible)
export const contentSectionToJson = (section: ContentSection): JsonContentSection => {
  return section as JsonContentSection; // Simple direct casting as we've aligned the types
};

// Initialize content if missing
export const initializeContent = async (
  websiteContent: WebsiteContent,
  setWebsiteContent: (content: WebsiteContent) => void,
  setLoading: (loading: boolean) => void
) => {
  setLoading(true);
  
  try {
    const sections = ['services', 'deals', 'islands', 'asia', 'social_media'];
    
    for (const section of sections) {
      if (!websiteContent[section]) {
        const { data, error } = await supabase
          .from('website_content')
          .select('content')
          .eq('section', section)
          .single();
          
        if (error || !data) {
          // Section doesn't exist, create it
          const { error: insertError } = await supabase
            .from('website_content')
            .insert({
              section,
              content: defaultContent[section] as unknown as Json
            });
            
          if (insertError) {
            console.error(`Error creating ${section} content:`, insertError);
          } else {
            // Update local state with default content for this section
            setWebsiteContent((prev: WebsiteContent) => ({
              ...prev,
              [section]: defaultContent[section]
            }));
          }
        }
      }
    }
  } catch (error) {
    console.error("Error in initializeContent:", error);
  } finally {
    setLoading(false);
  }
};
