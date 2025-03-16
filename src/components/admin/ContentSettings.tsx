
import { useEffect, useState, useContext } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { ContentSection, WebsiteContent, SocialMediaLink } from "@/types/admin";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";
import { ContentTabs } from "./content/ContentTabs";
import { initializeContent, contentSectionToJson } from "./content/utils/contentInitializer";
import { Json } from "@/integrations/supabase/types";

export function ContentSettings({
  websiteContent,
  setWebsiteContent,
}: {
  websiteContent: WebsiteContent;
  setWebsiteContent: (content: WebsiteContent) => void;
}) {
  const { isEnglish } = useContext(LanguageContext);
  const [loading, setLoading] = useState(false);
  const [socialMediaLinks, setSocialMediaLinks] = useState<SocialMediaLink[]>([]);

  useEffect(() => {
    // Fetch social media links
    const fetchSocialMediaLinks = async () => {
      try {
        const { data, error } = await supabase
          .from('website_content')
          .select('content')
          .eq('section', 'social_media')
          .single();

        if (error) {
          console.error('Error fetching social media links:', error);
          return;
        }

        if (data && data.content && typeof data.content === 'object') {
          const content = data.content as any;
          if (Array.isArray(content.links)) {
            setSocialMediaLinks(content.links);
          } else {
            // Initialize with empty array if no links found
            setSocialMediaLinks([]);
          }
        } else {
          // Initialize with empty array if no links found
          setSocialMediaLinks([]);
        }
      } catch (error) {
        console.error('Error in fetchSocialMediaLinks:', error);
      }
    };

    fetchSocialMediaLinks();
  }, []);

  // Generate initial content structure if not present
  useEffect(() => {
    const missingSection = !websiteContent.services || 
                           !websiteContent.deals || 
                           !websiteContent.islands || 
                           !websiteContent.asia;
                           
    if (missingSection) {
      initializeContent(websiteContent, setWebsiteContent, setLoading);
    }
  }, [websiteContent, setWebsiteContent]);

  // Update website content when a section is changed
  const handleContentChange = (section: string, updatedContent: ContentSection) => {
    setWebsiteContent({
      ...websiteContent,
      [section]: updatedContent
    });
  };

  // Update social media links
  const handleSocialMediaLinksChange = (updatedLinks: SocialMediaLink[]) => {
    setSocialMediaLinks(updatedLinks);
    // Also update in the website content
    const updatedContent: WebsiteContent = {
      ...websiteContent,
      social_media: { links: updatedLinks }
    };
    setWebsiteContent(updatedContent);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold font-tajawal mb-6">
        {isEnglish ? "Homepage Content" : "محتوى الصفحة الرئيسية"}
      </h2>
      
      <ContentTabs 
        websiteContent={websiteContent}
        socialMediaLinks={socialMediaLinks}
        handleContentChange={handleContentChange}
        handleSocialMediaLinksChange={handleSocialMediaLinksChange}
      />
    </Card>
  );
}
