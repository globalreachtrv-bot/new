
import { useContext } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LanguageContext } from "@/App";
import { ContentSection, SocialMediaLink, WebsiteContent } from "@/types/admin";
import { NewsTab } from "./tabs/NewsTab";
import { ServicesTab } from "./tabs/ServicesTab";
import { DealsTab } from "./tabs/DealsTab";
import { IslandsTab } from "./tabs/IslandsTab";
import { AsiaPackagesTab } from "./tabs/AsiaPackagesTab";
import { SocialMediaTab } from "./tabs/SocialMediaTab";

interface ContentTabsProps {
  websiteContent: WebsiteContent;
  socialMediaLinks: SocialMediaLink[];
  handleContentChange: (section: string, updatedContent: ContentSection) => void;
  handleSocialMediaLinksChange: (updatedLinks: SocialMediaLink[]) => void;
}

export function ContentTabs({
  websiteContent,
  socialMediaLinks,
  handleContentChange,
  handleSocialMediaLinksChange
}: ContentTabsProps) {
  const { isEnglish } = useContext(LanguageContext);

  return (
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
        <NewsTab />
      </TabsContent>

      <TabsContent value="services" className="mt-0">
        {websiteContent.services && (
          <ServicesTab 
            content={websiteContent.services} 
            onContentChange={(updatedContent) => handleContentChange('services', updatedContent)} 
          />
        )}
      </TabsContent>

      <TabsContent value="deals" className="mt-0">
        {websiteContent.deals && (
          <DealsTab 
            content={websiteContent.deals} 
            onContentChange={(updatedContent) => handleContentChange('deals', updatedContent)} 
          />
        )}
      </TabsContent>

      <TabsContent value="islands" className="mt-0">
        {websiteContent.islands && (
          <IslandsTab 
            content={websiteContent.islands} 
            onContentChange={(updatedContent) => handleContentChange('islands', updatedContent)} 
          />
        )}
      </TabsContent>

      <TabsContent value="asia" className="mt-0">
        {websiteContent.asia && (
          <AsiaPackagesTab 
            content={websiteContent.asia} 
            onContentChange={(updatedContent) => handleContentChange('asia', updatedContent)} 
          />
        )}
      </TabsContent>

      <TabsContent value="social" className="mt-0">
        <SocialMediaTab 
          links={socialMediaLinks} 
          onLinksChange={handleSocialMediaLinksChange} 
        />
      </TabsContent>
    </Tabs>
  );
}
