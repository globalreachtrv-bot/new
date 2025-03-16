
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { DealPackageEditor } from "./DealPackageEditor";
import { ContentSection } from "@/types/admin";
import { ContentItemEditor } from "./ContentItemEditor";

export function DealsEditor({ 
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
      sectionName="deals"
      title={isEnglish ? "Monthly Offers" : "العروض الشهرية"}
      editorComponent={DealPackageEditor}
      itemsKey="packages"
    />
  );
}
