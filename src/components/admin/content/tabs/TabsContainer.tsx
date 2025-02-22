
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HeadersSection } from "../HeadersSection";
import { NewsSection } from "../NewsSection";
import { CardsSection } from "../CardsSection";
import { PagesSection } from "../PagesSection";
import { DealsSection } from "../DealsSection";
import { IslandsSection } from "../IslandsSection";
import { AsiaSection } from "../AsiaSection";
import { EuropeSection } from "../EuropeSection";
import {
  NewsItem,
  DealCard,
  IslandCard,
  AsiaCard,
  EuropeCard,
  HeadersSectionComponent,
  NewsSectionComponent,
  CardsSectionComponent,
  PagesSectionComponent,
  DealsSectionComponent,
  IslandsSectionComponent,
  AsiaSectionComponent,
  EuropeSectionComponent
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
}) => {
  const HeadersSectionWithProps: HeadersSectionComponent = HeadersSection;
  const NewsSectionWithProps: NewsSectionComponent = NewsSection;
  const CardsSectionWithProps: CardsSectionComponent = CardsSection;
  const PagesSectionWithProps: PagesSectionComponent = PagesSection;
  const DealsSectionWithProps: DealsSectionComponent = DealsSection;
  const IslandsSectionWithProps: IslandsSectionComponent = IslandsSection;
  const AsiaSectionWithProps: AsiaSectionComponent = AsiaSection;
  const EuropeSectionWithProps: EuropeSectionComponent = EuropeSection;

  return (
    <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
      <TabsList className="grid grid-cols-4 lg:grid-cols-8 gap-4">
        <TabsTrigger value="hero" className="font-tajawal">
          {isEnglish ? "Headers" : "الترويسات"}
        </TabsTrigger>
        <TabsTrigger value="news" className="font-tajawal">
          {isEnglish ? "News" : "الأخبار"}
        </TabsTrigger>
        <TabsTrigger value="services" className="font-tajawal">
          {isEnglish ? "Services" : "الخدمات"}
        </TabsTrigger>
        <TabsTrigger value="pages" className="font-tajawal">
          {isEnglish ? "Pages" : "الصفحات"}
        </TabsTrigger>
        <TabsTrigger value="deals" className="font-tajawal">
          {isEnglish ? "Deals" : "العروض"}
        </TabsTrigger>
        <TabsTrigger value="islands" className="font-tajawal">
          {isEnglish ? "Islands" : "الجزر"}
        </TabsTrigger>
        <TabsTrigger value="asia" className="font-tajawal">
          {isEnglish ? "Asia" : "آسيا"}
        </TabsTrigger>
        <TabsTrigger value="europe" className="font-tajawal">
          {isEnglish ? "Europe" : "أوروبا"}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="hero">
        <HeadersSectionWithProps isEnglish={isEnglish} />
      </TabsContent>

      <TabsContent value="news">
        <NewsSectionWithProps
          isEnglish={isEnglish}
          newsItems={newsItems}
          setNewsItems={setNewsItems}
        />
      </TabsContent>

      <TabsContent value="services">
        <CardsSectionWithProps isEnglish={isEnglish} />
      </TabsContent>

      <TabsContent value="pages">
        <PagesSectionWithProps isEnglish={isEnglish} />
      </TabsContent>

      <TabsContent value="deals">
        <DealsSectionWithProps
          isEnglish={isEnglish}
          deals={deals}
          onUpdateDeal={onUpdateDeal}
        />
      </TabsContent>

      <TabsContent value="islands">
        <IslandsSectionWithProps
          isEnglish={isEnglish}
          islands={islands}
          onUpdateIsland={onUpdateIsland}
        />
      </TabsContent>

      <TabsContent value="asia">
        <AsiaSectionWithProps
          isEnglish={isEnglish}
          packages={asiaPackages}
          onUpdatePackage={onUpdateAsiaPackage}
        />
      </TabsContent>

      <TabsContent value="europe">
        <EuropeSectionWithProps
          isEnglish={isEnglish}
          packages={europePackages}
          onUpdatePackage={onUpdateEuropePackage}
        />
      </TabsContent>
    </Tabs>
  );
};
