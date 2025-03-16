
import { useState, useContext } from "react";
import { Card } from "@/components/ui/card";
import { LanguageContext } from "@/App";
import { BilingualInput } from "./BilingualInput";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { ContentSection } from "@/types/admin";
import { Json } from "@/integrations/supabase/types";
import { contentSectionToJson } from "./utils/contentInitializer";

interface ContentItemEditorProps {
  content: ContentSection;
  onContentChange: (updatedContent: ContentSection) => void;
  sectionName: string;
  title: string;
  editorComponent: React.FC<{
    items: any[];
    onItemsChange: (items: any[]) => void;
    onSave: () => void;
    isEnglish: boolean;
  }>;
  itemsKey: 'items' | 'packages';
}

export function ContentItemEditor({
  content,
  onContentChange,
  sectionName,
  title,
  editorComponent: EditorComponent,
  itemsKey
}: ContentItemEditorProps) {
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

  const handleItemsChange = (items: any[]) => {
    setLocalContent({ ...localContent, [itemsKey]: items });
  };

  const saveChanges = async () => {
    try {
      const updatedContent: ContentSection = { 
        ...localContent,
        visible: isVisible 
      };
      
      // Create a JSON-compatible version for storage
      const jsonContent = contentSectionToJson(updatedContent);
      
      // Update content in Supabase
      const { error } = await supabase
        .from('website_content')
        .update({ content: jsonContent as Json })
        .eq('section', sectionName);

      if (error) throw error;

      // Update state in parent component
      onContentChange(updatedContent);

      toast({
        title: isEnglish ? "Success" : "تم بنجاح",
        description: isEnglish 
          ? `${title} section has been updated successfully` 
          : `تم تحديث قسم ${title} بنجاح`
      });
    } catch (error) {
      console.error(`Error saving ${sectionName} content:`, error);
      
      toast({
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? `Failed to update ${title} section` 
          : `فشل تحديث قسم ${title}`,
        variant: "destructive"
      });
    }
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-tajawal mb-4">
          {title}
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

        <EditorComponent
          items={localContent[itemsKey] || []}
          onItemsChange={handleItemsChange}
          onSave={saveChanges}
          isEnglish={isEnglish}
        />
      </div>
    </Card>
  );
}
