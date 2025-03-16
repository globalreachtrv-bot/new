
import { ContentSection, JsonContentSection, WebsiteContent } from "@/types/admin";
import { supabase } from "@/integrations/supabase/client";
import { Json } from "@/integrations/supabase/types";

export const contentSectionToJson = (section: ContentSection): JsonContentSection => {
  // Create a copy that's compatible with JSON storage
  const jsonSection: JsonContentSection = { ...section };
  return jsonSection;
};

export const jsonToContentSection = (json: Json | null): ContentSection => {
  if (!json || typeof json !== 'object') {
    return {
      title: { en: "", ar: "" },
      items: []
    };
  }

  // Convert the JSON back to a ContentSection
  return json as unknown as ContentSection;
};

export const initializeContent = async (
  websiteContent: WebsiteContent,
  setWebsiteContent: (content: WebsiteContent) => void,
  setLoading: (isLoading: boolean) => void
) => {
  try {
    setLoading(true);

    // Define sections that need to exist
    const requiredSections = [
      {
        section: 'services',
        defaultContent: {
          title: { en: "Our Services", ar: "خدماتنا" },
          items: []
        }
      },
      {
        section: 'deals',
        defaultContent: {
          title: { en: "Monthly Offers", ar: "العروض الشهرية" },
          packages: []
        }
      },
      {
        section: 'islands',
        defaultContent: {
          title: { en: "Paradise Islands", ar: "جزر الجنة" },
          items: []
        }
      },
      {
        section: 'asia',
        defaultContent: {
          title: { en: "Asia Packages", ar: "باقات آسيا" },
          items: []
        }
      },
      {
        section: 'social_media',
        defaultContent: {
          links: []
        }
      }
    ];

    for (const { section, defaultContent } of requiredSections) {
      if (!websiteContent[section]) {
        // Check if this section exists in the database
        const { data, error } = await supabase
          .from('website_content')
          .select('content')
          .eq('section', section)
          .single();

        if (error) {
          // If it doesn't exist, create it
          const jsonContent = contentSectionToJson(defaultContent);
          await supabase
            .from('website_content')
            .insert({
              section,
              content: jsonContent
            });

          // Update the state
          setWebsiteContent((prev) => ({
            ...prev,
            [section]: defaultContent
          }));
        } else if (data) {
          // If it exists, use that data
          const contentSection = jsonToContentSection(data.content);
          setWebsiteContent((prev) => ({
            ...prev,
            [section]: contentSection
          }));
        }
      }
    }
  } catch (error) {
    console.error('Error initializing content:', error);
  } finally {
    setLoading(false);
  }
};
