
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { NewsSection } from "@/components/admin/content/NewsSection";
import { DealsSection } from "@/components/admin/content/DealsSection";
import { IslandsSection } from "@/components/admin/content/IslandsSection";
import { AsiaSection } from "@/components/admin/content/AsiaSection";
import { EuropeSection } from "@/components/admin/content/EuropeSection";
import { HeadersSection } from "@/components/admin/content/HeadersSection";
import { NewsItem, DealCard, IslandCard, AsiaCard, EuropeCard } from "@/components/admin/content/types";

interface ContentTabsProps {
  isEnglish: boolean;
  activeTab: string;
  onTabChange: (value: string) => void;
  newsItems: NewsItem[];
  deals: DealCard[];
  islands: IslandCard[];
  asiaPackages: AsiaCard[];
  europePackages: EuropeCard[];
  onUpdateDeal: (index: number, field: keyof DealCard, value: string) => void;
  onUpdateIsland: (index: number, field: keyof IslandCard, value: string) => void;
  onUpdateAsiaPackage: (index: number, field: keyof AsiaCard, value: string) => void;
  onUpdateEuropePackage: (index: number, field: keyof EuropeCard, value: string) => void;
  setNewsItems: React.Dispatch<React.SetStateAction<NewsItem[]>>;
}

export const ContentTabs = ({
  isEnglish,
  activeTab,
  onTabChange,
  newsItems,
  deals,
  islands,
  asiaPackages,
  europePackages,
  onUpdateDeal,
  onUpdateIsland,
  onUpdateAsiaPackage,
  onUpdateEuropePackage,
  setNewsItems
}: ContentTabsProps) => {
  return (
    <Tabs 
      defaultValue="hero" 
      className="space-y-4"
      value={activeTab}
      onValueChange={onTabChange}
    >
      <TabsList className="grid w-full grid-cols-1 md:grid-cols-4 lg:grid-cols-6 h-auto">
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

      <TabsContent value="contact">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-4 font-tajawal">
            {isEnglish ? "Contact Information" : "معلومات التواصل"}
          </h2>
          {/* Contact info content will be added here */}
        </div>
      </TabsContent>
    </Tabs>
  );
};
