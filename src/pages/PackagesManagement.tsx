
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { TabsContainer } from "@/components/admin/content/tabs/TabsContainer";
import { useState } from "react";
import { AsiaCard, DealCard, EuropeCard, IslandCard, NewsItem } from "@/components/admin/content/types";
import { getAsiaPackagesContent } from "@/data/content/asiaContent";

const PackagesManagement = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [activeTab, setActiveTab] = useState("offers");
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [deals, setDeals] = useState<DealCard[]>([]);
  const [islands, setIslands] = useState<IslandCard[]>([]);
  const [asiaPackages, setAsiaPackages] = useState<AsiaCard[]>(
    getAsiaPackagesContent(isEnglish).packages
  );
  const [europePackages, setEuropePackages] = useState<EuropeCard[]>([]);

  const handleUpdateDeal = (index: number, field: keyof DealCard, value: string) => {
    const updatedDeals = [...deals];
    updatedDeals[index] = { ...updatedDeals[index], [field]: value };
    setDeals(updatedDeals);
  };

  const handleUpdateIsland = (index: number, field: keyof IslandCard, value: string) => {
    const updatedIslands = [...islands];
    updatedIslands[index] = { ...updatedIslands[index], [field]: value };
    setIslands(updatedIslands);
  };

  const handleUpdateAsiaPackage = (index: number, field: keyof AsiaCard, value: string) => {
    const updatedPackages = [...asiaPackages];
    updatedPackages[index] = { ...updatedPackages[index], [field]: value };
    setAsiaPackages(updatedPackages);
  };

  const handleUpdateEuropePackage = (index: number, field: keyof EuropeCard, value: string) => {
    const updatedPackages = [...europePackages];
    updatedPackages[index] = { ...updatedPackages[index], [field]: value };
    setEuropePackages(updatedPackages);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Card className="max-w-[1200px] mx-auto p-6">
        <h1 className="text-3xl font-bold mb-8 font-tajawal">
          {isEnglish ? "Packages Management" : "إدارة الباقات"}
        </h1>
        
        <TabsContainer
          isEnglish={isEnglish}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          newsItems={newsItems}
          setNewsItems={setNewsItems}
          deals={deals}
          onUpdateDeal={handleUpdateDeal}
          islands={islands}
          onUpdateIsland={handleUpdateIsland}
          asiaPackages={asiaPackages}
          onUpdateAsiaPackage={handleUpdateAsiaPackage}
          europePackages={europePackages}
          onUpdateEuropePackage={handleUpdateEuropePackage}
        />
      </Card>
    </div>
  );
};

export default PackagesManagement;
