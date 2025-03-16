
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { NewsSettings } from "../../NewsSettings";

export function NewsTab() {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <NewsSettings 
      newsItems={[]} 
      setNewsItems={() => {}} 
    />
  );
}
