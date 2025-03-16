
import { useContext, useState } from "react";
import { LanguageContext } from "@/App";
import { useToast } from "@/components/ui/use-toast";
import { ContentSection, WebsiteContent } from "@/types/admin";
import { ContentCard } from "./content/ContentCard";
import { BilingualInput } from "./content/BilingualInput";
import { DealPackageEditor } from "./content/DealPackageEditor";
import { ServiceItemEditor } from "./content/ServiceItemEditor";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Json } from "@/integrations/supabase/types";

interface ContentSettingsProps {
  websiteContent: WebsiteContent;
  setWebsiteContent: (content: WebsiteContent) => void;
  saveContentSection?: (section: string, content: ContentSection) => Promise<{ success: boolean; error?: string }>;
  loading?: boolean;
  error?: string | null;
}

export function ContentSettings({
  websiteContent,
  setWebsiteContent,
  saveContentSection,
  loading = false,
  error = null
}: ContentSettingsProps) {
  const { isEnglish } = useContext(LanguageContext);
  const { toast } = useToast();
  const [savingSections, setSavingSections] = useState<Record<string, boolean>>({});

  const handleSaveContent = async (section: string) => {
    try {
      setSavingSections(prev => ({ ...prev, [section]: true }));
      const contentToSave = websiteContent[section];

      if (saveContentSection) {
        const result = await saveContentSection(section, contentToSave);
        
        if (!result.success) {
          throw new Error(result.error || 'Unknown error');
        }
      } else {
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
      }

      toast({
        title: isEnglish ? "Success" : "تم بنجاح",
        description: isEnglish 
          ? `${section} content updated successfully`
          : `تم تحديث محتوى ${section} بنجاح`
      });
    } catch (error: any) {
      console.error("Save content error:", error);
      toast({
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? `Failed to update ${section} content: ${error.message}`
          : `فشل تحديث محتوى ${section}: ${error.message}`,
        variant: "destructive"
      });
    } finally {
      setSavingSections(prev => ({ ...prev, [section]: false }));
    }
  };

  const updateSectionContent = (
    section: string,
    field: string,
    value: any
  ) => {
    console.log(`Updating ${section}.${field}:`, value);
    const newContent = { ...websiteContent };
    if (newContent[section]) {
      newContent[section] = {
        ...newContent[section],
        [field]: value
      };
    }
    setWebsiteContent(newContent);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-lg font-tajawal">{isEnglish ? "Loading content..." : "جاري تحميل المحتوى..."}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className="mb-6">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>{isEnglish ? "Error" : "خطأ"}</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!websiteContent || Object.keys(websiteContent).length === 0) {
    return (
      <Alert className="mb-6">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>{isEnglish ? "No Content" : "لا يوجد محتوى"}</AlertTitle>
        <AlertDescription>
          {isEnglish 
            ? "No website content sections found. Please contact the administrator." 
            : "لم يتم العثور على أقسام محتوى الموقع. يرجى الاتصال بالمسؤول."}
        </AlertDescription>
      </Alert>
    );
  }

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
              isSaving={savingSections[section] || false}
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
