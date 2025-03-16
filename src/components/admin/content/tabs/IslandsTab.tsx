
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { IslandsEditor } from "../IslandsEditor";
import { ContentSection } from "@/types/admin";

interface IslandsTabProps {
  content: ContentSection;
  onContentChange: (updatedContent: ContentSection) => void;
}

export function IslandsTab({ content, onContentChange }: IslandsTabProps) {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <IslandsEditor 
      content={content} 
      onContentChange={onContentChange} 
    />
  );
}
