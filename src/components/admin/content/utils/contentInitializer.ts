
import { supabase } from "@/integrations/supabase/client";
import { ContentSection, WebsiteContent } from "@/types/admin";
import { Json } from "@/integrations/supabase/types";

// Helper function to safely convert our ContentSection to a JSON-compatible object
export const contentSectionToJson = (section: ContentSection): Record<string, any> => {
  return {
    title: section.title,
    items: section.items,
    packages: section.packages,
    links: section.links,
    visible: section.visible
  };
};

export const initializeContent = async (
  websiteContent: WebsiteContent,
  setWebsiteContent: (content: WebsiteContent) => void,
  setLoading: (loading: boolean) => void
) => {
  setLoading(true);
  try {
    // Check for required sections and create them if missing
    const requiredSections = ['services', 'deals', 'islands', 'asia', 'social_media'];
    
    for (const section of requiredSections) {
      // Skip if section already exists
      if (websiteContent[section]) continue;
      
      // Create default content based on section type
      let defaultContent: Record<string, any> = {
        title: { en: "", ar: "" },
        visible: true
      };
      
      if (section === 'social_media') {
        defaultContent = { links: [] };
      } else if (section === 'services') {
        defaultContent = {
          title: { en: "Our Services", ar: "خدماتنا" },
          items: [],
          visible: true
        };
      } else {
        defaultContent = {
          title: { 
            en: section === 'deals' ? "Monthly Offers" : section === 'islands' ? "Paradise Islands" : "Asia Packages", 
            ar: section === 'deals' ? "العروض الشهرية" : section === 'islands' ? "جزر الفردوس" : "باقات آسيا" 
          },
          packages: [],
          visible: true
        };
      }
      
      // Insert default content into database
      const { error } = await supabase
        .from('website_content')
        .upsert({
          section: section,
          content: defaultContent as Json
        });
        
      if (error) {
        console.error(`Error creating ${section} content:`, error);
      } else {
        // Update local state
        setWebsiteContent((prev) => ({
          ...prev,
          [section]: defaultContent as ContentSection
        }));
      }
    }
  } catch (error) {
    console.error('Error initializing content:', error);
  } finally {
    setLoading(false);
  }
};
