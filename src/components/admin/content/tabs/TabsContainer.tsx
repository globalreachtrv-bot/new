
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HeadersSection } from "../HeadersSection";
import { NewsSection } from "../NewsSection";
import { DealsSection } from "../DealsSection";
import { 
  NewsItem, 
  DealCard, 
  IslandCard, 
  AsiaCard, 
  EuropeCard,
  HeadersSectionProps, 
  NewsSectionProps,
  DealsSectionProps 
} from "../types";

interface TabsContainerProps {
  isEnglish: boolean;
  activeTab: string;
  onTabChange: (value: string) => void;
  newsItems: NewsItem[];
  setNewsItems: (items: NewsItem[]) => void;
  deals: DealCard[];
  onUpdateDeal: (index: number, field: keyof DealCard, value: string) => void;
  islands?: IslandCard[];
  onUpdateIsland?: (index: number, field: keyof IslandCard, value: string) => void;
  asiaPackages?: AsiaCard[];
  onUpdateAsiaPackage?: (index: number, field: keyof AsiaCard, value: string) => void;
  europePackages?: EuropeCard[];
  onUpdateEuropePackage?: (index: number, field: keyof EuropeCard, value: string) => void;
}

export const TabsContainer: React.FC<TabsContainerProps> = ({ 
  isEnglish, 
  activeTab, 
  onTabChange,
  newsItems,
  setNewsItems,
  deals,
  onUpdateDeal,
  islands,
  onUpdateIsland,
  asiaPackages,
  onUpdateAsiaPackage,
  europePackages,
  onUpdateEuropePackage,
}) => {
  return (
    <Tabs defaultValue={activeTab} onValueChange={onTabChange}>
      <TabsList className="w-full justify-start overflow-x-auto">
        <TabsTrigger value="hero" className="font-tajawal">
          {isEnglish ? "Hero Section" : "القسم الرئيسي"}
        </TabsTrigger>
        <TabsTrigger value="deals" className="font-tajawal">
          {isEnglish ? "Deal Of Month" : "عرض الشهر"}
        </TabsTrigger>
        <TabsTrigger value="islands" className="font-tajawal">
          {isEnglish ? "Island Paradise" : "جنة الجزر"}
        </TabsTrigger>
        <TabsTrigger value="asia" className="font-tajawal">
          {isEnglish ? "Asia Packages" : "باقات آسيا"}
        </TabsTrigger>
        <TabsTrigger value="europe" className="font-tajawal">
          {isEnglish ? "Europe Packages" : "باقات أوروبا"}
        </TabsTrigger>
        <TabsTrigger value="contact" className="font-tajawal">
          {isEnglish ? "Contact Us" : "اتصل بنا"}
        </TabsTrigger>
        <TabsTrigger value="terms" className="font-tajawal">
          {isEnglish ? "Terms & Conditions" : "الشروط والأحكام"}
        </TabsTrigger>
        <TabsTrigger value="news" className="font-tajawal">
          {isEnglish ? "News" : "الأخبار"}
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="hero">
        <HeadersSection isEnglish={isEnglish} />
      </TabsContent>

      <TabsContent value="deals">
        <DealsSection
          isEnglish={isEnglish}
          deals={deals}
          onUpdateDeal={onUpdateDeal}
        />
      </TabsContent>

      <TabsContent value="islands">
        <div className="p-4">
          <h2 className="text-2xl font-bold font-tajawal mb-4">
            {isEnglish ? "Island Paradise Settings" : "إعدادات جنة الجزر"}
          </h2>
        </div>
      </TabsContent>

      <TabsContent value="asia">
        <div className="p-4">
          <h2 className="text-2xl font-bold font-tajawal mb-4">
            {isEnglish ? "Asia Packages Settings" : "إعدادات باقات آسيا"}
          </h2>
        </div>
      </TabsContent>

      <TabsContent value="europe">
        <div className="p-4">
          <h2 className="text-2xl font-bold font-tajawal mb-4">
            {isEnglish ? "Europe Packages Settings" : "إعدادات باقات أوروبا"}
          </h2>
        </div>
      </TabsContent>

      <TabsContent value="contact">
        <div className="p-4">
          <h2 className="text-2xl font-bold font-tajawal mb-4">
            {isEnglish ? "Contact Settings" : "إعدادات الاتصال"}
          </h2>
        </div>
      </TabsContent>

      <TabsContent value="terms">
        <div className="p-4">
          <h2 className="text-2xl font-bold font-tajawal mb-4">
            {isEnglish ? "Terms & Conditions Settings" : "إعدادات الشروط والأحكام"}
          </h2>
        </div>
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
