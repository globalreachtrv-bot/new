
import { supabase } from "@/integrations/supabase/client";
import { ContentSection, JsonContentSection, WebsiteContent } from "@/types/admin";
import { Json } from "@/integrations/supabase/types";

// Function to initialize content sections if they don't exist
export const initializeContent = async (
  existingContent: WebsiteContent,
  setWebsiteContent: (content: WebsiteContent) => void,
  setLoading: (loading: boolean) => void
) => {
  setLoading(true);
  
  try {
    // Sections that should exist in the database
    const requiredSections = [
      'services', 
      'deals', 
      'islands', 
      'asia', 
      'social_media'
    ];
    
    for (const section of requiredSections) {
      if (!existingContent[section]) {
        // Create default empty section structure
        const defaultSection: ContentSection = {
          title: { en: "", ar: "" },
          items: section === 'social_media' ? [] : undefined,
          packages: (section === 'deals' || section === 'asia') ? [] : undefined,
          links: section === 'social_media' ? [] : undefined,
          visible: true
        };
        
        // Create JSON-compatible version for storage
        const jsonSection = contentSectionToJson(defaultSection);
        
        // Check if section exists in database
        const { data, error } = await supabase
          .from('website_content')
          .select('*')
          .eq('section', section)
          .single();
        
        if (error) {
          // Section doesn't exist, create it
          await supabase
            .from('website_content')
            .insert({
              section,
              content: jsonSection as Json
            });
        } else if (data && (!data.content || Object.keys(data.content).length === 0)) {
          // Section exists but content is empty, update it
          await supabase
            .from('website_content')
            .update({ content: jsonSection as Json })
            .eq('section', section);
        }
        
        // Update local state with the new section
        const updatedContent = {
          ...existingContent,
          [section]: defaultSection
        };
        
        setWebsiteContent(updatedContent);
      }
    }
  } catch (error) {
    console.error('Error initializing content:', error);
  } finally {
    setLoading(false);
  }
};

// Convert a ContentSection to a JSON-compatible format for Supabase storage
export const contentSectionToJson = (
  section: ContentSection
): JsonContentSection => {
  return {
    title: section.title,
    items: section.items,
    packages: section.packages,
    links: section.links,
    visible: section.visible
  };
};

// Convert a JSON object from Supabase to a ContentSection
export const jsonToContentSection = (
  jsonData: Json
): ContentSection => {
  if (!jsonData || typeof jsonData !== 'object') {
    return {
      title: { en: "", ar: "" },
      items: []
    };
  }
  
  const data = jsonData as JsonContentSection;
  
  return {
    title: data.title || { en: "", ar: "" },
    items: data.items || [],
    packages: data.packages || [],
    links: data.links || [],
    visible: data.visible
  };
};
