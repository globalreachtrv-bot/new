
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { ServicesEditor } from "../ServicesEditor";
import { ContentSection } from "@/types/admin";

interface ServicesTabProps {
  content: ContentSection;
  onContentChange: (updatedContent: ContentSection) => void;
}

export function ServicesTab({ content, onContentChange }: ServicesTabProps) {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <ServicesEditor 
      content={content} 
      onContentChange={onContentChange} 
    />
  );
}
