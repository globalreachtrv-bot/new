
import { ContentSection, WebsiteContent, BilateralText } from "@/types/admin";
import { supabase } from "@/integrations/supabase/client";
import { Json } from "@/integrations/supabase/types";
import { getServicesContent } from "@/data/content/servicesContent";
import { getHotDealsContent } from "@/data/content/dealsContent";
import { getIslandPackagesContent } from "@/data/content/islandContent";

// Initialize default content for the website
export const initializeContent = async (
  websiteContent: WebsiteContent,
  setWebsiteContent: (content: WebsiteContent) => void,
  setLoading: (loading: boolean) => void
) => {
  setLoading(true);
  
  try {
    // Create sections if they don't exist
    const sections = [
      {
        key: 'services',
        title: { en: "Our Services", ar: "خدماتنا" },
        defaultContent: getServicesContent(true)
      },
      {
        key: 'deals',
        title: { en: "Deal Of Month", ar: "عرض الشهر" },
        defaultContent: getHotDealsContent(true)
      },
      {
        key: 'islands',
        title: { en: "Paradise Islands", ar: "جزر الجنة" },
        defaultContent: getIslandPackagesContent(true)
      },
      {
        key: 'asia',
        title: { en: "Asia Packages", ar: "باقات آسيا" },
        defaultContent: {
          title: "Asia Packages",
          packages: []
        }
      },
      {
        key: 'social_media',
        title: { en: "Social Media", ar: "التواصل الاجتماعي" },
        defaultContent: {
          links: []
        }
      }
    ];

    // Initialize sections concurrently
    const updates = await Promise.all(
      sections.map(async (section) => {
        // Skip if section already exists in state
        if (websiteContent[section.key]) {
          return section.key;
        }

        // Check if section exists in database
        const { data, error } = await supabase
          .from('website_content')
          .select('content')
          .eq('section', section.key)
          .single();

        if (error) {
          // Initialize section with default content if it doesn't exist
          const newContent: ContentSection = { 
            title: section.title, 
            visible: true
          };

          // Add items or packages based on the section
          if (section.key === 'services' || section.key === 'islands') {
            newContent.items = [];
          } else if (section.key === 'deals' || section.key === 'asia') {
            newContent.packages = [];
          } else if (section.key === 'social_media') {
            newContent.links = [];
          }

          // Convert to JSON-compatible object for storage
          const jsonContent = contentSectionToJson(newContent);

          // Insert into database
          const { error: insertError } = await supabase
            .from('website_content')
            .insert({ 
              section: section.key, 
              content: jsonContent as Json 
            });

          if (insertError) {
            console.error(`Error initializing ${section.key}:`, insertError);
          }

          return { key: section.key, content: newContent };
        }

        // Section exists, return its key
        return section.key;
      })
    );

    // Fetch all content after initialization
    const { data: allContent, error: fetchError } = await supabase
      .from('website_content')
      .select('section, content');

    if (fetchError) {
      console.error('Error fetching content after initialization:', fetchError);
    } else if (allContent) {
      // Update state with all content
      const updatedContent: WebsiteContent = { ...websiteContent };
      
      allContent.forEach(item => {
        if (item.content && typeof item.content === 'object') {
          updatedContent[item.section] = item.content as ContentSection;
        }
      });
      
      setWebsiteContent(updatedContent);
    }

  } catch (error) {
    console.error('Error initializing content:', error);
  } finally {
    setLoading(false);
  }
};

// Convert ContentSection to JSON-compatible object for storage
export const contentSectionToJson = (content: ContentSection): any => {
  // Create a copy to avoid modifying the original object
  const jsonContent = { ...content };
  
  // Convert BilateralText objects to simple objects for storage
  if (jsonContent.title && typeof jsonContent.title === 'object') {
    jsonContent.title = { 
      en: (jsonContent.title as BilateralText).en || '', 
      ar: (jsonContent.title as BilateralText).ar || '' 
    };
  }
  
  return jsonContent;
};
