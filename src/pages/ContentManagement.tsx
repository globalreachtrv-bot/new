import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "@/App";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { DirectionProvider } from "@radix-ui/react-direction";
import { getHotDealsContent } from "@/data/content/dealsContent";
import { getIslandPackagesContent } from "@/data/content/islandContent";
import { getAsiaPackagesContent } from "@/data/content/asiaContent";

interface NewsItem {
  id: string;
  textEn: string;
  textAr: string;
}

interface DealCard {
  title: string;
  price: string;
  description: string;
  image: string;
  link: string;
}

interface IslandCard {
  title: string;
  description: string;
  price: string;
  image: string;
  link: string;
}

interface AsiaCard {
  title: string;
  description: string;
  price: string;
  image: string;
  link: string;
}

const ContentManagement = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [newsAr, setNewsAr] = useState("");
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

  // قراءة الأخبار المخزنة عند تحميل الصفحة
  useEffect(() => {
    const storedNews = localStorage.getItem('newsItems');
    if (storedNews) {
      setNewsItems(JSON.parse(storedNews));
    }
  }, []);

  // تحديث Local Storage عند تغيير الأخبار
  useEffect(() => {
    localStorage.setItem('newsItems', JSON.stringify(newsItems));
  }, [newsItems]);

  const handleHeroUpdate = async (data: any) => {
    toast.success(
      isEnglish 
        ? "Home page updated successfully" 
        : "تم تحديث الصفحة الرئيسية بنجاح"
    );
  };

  const handleAddNews = async () => {
    if (!newsAr) {
      toast.error(
        isEnglish 
          ? "Please enter the news text" 
          : "الرجاء إدخال نص الخبر"
      );
      return;
    }

    try {
      const newItem: NewsItem = {
        id: Date.now().toString(),
        textEn: "",
        textAr: newsAr
      };

      setNewsItems([...newsItems, newItem]);
      setNewsAr("");

      toast.success(
        isEnglish 
          ? "News item added successfully" 
          : "تم إضافة الخبر بنجاح"
      );
    } catch (error) {
      toast.error(
        isEnglish 
          ? "Error adding news item" 
          : "حدث خطأ أثناء إضافة الخبر"
      );
    }
  };

  const handleDeleteNews = (id: string) => {
    setNewsItems(newsItems.filter(item => item.id !== id));
    toast.success(
      isEnglish 
        ? "News item deleted successfully" 
        : "تم حذف الخبر بنجاح"
    );
  };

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
              <TabsTrigger value="visas" className="font-tajawal">
                {isEnglish ? "Visa Services" : "خدمات التأشيرات"}
              </TabsTrigger>
              <TabsTrigger value="contact" className="font-tajawal">
                {isEnglish ? "Contact Info" : "معلومات التواصل"}
              </TabsTrigger>
            </TabsList>

            

            <TabsContent value="hero">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-6 font-tajawal">
                  {isEnglish ? "Update Home Page" : "تحديث الصفحة الرئيسية"}
                </h2>
                <div className="space-y-8">
                  {/* News Ticker Section */}
                  <div className="space-y-4 border-t pt-8">
                    <h3 className="text-xl font-semibold font-tajawal">
                      {isEnglish ? "News Ticker" : "شريط الأخبار"}
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <Label className="font-tajawal">
                          {isEnglish ? "News Item" : "الخبر"}
                        </Label>
                        <div className="flex gap-2">
                          <Input 
                            className="mt-1" 
                            placeholder={isEnglish ? "Enter news item" : "أدخل الخبر"}
                            value={newsAr}
                            onChange={(e) => setNewsAr(e.target.value)}
                          />
                        </div>
                      </div>
                      
                      <Button 
                        variant="secondary" 
                        className="w-full font-tajawal"
                        onClick={handleAddNews}
                      >
                        {isEnglish ? "Add News Item" : "إضافة الخبر"}
                      </Button>

                      {/* Current News Items */}
                      <div className="mt-4 space-y-2">
                        <Label className="font-tajawal">
                          {isEnglish ? "Current News Items" : "الأخبار الحالية"}
                        </Label>
                        <div className="space-y-2">
                          {newsItems.map((item) => (
                            <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                              <span className="font-tajawal">{item.textAr}</span>
                              <div className="flex gap-2">
                                <Button variant="destructive" size="sm" className="font-tajawal"
                                  onClick={() => handleDeleteNews(item.id)}>
                                  {isEnglish ? "Delete" : "حذف"}
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Update Button */}
                  <Button 
                    className="w-full md:w-auto font-tajawal"
                    onClick={() => handleHeroUpdate({})}
                  >
                    {isEnglish ? "Update Home Page" : "تحديث الصفحة الرئيسية"}
                  </Button>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="offers">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-6 font-tajawal">
                  {isEnglish ? "Deal Of Month" : "عرض الشهر"}
                </h2>
                <div className="space-y-8">
                  {deals.map((deal, index) => (
                    <Card key={index} className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <img 
                            src={deal.image} 
                            alt={deal.title} 
                            className="w-full h-48 object-cover rounded-lg"
                          />
                        </div>
                        <div className="space-y-4">
                          <div>
                            <Label className="font-tajawal">
                              {isEnglish ? "Title" : "العنوان"}
                            </Label>
                            <Input
                              value={deal.title}
                              onChange={(e) => handleUpdateDeal(index, 'title', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label className="font-tajawal">
                              {isEnglish ? "Description" : "الوصف"}
                            </Label>
                            <Input
                              value={deal.description}
                              onChange={(e) => handleUpdateDeal(index, 'description', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label className="font-tajawal">
                              {isEnglish ? "Price" : "السعر"}
                            </Label>
                            <Input
                              value={deal.price}
                              onChange={(e) => handleUpdateDeal(index, 'price', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label className="font-tajawal">
                              {isEnglish ? "Link" : "الرابط"}
                            </Label>
                            <Input
                              value={deal.link}
                              onChange={(e) => handleUpdateDeal(index, 'link', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                  
                  <Button 
                    className="w-full md:w-auto font-tajawal"
                    onClick={() => {
                      toast.success(isEnglish ? "Deals updated successfully" : "تم تحديث العروض بنجاح");
                    }}
                  >
                    {isEnglish ? "Update Deals" : "تحديث العروض"}
                  </Button>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="islands">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-6 font-tajawal">
                  {isEnglish ? "Island Paradise Packages" : "باقات جنة الجزر"}
                </h2>
                <div className="space-y-8">
                  {islands.map((island, index) => (
                    <Card key={index} className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <img 
                            src={island.image} 
                            alt={island.title} 
                            className="w-full h-48 object-cover rounded-lg"
                          />
                        </div>
                        <div className="space-y-4">
                          <div>
                            <Label className="font-tajawal">
                              {isEnglish ? "Title" : "العنوان"}
                            </Label>
                            <Input
                              value={island.title}
                              onChange={(e) => handleUpdateIsland(index, 'title', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label className="font-tajawal">
                              {isEnglish ? "Description" : "الوصف"}
                            </Label>
                            <Input
                              value={island.description}
                              onChange={(e) => handleUpdateIsland(index, 'description', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label className="font-tajawal">
                              {isEnglish ? "Price" : "السعر"}
                            </Label>
                            <Input
                              value={island.price}
                              onChange={(e) => handleUpdateIsland(index, 'price', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label className="font-tajawal">
                              {isEnglish ? "Link" : "الرابط"}
                            </Label>
                            <Input
                              value={island.link}
                              onChange={(e) => handleUpdateIsland(index, 'link', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                  
                  <Button 
                    className="w-full md:w-auto font-tajawal"
                    onClick={() => {
                      toast.success(
                        isEnglish 
                          ? "Island packages updated successfully" 
                          : "تم تحديث باقات جنة الجزر بنجاح"
                      );
                    }}
                  >
                    {isEnglish ? "Update Island Packages" : "تحديث باقات جنة الجزر"}
                  </Button>
                </div>
              </Card>
            </TabsContent>
            <TabsContent value="asia">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-6 font-tajawal">
                  {isEnglish ? "Asia Packages" : "باقات آسيا"}
                </h2>
                <div className="space-y-8">
                  {asiaPackages.map((pkg, index) => (
                    <Card key={index} className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <img 
                            src={pkg.image} 
                            alt={pkg.title} 
                            className="w-full h-48 object-cover rounded-lg"
                          />
                        </div>
                        <div className="space-y-4">
                          <div>
                            <Label className="font-tajawal">
                              {isEnglish ? "Title" : "العنوان"}
                            </Label>
                            <Input
                              value={pkg.title}
                              onChange={(e) => handleUpdateAsiaPackage(index, 'title', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label className="font-tajawal">
                              {isEnglish ? "Description" : "الوصف"}
                            </Label>
                            <Input
                              value={pkg.description}
                              onChange={(e) => handleUpdateAsiaPackage(index, 'description', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label className="font-tajawal">
                              {isEnglish ? "Price" : "السعر"}
                            </Label>
                            <Input
                              value={pkg.price}
                              onChange={(e) => handleUpdateAsiaPackage(index, 'price', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label className="font-tajawal">
                              {isEnglish ? "Link" : "الرابط"}
                            </Label>
                            <Input
                              value={pkg.link}
                              onChange={(e) => handleUpdateAsiaPackage(index, 'link', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                  
                  <Button 
                    className="w-full md:w-auto font-tajawal"
                    onClick={() => {
                      toast.success(
                        isEnglish 
                          ? "Asia packages updated successfully" 
                          : "تم تحديث باقات آسيا بنجاح"
                      );
                    }}
                  >
                    {isEnglish ? "Update Asia Packages" : "تحديث باقات آسيا"}
                  </Button>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </DirectionProvider>
      </div>
    </div>
  );
};

export default ContentManagement;
