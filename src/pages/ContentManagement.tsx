import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "@/App";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Save, RotateCcw, Settings, Globe } from "lucide-react";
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
import { HeadersSection } from "@/components/admin/content/HeadersSection";
import { DealCard, IslandCard, AsiaCard, NewsItem, EuropeCard } from "@/components/admin/content/types";

const ContentManagement = () => {
  const { isEnglish, setIsEnglish } = useContext(LanguageContext);
  const [activeTab, setActiveTab] = useState("hero");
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
  const [europePackages, setEuropePackages] = useState<EuropeCard[]>(() => {
    const savedPackages = localStorage.getItem('europePackages');
    if (savedPackages) {
      return JSON.parse(savedPackages);
    }
    return [
      {
        title: isEnglish ? "Poland Adventure" : "مغامرة بولندا",
        description: isEnglish ? "10 days exploring Polish culture and history" : "10 أيام لاستكشاف الثقافة والتاريخ البولندي",
        price: isEnglish ? "Starting from 4,500 SAR" : "تبدأ من 4,500 ريال",
        image: "/lovable-uploads/d28a8c3d-c037-41c3-b769-ea082e23a1b9.png",
        link: "/poland-tour"
      },
      {
        title: isEnglish ? "Austrian Charm" : "سحر النمسا",
        description: isEnglish ? "7 days of alpine beauty and music" : "7 أيام من جمال الألب والموسيقى",
        price: isEnglish ? "Starting from 4,800 SAR" : "تبدأ من 4,800 ريال",
        image: "/lovable-uploads/0e7cd1a8-a9e7-49f0-a748-55dcb53bcb16.png",
        link: "/austria-tour"
      },
      {
        title: isEnglish ? "Italian Dreams" : "أحلام إيطاليا",
        description: isEnglish ? "9 days of art, culture and cuisine" : "9 أيام من الفن والثقافة والمطبخ الإيطالي",
        price: isEnglish ? "Starting from 5,200 SAR" : "تبدأ من 5,200 ريال",
        image: "/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png",
        link: "/italy-tour"
      },
      {
        title: isEnglish ? "Russian Discovery" : "اكتشاف روسيا",
        description: isEnglish ? "8 days exploring Russian heritage" : "8 أيام لاكتشاف التراث الروسي",
        price: isEnglish ? "Starting from 6,000 SAR" : "تبدأ من 6,000 ريال",
        image: "/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png",
        link: "/russia-tour"
      },
      {
        title: isEnglish ? "Dutch Wonder" : "عجائب هولندا",
        description: isEnglish ? "6 days of canals and culture" : "6 أيام من القنوات والثقافة",
        price: isEnglish ? "Starting from 4,300 SAR" : "تبدأ من 4,300 ريال",
        image: "/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png",
        link: "/netherlands-tour"
      },
      {
        title: isEnglish ? "Czech Magic" : "سحر التشيك",
        description: isEnglish ? "7 days in historic Prague and beyond" : "7 أيام في براغ التاريخية وما حولها",
        price: isEnglish ? "Starting from 4,100 SAR" : "تبدأ من 4,100 ريال",
        image: "/lovable-uploads/62f9c641-8d83-4e44-8f9f-03d25c8643bd.png",
        link: "/czech-tour"
      },
      {
        title: isEnglish ? "Swiss Perfection" : "الكمال السويسري",
        description: isEnglish ? "8 days of alpine luxury" : "8 أيام من الفخامة في جبال الألب",
        price: isEnglish ? "Starting from 6,500 SAR" : "تبدأ من 6,500 ريال",
        image: "/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png",
        link: "/swiss-tour"
      },
      {
        title: isEnglish ? "Spanish Passion" : "شغف إسبانيا",
        description: isEnglish ? "10 days of culture and flavors" : "10 أيام من الثقافة والنكهات",
        price: isEnglish ? "Starting from 4,900 SAR" : "تبدأ من 4,900 ريال",
        image: "/lovable-uploads/6f687ff7-94ec-46da-9bed-a449e768d9db.png",
        link: "/spain-tour"
      }
    ];
  });

  useEffect(() => {
    const storedNews = localStorage.getItem('newsItems');
    if (storedNews) {
      setNewsItems(JSON.parse(storedNews));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('newsItems', JSON.stringify(newsItems));
  }, [newsItems]);

  useEffect(() => {
    localStorage.setItem('europePackages', JSON.stringify(europePackages));
  }, [europePackages]);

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
    toast.success(isEnglish ? "Changes saved successfully" : "تم حفظ التغييرات بنجاح");
  };

  const handleSave = () => {
    localStorage.setItem('newsItems', JSON.stringify(newsItems));
    localStorage.setItem('europePackages', JSON.stringify(europePackages));
    toast.success(isEnglish ? "Changes saved successfully" : "تم حفظ التغييرات بنجاح");
  };

  const handleReset = () => {
    const savedPackages = localStorage.getItem('europePackages');
    if (savedPackages) {
      setEuropePackages(JSON.parse(savedPackages));
    }
    toast.info(isEnglish ? "Changes reset" : "تم إعادة تعيين التغييرات");
  };

  const toggleLanguage = () => {
    setIsEnglish(!isEnglish);
    document.documentElement.dir = isEnglish ? 'rtl' : 'ltr';
    document.documentElement.lang = isEnglish ? 'ar' : 'en';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-4xl font-bold text-primary font-tajawal">
              {isEnglish ? "Content Management" : "إدارة المحتوى"}
            </h1>
            <div className="flex items-center gap-4">
              <Button
                onClick={toggleLanguage}
                variant="outline"
                className="font-tajawal"
                title={isEnglish ? "التبديل للغة العربية" : "Switch to English"}
              >
                <Globe className="w-4 h-4 ml-2" />
                {isEnglish ? "العربية" : "English"}
              </Button>
              <Button
                onClick={handleReset}
                variant="outline"
                className="font-tajawal"
              >
                <RotateCcw className="w-4 h-4 ml-2" />
                {isEnglish ? "Reset Changes" : "إعادة التعيين"}
              </Button>
              <Button
                onClick={handleSave}
                className="font-tajawal bg-primary"
              >
                <Save className="w-4 h-4 ml-2" />
                {isEnglish ? "Save Changes" : "حفظ التغييرات"}
              </Button>
              <Button
                variant="outline"
                className="font-tajawal"
                onClick={() => toast.info(isEnglish ? "Settings coming soon" : "الإعدادات قريباً")}
              >
                <Settings className="w-4 h-4 ml-2" />
                {isEnglish ? "Settings" : "الإعدادات"}
              </Button>
            </div>
          </div>

          <DirectionProvider dir={isEnglish ? "ltr" : "rtl"}>
            <Tabs 
              defaultValue="hero" 
              className="space-y-4"
              value={activeTab}
              onValueChange={setActiveTab}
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

              <TabsContent value="contact">
                <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-2xl font-bold mb-4 font-tajawal">
                    {isEnglish ? "Contact Information" : "معلومات التواصل"}
                  </h2>
                  {/* Contact info content will be added here */}
                </div>
              </TabsContent>
            </Tabs>
          </DirectionProvider>
        </div>
      </div>
    </div>
  );
};

export default ContentManagement;
