import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "@/App";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { toast } from "sonner";
import { DirectionProvider } from "@radix-ui/react-direction";
import { getHotDealsContent } from "@/data/content/dealsContent";
import { getIslandPackagesContent } from "@/data/content/islandContent";
import { getAsiaPackagesContent } from "@/data/content/asiaContent";
import { NewsSection } from "@/components/admin/content/NewsSection";
import { DealsSection } from "@/components/admin/content/DealsSection";
import { IslandsSection } from "@/components/admin/content/IslandsSection";
import { AsiaSection } from "@/components/admin/content/AsiaSection";
import { EuropeSection } from "@/components/admin/content/EuropeSection";
import { DealCard, IslandCard, AsiaCard, NewsItem, EuropeCard } from "@/components/admin/content/types";

const ContentManagement = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [newsItems, setNewsItems] = useState<NewsItem[]>([
    {
      id: "1",
      textEn: "Spain VIP Appointments Available",
      textAr: "متوفر مواعيد VIP لتأشيرة إسبانيا"
    },
    {
      id: "2",
      textEn: "Dubai Tourist Visa - 14 Days",
      textAr: "تأشيرة سياحية لدبي - 14 يوم"
    },
    {
      id: "3",
      textEn: "UK Visa Services",
      textAr: "خدمات تأشيرة المملكة المتحدة"
    },
    {
      id: "4",
      textEn: "Schengen Visa Processing",
      textAr: "خدمات معالجة تأشيرة شنغن"
    },
    {
      id: "5",
      textEn: "Turkey eVisa Available",
      textAr: "التأشيرة الإلكترونية لتركيا متوفرة"
    }
  ]);

  const [deals, setDeals] = useState<DealCard[]>(getHotDealsContent(isEnglish).packages);
  const [islands, setIslands] = useState<IslandCard[]>(getIslandPackagesContent(isEnglish).packages);
  const [asiaPackages, setAsiaPackages] = useState<AsiaCard[]>(getAsiaPackagesContent(isEnglish).packages);
  const [europePackages, setEuropePackages] = useState<EuropeCard[]>([
    {
      title: isEnglish ? "Paris Magic" : "سحر باريس",
      description: isEnglish ? "7 days in the city of lights" : "7 أيام في مدينة الأنوار",
      price: isEnglish ? "Starting from 3,500 SAR" : "تبدأ من 3,500 ريال",
      image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
      link: "/paris-offer"
    },
    {
      title: isEnglish ? "London Adventure" : "مغامرة لندن",
      description: isEnglish ? "5 days in the heart of England" : "5 أيام في قلب إنجلترا",
      price: isEnglish ? "Starting from 4,200 SAR" : "تبدأ من 4,200 ريال",
      image: "/lovable-uploads/81a54cd0-79fb-48e7-8a8c-1195a4bae151.png",
      link: "/london-tour"
    },
    {
      title: isEnglish ? "Barcelona Experience" : "تجربة برشلونة",
      description: isEnglish ? "6 days of Spanish culture" : "6 أيام من الثقافة الإسبانية",
      price: isEnglish ? "Starting from 3,800 SAR" : "تبدأ من 3,800 ريال",
      image: "/lovable-uploads/c357a4aa-a8bf-4f89-8acd-85fb50675b29.png",
      link: "/barcelona-tour"
    },
    {
      title: isEnglish ? "Rome & Venice" : "روما والبندقية",
      description: isEnglish ? "8 days Italian adventure" : "8 أيام مغامرة إيطالية",
      price: isEnglish ? "Starting from 4,500 SAR" : "تبدأ من 4,500 ريال",
      image: "/lovable-uploads/e67d772c-6261-43b4-aaf8-ba5caaea2a73.png",
      link: "/italy-tour"
    },
    {
      title: isEnglish ? "Swiss Alps" : "جبال الألب السويسرية",
      description: isEnglish ? "5 days mountain escape" : "5 أيام هروب إلى الجبال",
      price: isEnglish ? "Starting from 5,200 SAR" : "تبدأ من 5,200 ريال",
      image: "/lovable-uploads/e52fd395-0a47-46cb-bf81-9c2d1234512c.png",
      link: "/swiss-tour"
    }
  ]);

  useEffect(() => {
    const storedNews = localStorage.getItem('newsItems');
    if (storedNews) {
      setNewsItems(JSON.parse(storedNews));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('newsItems', JSON.stringify(newsItems));
  }, [newsItems]);

  const handleUpdateDeal = (index: number, field: keyof DealCard, value: string) => {
    const newDeals = [...deals];
    newDeals[index] = { ...newDeals[index], [field]: value };
    setDeals(newDeals);
  };

  const handleUpdateIsland = (index: number, field: keyof IslandCard, value: string) => {
    const newIslands = [...islands];
    newIslands[index] = { ...newIslands[index], [field]: value };
    setIslands(newIslands);
  };

  const handleUpdateAsiaPackage = (index: number, field: keyof AsiaCard, value: string) => {
    const newPackages = [...asiaPackages];
    newPackages[index] = { ...newPackages[index], [field]: value };
    setAsiaPackages(newPackages);
  };

  const handleUpdateEuropePackage = (index: number, field: keyof EuropeCard, value: string) => {
    const newPackages = [...europePackages];
    newPackages[index] = { ...newPackages[index], [field]: value };
    setEuropePackages(newPackages);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary font-tajawal mb-4">
            {isEnglish ? "Content Management" : "إدارة المحتوى"}
          </h1>
          <p className="text-gray-600 font-tajawal">
            {isEnglish 
              ? "Update website content and manage all sections" 
              : "تحديث محتوى الموقع وإدارة جميع الأقسام"}
          </p>
        </div>

        <DirectionProvider dir={isEnglish ? "ltr" : "rtl"}>
          <Tabs defaultValue="hero" className="space-y-4">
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
              <TabsTrigger value="visas" className="font-tajawal">
                {isEnglish ? "Visa Services" : "خدمات التأشيرات"}
              </TabsTrigger>
              <TabsTrigger value="contact" className="font-tajawal">
                {isEnglish ? "Contact Info" : "معلومات التواصل"}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="hero">
              <NewsSection newsItems={newsItems} setNewsItems={setNewsItems} />
            </TabsContent>

            <TabsContent value="offers">
              <DealsSection deals={deals} onUpdateDeal={handleUpdateDeal} />
            </TabsContent>

            <TabsContent value="islands">
              <IslandsSection islands={islands} onUpdateIsland={handleUpdateIsland} />
            </TabsContent>

            <TabsContent value="asia">
              <AsiaSection packages={asiaPackages} onUpdatePackage={handleUpdateAsiaPackage} />
            </TabsContent>

            <TabsContent value="europe">
              <EuropeSection packages={europePackages} onUpdatePackage={handleUpdateEuropePackage} />
            </TabsContent>
          </Tabs>
        </DirectionProvider>
      </div>
    </div>
  );
};

export default ContentManagement;
