
import { useContext, useState } from "react";
import { LanguageContext } from "@/App";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowLeft, Save } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { getHotDealsContent } from "@/data/content/dealsContent";
import { BilingualInput } from "@/components/admin/content/BilingualInput";
import { useAdminData } from "@/hooks/useAdminData";
import { Json } from "@/integrations/supabase/types";
import { ContentSection } from "@/types/admin";

const AdminMonthlyOffers = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const { loading, websiteContent, setWebsiteContent } = useAdminData(isEnglish);
  
  const [deals, setDeals] = useState<ContentSection>(() => {
    // Initialize from existing content or default content
    if (websiteContent.hot_deals) {
      return websiteContent.hot_deals;
    }
    return getHotDealsContent(isEnglish);
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin" />
          <p className="text-lg font-tajawal">
            {isEnglish ? "Loading..." : "جاري التحميل..."}
          </p>
        </div>
      </div>
    );
  }

  const handleSaveDeals = async () => {
    const updatedContent = {
      ...websiteContent,
      hot_deals: deals
    };
    
    setWebsiteContent(updatedContent);
    
    const { error } = await supabase
      .from('website_content')
      .upsert({ 
        section: 'hot_deals',
        content: deals as unknown as Json,
        last_updated: new Date().toISOString()
      });

    if (error) {
      toast({
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? "Failed to update monthly offers"
          : "فشل تحديث عروض الشهر",
        variant: "destructive"
      });
      console.error("Error saving deals:", error);
      return;
    }

    toast({
      title: isEnglish ? "Success" : "تم بنجاح",
      description: isEnglish 
        ? "Monthly offers updated successfully"
        : "تم تحديث عروض الشهر بنجاح"
    });
  };

  const updateDealTitle = (index: number, language: 'en' | 'ar', value: string) => {
    const updatedDeals = { ...deals };
    const packagesCopy = [...(updatedDeals.packages || [])];
    
    if (!packagesCopy[index].title) {
      packagesCopy[index].title = { en: "", ar: "" };
    }
    
    packagesCopy[index].title[language] = value;
    updatedDeals.packages = packagesCopy;
    
    setDeals(updatedDeals);
  };

  const updateDealPrice = (index: number, language: 'en' | 'ar', value: string) => {
    const updatedDeals = { ...deals };
    const packagesCopy = [...(updatedDeals.packages || [])];
    
    if (!packagesCopy[index].price) {
      packagesCopy[index].price = { en: "", ar: "" };
    }
    
    packagesCopy[index].price[language] = value;
    updatedDeals.packages = packagesCopy;
    
    setDeals(updatedDeals);
  };

  const updateDealDescription = (index: number, language: 'en' | 'ar', value: string) => {
    const updatedDeals = { ...deals };
    const packagesCopy = [...(updatedDeals.packages || [])];
    
    if (!packagesCopy[index].description) {
      packagesCopy[index].description = { en: "", ar: "" };
    }
    
    packagesCopy[index].description[language] = value;
    updatedDeals.packages = packagesCopy;
    
    setDeals(updatedDeals);
  };

  const updateDealImage = (index: number, value: string) => {
    const updatedDeals = { ...deals };
    const packagesCopy = [...(updatedDeals.packages || [])];
    
    packagesCopy[index].image = value;
    updatedDeals.packages = packagesCopy;
    
    setDeals(updatedDeals);
  };

  const updateDealLink = (index: number, value: string) => {
    const updatedDeals = { ...deals };
    const packagesCopy = [...(updatedDeals.packages || [])];
    
    packagesCopy[index].link = value;
    updatedDeals.packages = packagesCopy;
    
    setDeals(updatedDeals);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold font-tajawal">
            {isEnglish ? "Monthly Offers" : "عروض الشهر"}
          </h1>
          <Button 
            variant="outline" 
            onClick={() => navigate("/admin")}
            className="font-tajawal"
          >
            <ArrowLeft className="w-4 h-4 ml-2" />
            {isEnglish ? "Back" : "رجوع"}
          </Button>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold text-primary font-tajawal mb-4">
              {isEnglish ? "Deal Of Month Settings" : "إعدادات عرض الشهر"}
            </h2>
            
            <div className="space-y-6">
              {deals?.packages?.map((deal, index) => (
                <Card key={index} className="p-4 border border-gray-200">
                  <h3 className="text-lg font-semibold mb-4 font-tajawal">
                    {isEnglish ? `Deal ${index + 1}` : `العرض ${index + 1}`}
                  </h3>
                  
                  <div className="space-y-4">
                    <BilingualInput 
                      label={isEnglish ? "Title" : "العنوان"}
                      valueEn={deal.title?.en || ""}
                      valueAr={deal.title?.ar || ""}
                      onChange={(language, value) => updateDealTitle(index, language, value)}
                      isEnglish={isEnglish}
                    />
                    
                    <BilingualInput 
                      label={isEnglish ? "Price" : "السعر"}
                      valueEn={deal.price?.en || ""}
                      valueAr={deal.price?.ar || ""}
                      onChange={(language, value) => updateDealPrice(index, language, value)}
                      isEnglish={isEnglish}
                    />
                    
                    <BilingualInput 
                      label={isEnglish ? "Description" : "الوصف"}
                      valueEn={deal.description?.en || ""}
                      valueAr={deal.description?.ar || ""}
                      onChange={(language, value) => updateDealDescription(index, language, value)}
                      isTextarea
                      isEnglish={isEnglish}
                    />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 font-tajawal">
                          {isEnglish ? "Image URL" : "رابط الصورة"}
                        </label>
                        <input
                          type="text"
                          value={deal.image || ""}
                          onChange={(e) => updateDealImage(index, e.target.value)}
                          className="w-full p-2 border border-gray-300 rounded-md"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 font-tajawal">
                          {isEnglish ? "Link" : "الرابط"}
                        </label>
                        <input
                          type="text"
                          value={deal.link || ""}
                          onChange={(e) => updateDealLink(index, e.target.value)}
                          className="w-full p-2 border border-gray-300 rounded-md"
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
              
              <Button
                onClick={handleSaveDeals}
                className="font-tajawal"
              >
                <Save className="w-4 h-4 mr-2" />
                {isEnglish ? "Save Changes" : "حفظ التغييرات"}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminMonthlyOffers;
