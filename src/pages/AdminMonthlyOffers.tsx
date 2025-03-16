
import { useContext, useState } from "react";
import { LanguageContext } from "@/App";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Save } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { getHotDealsContent } from "@/data/content/dealsContent";
import { useAdminData } from "@/hooks/useAdminData";
import { Json } from "@/integrations/supabase/types";
import { ContentSection } from "@/types/admin";
import { MonthlyOfferEditor } from "@/components/admin/monthly-offers/MonthlyOfferEditor";
import { LoadingSpinner } from "@/components/admin/common/LoadingSpinner";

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
    return <LoadingSpinner isEnglish={isEnglish} />;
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
              <MonthlyOfferEditor 
                deals={deals?.packages || []}
                updateDealTitle={updateDealTitle}
                updateDealPrice={updateDealPrice}
                updateDealDescription={updateDealDescription}
                updateDealImage={updateDealImage}
                updateDealLink={updateDealLink}
                isEnglish={isEnglish}
              />
              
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
