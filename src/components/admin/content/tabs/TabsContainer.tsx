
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
  CommonSectionProps,
  HeadersSectionProps,
  CardsSectionProps,
  PagesSectionProps,
  NewsSectionProps,
  DealsSectionProps,
  IslandsSectionProps,
  AsiaSectionProps,
  EuropeSectionProps
} from "../types";

interface TabsProps extends CommonSectionProps {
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

export const TabsContainer = ({ 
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
}: TabsProps) => {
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
        <HeadersSection {...{isEnglish} as HeadersSectionProps} />
      </TabsContent>

      <TabsContent value="news">
        <NewsSection 
          {...{isEnglish, newsItems, setNewsItems} as NewsSectionProps}
        />
      </TabsContent>

      <TabsContent value="cards">
        <CardsSection {...{isEnglish} as CardsSectionProps} />
      </TabsContent>

      <TabsContent value="pages">
        <PagesSection {...{isEnglish} as PagesSectionProps} />
      </TabsContent>

      <TabsContent value="deals">
        <DealsSection
          {...{isEnglish, deals, onUpdateDeal} as DealsSectionProps}
        />
      </TabsContent>

      <TabsContent value="islands">
        <IslandsSection
          {...{isEnglish, islands, onUpdateIsland} as IslandsSectionProps}
        />
      </TabsContent>

      <TabsContent value="asia">
        <AsiaSection
          {...{isEnglish, packages: asiaPackages, onUpdatePackage: onUpdateAsiaPackage} as AsiaSectionProps}
        />
      </TabsContent>

      <TabsContent value="europe">
        <EuropeSection
          {...{isEnglish, packages: europePackages, onUpdatePackage: onUpdateEuropePackage} as EuropeSectionProps}
        />
      </TabsContent>
    </Tabs>
  );
};
