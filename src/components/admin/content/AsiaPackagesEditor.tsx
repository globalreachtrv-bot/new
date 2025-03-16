
import { useState, useContext } from "react";
import { Card } from "@/components/ui/card";
import { LanguageContext } from "@/App";
import { DealPackageEditor } from "./DealPackageEditor";
import { BilingualInput } from "./BilingualInput";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { ContentSection, JsonContentSection } from "@/types/admin";

export function AsiaPackagesEditor({ 
  content, 
  onContentChange 
}: { 
  content: ContentSection, 
  onContentChange: (updatedContent: ContentSection) => void
}) {
  const { isEnglish } = useContext(LanguageContext);
  const { toast } = useToast();
  const [localContent, setLocalContent] = useState<ContentSection>(content);
  const [isVisible, setIsVisible] = useState<boolean>(content.visible !== false);

  const updateTitle = (language: 'en' | 'ar', value: string) => {
    const updatedTitle = { 
      ...localContent.title,
      [language]: value 
    };
    setLocalContent({ ...localContent, title: updatedTitle });
  };

  const handlePackagesChange = (packages: any[]) => {
    setLocalContent({ ...localContent, packages });
  };

  const saveChanges = async () => {
    try {
      const updatedContent: ContentSection = { 
        ...localContent,
        visible: isVisible 
      };
      
      // Create a JSON-compatible version for storage
      const jsonContent: JsonContentSection = {
        ...updatedContent,
        items: updatedContent.items,
        packages: updatedContent.packages,
        links: updatedContent.links,
      };
      
      // Update content in Supabase
      const { error } = await supabase
        .from('website_content')
        .update({ content: jsonContent })
        .eq('section', 'asia');

      if (error) throw error;

      // Update state in parent component
      onContentChange(updatedContent);

      toast({
        title: isEnglish ? "Success" : "تم بنجاح",
        description: isEnglish 
          ? "Asia packages section has been updated successfully" 
          : "تم تحديث قسم باقات آسيا بنجاح"
      });
    } catch (error) {
      console.error('Error saving Asia packages content:', error);
      
      toast({
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? "Failed to update Asia packages section" 
          : "فشل تحديث قسم باقات آسيا",
        variant: "destructive"
      });
    }
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-tajawal mb-4">
          {isEnglish ? "Asia Packages" : "باقات آسيا"}
        </h2>

        <div className="flex items-center gap-4 mb-6">
          <label className="font-tajawal flex items-center gap-2">
            <input
              type="checkbox"
              checked={isVisible}
              onChange={(e) => setIsVisible(e.target.checked)}
              className="h-4 w-4"
            />
            {isEnglish ? "Show on Homepage" : "إظهار في الصفحة الرئيسية"}
          </label>
        </div>

        <BilingualInput
          label={isEnglish ? "Section Title" : "عنوان القسم"}
          valueEn={localContent.title?.en || ""}
          valueAr={localContent.title?.ar || ""}
          onChange={updateTitle}
          isEnglish={isEnglish}
        />

        <DealPackageEditor
          packages={localContent.packages || []}
          onPackageChange={handlePackagesChange}
          onSave={saveChanges}
          isEnglish={isEnglish}
        />
      </div>
    </Card>
  );
}
