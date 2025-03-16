
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { DealsEditor } from "../DealsEditor";
import { ContentSection } from "@/types/admin";

interface DealsTabProps {
  content: ContentSection;
  onContentChange: (updatedContent: ContentSection) => void;
}

export function DealsTab({ content, onContentChange }: DealsTabProps) {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <DealsEditor 
      content={content} 
      onContentChange={onContentChange} 
    />
  );
}
