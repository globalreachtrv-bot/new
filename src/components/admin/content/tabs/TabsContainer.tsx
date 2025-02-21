
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DirectionProvider } from "@radix-ui/react-direction";
import { NewsSection } from "../NewsSection";
import { DealsSection } from "../DealsSection";
import { IslandsSection } from "../IslandsSection";
import { AsiaSection } from "../AsiaSection";
import { EuropeSection } from "../EuropeSection";
import { HeadersSection } from "../HeadersSection";
import { DealCard, IslandCard, AsiaCard, NewsItem, EuropeCard } from "../types";
import { CardsSection } from "../CardsSection";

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
}: TabsContainerProps) => {
  return (
    <DirectionProvider dir={isEnglish ? "ltr" : "rtl"}>
      <Tabs 
        defaultValue="hero" 
        className="space-y-4"
        value={activeTab}
        onValueChange={onTabChange}
      >
        <TabsList className="grid w-full grid-cols-1 md:grid-cols-4 lg:grid-cols-7 h-auto">
          <TabsTrigger value="hero" className="font-tajawal">
            {isEnglish ? "Home Page" : "الصفحة الرئيسية"}
          </TabsTrigger>
          <TabsTrigger value="offers" className="font-tajawal">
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
          <TabsTrigger value="cards" className="font-tajawal">
            {isEnglish ? "Cards Management" : "إدارة الكروت"}
          </TabsTrigger>
          <TabsTrigger value="contact" className="font-tajawal">
            {isEnglish ? "Contact Info" : "معلومات التواصل"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="hero">
          <div className="space-y-8">
            <HeadersSection />
            <NewsSection newsItems={newsItems} setNewsItems={setNewsItems} />
          </div>
        </TabsContent>

        <TabsContent value="offers">
          <DealsSection deals={deals} onUpdateDeal={onUpdateDeal} />
        </TabsContent>

        <TabsContent value="islands">
          <IslandsSection islands={islands} onUpdateIsland={onUpdateIsland} />
        </TabsContent>

        <TabsContent value="asia">
          <AsiaSection packages={asiaPackages} onUpdatePackage={onUpdateAsiaPackage} />
        </TabsContent>

        <TabsContent value="europe">
          <EuropeSection packages={europePackages} onUpdatePackage={onUpdateEuropePackage} />
        </TabsContent>

        <TabsContent value="cards">
          <CardsSection isEnglish={isEnglish} />
        </TabsContent>

        <TabsContent value="contact">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4 font-tajawal">
              {isEnglish ? "Contact Information" : "معلومات التواصل"}
            </h2>
          </div>
        </TabsContent>
      </Tabs>
    </DirectionProvider>
  );
};
