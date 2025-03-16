
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { AsiaPackagesEditor } from "../AsiaPackagesEditor";
import { ContentSection } from "@/types/admin";

interface AsiaPackagesTabProps {
  content: ContentSection;
  onContentChange: (updatedContent: ContentSection) => void;
}

export function AsiaPackagesTab({ content, onContentChange }: AsiaPackagesTabProps) {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <AsiaPackagesEditor 
      content={content} 
      onContentChange={onContentChange} 
    />
  );
}
