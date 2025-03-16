
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { SocialMediaEditor } from "../SocialMediaEditor";
import { SocialMediaLink } from "@/types/admin";

interface SocialMediaTabProps {
  links: SocialMediaLink[];
  onLinksChange: (links: SocialMediaLink[]) => void;
}

export function SocialMediaTab({ links, onLinksChange }: SocialMediaTabProps) {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <SocialMediaEditor 
      links={links} 
      onLinksChange={onLinksChange} 
    />
  );
}
