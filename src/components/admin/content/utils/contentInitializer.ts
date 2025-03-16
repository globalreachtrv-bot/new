
import { supabase } from "@/integrations/supabase/client";
import { ContentSection, WebsiteContent } from "@/types/admin";
import { Json } from "@/integrations/supabase/types";

// Convert ContentSection to Json for storage
export const contentSectionToJson = (section: ContentSection): Record<string, any> => {
  return {
    title: section.title || { en: "", ar: "" },
    packages: section.packages || [],
    items: section.items || [],
    visible: section.visible !== false,
  };
};

// Initialize website content structure
export const initializeContent = async (
  currentContent: WebsiteContent,
  setWebsiteContent: (content: WebsiteContent) => void,
  setLoading: (loading: boolean) => void
) => {
  setLoading(true);
  
  try {
    // Create basic structure for content sections if they don't exist
    const newContent: WebsiteContent = { ...currentContent };
    
    // Initialize services section
    if (!currentContent.services) {
      newContent.services = {
        title: { en: "Our Services", ar: "خدماتنا" },
        items: [],
        visible: true
      };
      
      await createContentSection("services", newContent.services);
    }
    
    // Initialize deals section
    if (!currentContent.deals) {
      newContent.deals = {
        title: { en: "Monthly Offers", ar: "العروض الشهرية" },
        packages: [],
        visible: true
      };
      
      await createContentSection("deals", newContent.deals);
    }
    
    // Initialize islands section
    if (!currentContent.islands) {
      newContent.islands = {
        title: { en: "Paradise Islands", ar: "جزر الفردوس" },
        items: [],
        visible: true
      };
      
      await createContentSection("islands", newContent.islands);
    }
    
    // Initialize asia section
    if (!currentContent.asia) {
      newContent.asia = {
        title: { en: "Asia Packages", ar: "باقات آسيا" },
        packages: [],
        visible: true
      };
      
      await createContentSection("asia", newContent.asia);
    }
    
    // Update state with the new content
    setWebsiteContent(newContent);
  } catch (error) {
    console.error("Error initializing content:", error);
  } finally {
    setLoading(false);
  }
};

// Create a new content section in Supabase
const createContentSection = async (section: string, content: ContentSection) => {
  const jsonContent = contentSectionToJson(content);
  
  const { error } = await supabase
    .from('website_content')
    .insert({
      section,
      content: jsonContent as Json
    });
    
  if (error) {
    console.error(`Error creating ${section} section:`, error);
    throw error;
  }
};
