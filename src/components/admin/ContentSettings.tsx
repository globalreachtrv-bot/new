
import { useEffect, useState, useContext } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LanguageContext } from "@/App";
import { NewsSettings } from "./NewsSettings";
import { Card } from "@/components/ui/card";
import { ServicesEditor } from "./content/ServicesEditor";
import { DealsEditor } from "./content/DealsEditor";
import { IslandsEditor } from "./content/IslandsEditor";
import { AsiaPackagesEditor } from "./content/AsiaPackagesEditor";
import { SocialMediaEditor } from "./content/SocialMediaEditor";
import { ContentSection, WebsiteContent, SocialMediaLink, JsonContentSection } from "@/types/admin";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";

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
    const createInitialContent = async () => {
      setLoading(true);
      try {
        // Check for required sections and create them if missing
        const requiredSections = ['services', 'deals', 'islands', 'asia', 'social_media'];
        
        for (const section of requiredSections) {
          // Skip if section already exists
          if (websiteContent[section]) continue;
          
          // Create default content based on section type
          let defaultContent: JsonContentSection = {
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
              content: defaultContent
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

    // Check if any required section is missing
    const missingSection = !websiteContent.services || 
                           !websiteContent.deals || 
                           !websiteContent.islands || 
                           !websiteContent.asia;
                           
    if (missingSection) {
      createInitialContent();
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
    setWebsiteContent({
      ...websiteContent,
      social_media: { links: updatedLinks }
    });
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
      
      <Tabs defaultValue="news" className="w-full">
        <TabsList className="mb-6 w-full justify-start overflow-x-auto">
          <TabsTrigger value="news" className="font-tajawal">
            {isEnglish ? "News Feed" : "الأخبار العاجلة"}
          </TabsTrigger>
          <TabsTrigger value="services" className="font-tajawal">
            {isEnglish ? "Services" : "الخدمات"}
          </TabsTrigger>
          <TabsTrigger value="deals" className="font-tajawal">
            {isEnglish ? "Monthly Offers" : "العروض الشهرية"}
          </TabsTrigger>
          <TabsTrigger value="islands" className="font-tajawal">
            {isEnglish ? "Paradise Islands" : "جزر الفردوس"}
          </TabsTrigger>
          <TabsTrigger value="asia" className="font-tajawal">
            {isEnglish ? "Asia Packages" : "باقات آسيا"}
          </TabsTrigger>
          <TabsTrigger value="social" className="font-tajawal">
            {isEnglish ? "Social Media" : "التواصل الاجتماعي"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="news" className="mt-0">
          <NewsSettings 
            newsItems={[]} 
            setNewsItems={() => {}} 
          />
        </TabsContent>

        <TabsContent value="services" className="mt-0">
          {websiteContent.services && (
            <ServicesEditor 
              content={websiteContent.services} 
              onContentChange={(updatedContent) => handleContentChange('services', updatedContent)} 
            />
          )}
        </TabsContent>

        <TabsContent value="deals" className="mt-0">
          {websiteContent.deals && (
            <DealsEditor 
              content={websiteContent.deals} 
              onContentChange={(updatedContent) => handleContentChange('deals', updatedContent)} 
            />
          )}
        </TabsContent>

        <TabsContent value="islands" className="mt-0">
          {websiteContent.islands && (
            <IslandsEditor 
              content={websiteContent.islands} 
              onContentChange={(updatedContent) => handleContentChange('islands', updatedContent)} 
            />
          )}
        </TabsContent>

        <TabsContent value="asia" className="mt-0">
          {websiteContent.asia && (
            <AsiaPackagesEditor 
              content={websiteContent.asia} 
              onContentChange={(updatedContent) => handleContentChange('asia', updatedContent)} 
            />
          )}
        </TabsContent>

        <TabsContent value="social" className="mt-0">
          <SocialMediaEditor 
            links={socialMediaLinks} 
            onLinksChange={handleSocialMediaLinksChange} 
          />
        </TabsContent>
      </Tabs>
    </Card>
  );
}
