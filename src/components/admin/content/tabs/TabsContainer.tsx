
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HeadersSection } from "../HeadersSection";
import { NewsSection } from "../NewsSection";
import { NewsItem } from "../types";

interface TabsContainerProps {
  isEnglish: boolean;
  activeTab: string;
  onTabChange: (value: string) => void;
  newsItems: NewsItem[];
  setNewsItems: (items: NewsItem[]) => void;
}

export const TabsContainer: React.FC<TabsContainerProps> = ({ 
  isEnglish, 
  activeTab, 
  onTabChange,
  newsItems,
  setNewsItems,
}) => {
  return (
    <Tabs defaultValue={activeTab} onValueChange={onTabChange}>
      <TabsList className="w-full justify-start overflow-x-auto">
        <TabsTrigger value="hero" className="font-tajawal">
          {isEnglish ? "Hero Section" : "القسم الرئيسي"}
        </TabsTrigger>
        <TabsTrigger value="news" className="font-tajawal">
          {isEnglish ? "News" : "الأخبار"}
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="hero">
        <HeadersSection isEnglish={isEnglish} />
      </TabsContent>

      <TabsContent value="news">
        <NewsSection 
          isEnglish={isEnglish}
          newsItems={newsItems}
          setNewsItems={setNewsItems}
        />
      </TabsContent>
    </Tabs>
  );
};
