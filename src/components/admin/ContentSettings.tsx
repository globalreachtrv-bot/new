
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { ContentSection, WebsiteContent } from "@/types/admin";
import { ContentCard } from "./content/ContentCard";
import { BilingualInput } from "./content/BilingualInput";
import { DealPackageEditor } from "./content/DealPackageEditor";
import { ServiceItemEditor } from "./content/ServiceItemEditor";
import { Json } from "@/integrations/supabase/types";

interface ContentSettingsProps {
  websiteContent: WebsiteContent;
  setWebsiteContent: (content: WebsiteContent) => void;
}

export function ContentSettings({
  websiteContent,
  setWebsiteContent,
}: ContentSettingsProps) {
  const { isEnglish } = useContext(LanguageContext);
  const { toast } = useToast();

  const handleSaveContent = async (section: string) => {
    try {
      const contentToSave = websiteContent[section];
      
      const { error } = await supabase
        .from('website_content')
        .update({ 
          content: contentToSave as unknown as Json,
          last_updated: new Date().toISOString()
        })
        .eq('section', section);

      if (error) {
        console.error("Error updating content:", error);
        toast({
          title: isEnglish ? "Error" : "خطأ",
          description: isEnglish 
            ? `Failed to update ${section} content`
            : `فشل تحديث محتوى ${section}`,
          variant: "destructive"
        });
        throw error;
      }

      await supabase
        .from('content_updates')
        .insert({
          section: section,
          changes: contentToSave as unknown as Json,
          updated_at: new Date().toISOString()
        });

      toast({
        title: isEnglish ? "Success" : "تم بنجاح",
        description: isEnglish 
          ? `${section} content updated successfully`
          : `تم تحديث محتوى ${section} بنجاح`
      });
    } catch (error) {
      console.error("Save content error:", error);
    }
  };

  const updateSectionContent = (
    section: string,
    field: string,
    value: any
  ) => {
    const newContent = { ...websiteContent };
    if (newContent[section]) {
      newContent[section] = {
        ...newContent[section],
        [field]: value
      };
    }
    setWebsiteContent(newContent);
  };

  return (
    <div className="space-y-6">
      {Object.entries(websiteContent).map(([section, content]) => (
        <ContentCard 
          key={section} 
          title={isEnglish ? section.replace('_', ' ').toUpperCase() : section.replace('_', ' ').toUpperCase()}
        >
          {content && content.title && (
            <BilingualInput
              label={isEnglish ? "Section Title" : "عنوان القسم"}
              valueEn={content.title.en}
              valueAr={content.title.ar}
              onChange={(language, value) => {
                updateSectionContent(section, 'title', {
                  ...content.title,
                  [language]: value
                });
              }}
              isEnglish={isEnglish}
            />
          )}

          {content && content.packages && (
            <DealPackageEditor
              packages={content.packages}
              onPackageChange={(packages) => {
                updateSectionContent(section, 'packages', packages);
              }}
              onSave={() => handleSaveContent(section)}
              isEnglish={isEnglish}
            />
          )}

          {content && content.items && (
            <ServiceItemEditor
              items={content.items}
              onItemsChange={(items) => {
                updateSectionContent(section, 'items', items);
              }}
              onSave={() => handleSaveContent(section)}
              isEnglish={isEnglish}
            />
          )}
        </ContentCard>
      ))}
    </div>
  );
}
