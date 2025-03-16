
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { ServiceItemEditor } from "./ServiceItemEditor";
import { ContentSection } from "@/types/admin";
import { ContentItemEditor } from "./ContentItemEditor";

export function ServicesEditor({ 
  content, 
  onContentChange 
}: { 
  content: ContentSection, 
  onContentChange: (updatedContent: ContentSection) => void
}) {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <ContentItemEditor
      content={content}
      onContentChange={onContentChange}
      sectionName="services"
      title={isEnglish ? "Our Services" : "خدماتنا"}
      editorComponent={ServiceItemEditor}
      itemsKey="items"
    />
  );
}
