
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HeadersSection } from "../HeadersSection";
import { NewsSection } from "../NewsSection";
import { CardsSection } from "../CardsSection";
import { DealsSection } from "../DealsSection";
import { IslandsSection } from "../IslandsSection";
import { AsiaSection } from "../AsiaSection";
import { EuropeSection } from "../EuropeSection";
import { PagesSection } from "../PagesSection";
import { 
  NewsItem, 
  DealCard, 
  IslandCard, 
  AsiaCard, 
  EuropeCard,
  HeadersSectionProps,
  NewsSectionProps,
  CardsSectionProps,
  PagesSectionProps,
  DealsSectionProps,
  IslandsSectionProps,
  AsiaSectionProps,
  EuropeSectionProps
} from "../types";

interface TabsContainerProps {
  isEnglish: boolean;
  activeTab: string;
  onTabChange: (value: string) => void;
  newsItems: NewsItem[];
  setNewsItems: (items: NewsItem[]) => void;
  deals: DealCard[];
  onUpdateDeal: (index: number, field: keyof DealCard, value: string) => void;
  islands: IslandCard[];
  onUpdateIsland: (index: number, field: keyof IslandCard, value: string) => void;
  asiaPackages: AsiaCard[];
  onUpdateAsiaPackage: (index: number, field: keyof AsiaCard, value: string) => void;
  europePackages: EuropeCard[];
  onUpdateEuropePackage: (index: number, field: keyof EuropeCard, value: string) => void;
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
}): React.ReactElement => {
  const openHotelsPreview = () => {
    window.open('https://preview--fursan.lovable.app/hotels', '_blank');
  };

  return (
    <Tabs defaultValue={activeTab} onValueChange={onTabChange}>
      <TabsList className="w-full justify-start overflow-x-auto">
        <TabsTrigger value="hero" className="font-tajawal">
          {isEnglish ? "Hero Section" : "القسم الرئيسي"}
        </TabsTrigger>
        <TabsTrigger value="news" className="font-tajawal">
          {isEnglish ? "News" : "الأخبار"}
        </TabsTrigger>
        <TabsTrigger value="cards" className="font-tajawal">
          {isEnglish ? "Cards" : "الكروت"}
        </TabsTrigger>
        <TabsTrigger value="pages" className="font-tajawal">
          {isEnglish ? "Pages" : "الصفحات"}
        </TabsTrigger>
        <TabsTrigger value="hotels" className="font-tajawal">
          {isEnglish ? "Hotels" : "الفنادق"}
        </TabsTrigger>
        <TabsTrigger value="deals" className="font-tajawal">
          {isEnglish ? "Hot Deals" : "العروض"}
        </TabsTrigger>
        <TabsTrigger value="islands" className="font-tajawal">
          {isEnglish ? "Island Packages" : "باقات الجزر"}
        </TabsTrigger>
        <TabsTrigger value="asia" className="font-tajawal">
          {isEnglish ? "Asia Packages" : "باقات آسيا"}
        </TabsTrigger>
        <TabsTrigger value="europe" className="font-tajawal">
          {isEnglish ? "Europe Packages" : "باقات أوروبا"}
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="hero">
        <HeadersSection {...{ isEnglish } satisfies HeadersSectionProps} />
      </TabsContent>

      <TabsContent value="news">
        <NewsSection 
          {...{
            isEnglish,
            newsItems,
            setNewsItems
          } satisfies NewsSectionProps}
        />
      </TabsContent>

      <TabsContent value="cards">
        <CardsSection {...{ isEnglish } satisfies CardsSectionProps} />
      </TabsContent>

      <TabsContent value="pages">
        <PagesSection {...{ isEnglish } satisfies PagesSectionProps} />
      </TabsContent>

      <TabsContent value="hotels">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold font-tajawal">
              {isEnglish ? "Hotels Management" : "إدارة الفنادق"}
            </h2>
            <button
              onClick={openHotelsPreview}
              className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
            >
              {isEnglish ? "Preview Hotels Page" : "معاينة صفحة الفنادق"}
            </button>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="deals">
        <DealsSection 
          {...{
            isEnglish,
            deals,
            onUpdateDeal
          } satisfies DealsSectionProps}
        />
      </TabsContent>

      <TabsContent value="islands">
        <IslandsSection
          {...{
            isEnglish,
            islands,
            onUpdateIsland
          } satisfies IslandsSectionProps}
        />
      </TabsContent>

      <TabsContent value="asia">
        <AsiaSection
          {...{
            isEnglish,
            packages: asiaPackages,
            onUpdatePackage: onUpdateAsiaPackage
          } satisfies AsiaSectionProps}
        />
      </TabsContent>

      <TabsContent value="europe">
        <EuropeSection
          {...{
            isEnglish,
            packages: europePackages,
            onUpdatePackage: onUpdateEuropePackage
          } satisfies EuropeSectionProps}
        />
      </TabsContent>
    </Tabs>
  );
};
