
import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "@/App";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { MenuSettings } from "@/components/admin/MenuSettings";
import { CompanySettings } from "@/components/admin/CompanySettings";
import { NewsSettings } from "@/components/admin/NewsSettings";
import { ContentSettings } from "@/components/admin/ContentSettings";
import { Json } from "@/integrations/supabase/types";

interface MenuItem {
  id: string;
  name_en: string;
  name_ar: string;
  link: string;
  order_index: number;
}

interface HeaderSettings {
  id: string;
  company_name_en: string;
  company_name_ar: string;
  logo_url: string;
}

interface DealPackage {
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  price: {
    en: string;
    ar: string;
  };
  image: string;
  link: string;
}

interface ContentSection {
  title: {
    en: string;
    ar: string;
  };
  packages?: DealPackage[];
  items?: Array<{
    title: {
      en: string;
      ar: string;
    };
    description: {
      en: string;
      ar: string;
    };
    link: string;
  }>;
}

interface WebsiteContent {
  [key: string]: ContentSection;
}

const AdminHome = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [headerSettings, setHeaderSettings] = useState<HeaderSettings | null>(null);
  const [newLogo, setNewLogo] = useState<File | null>(null);
  const [newsItems, setNewsItems] = useState<string[]>([]);
  const [websiteContent, setWebsiteContent] = useState<WebsiteContent>({});

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      await Promise.all([
        fetchCurrentNews(),
        fetchMenuItems(),
        fetchHeaderSettings(),
        fetchWebsiteContent()
      ]);
      setLoading(false);
    };

    fetchAllData();
  }, [isEnglish]);

  const fetchCurrentNews = async () => {
    const { data, error } = await supabase
      .from('news_items')
      .select('content')
      .eq('is_english', isEnglish)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching news:', error);
      return;
    }

    setNewsItems(data.map(item => item.content));
  };

  const fetchMenuItems = async () => {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .order('order_index', { ascending: true });

    if (error) {
      console.error('Error fetching menu items:', error);
      return;
    }

    setMenuItems(data);
  };

  const fetchHeaderSettings = async () => {
    const { data, error } = await supabase
      .from('header_settings')
      .select('*')
      .single();

    if (error) {
      console.error('Error fetching header settings:', error);
      return;
    }

    setHeaderSettings(data);
  };

  const fetchWebsiteContent = async () => {
    const { data, error } = await supabase
      .from('website_content')
      .select('*');

    if (error) {
      console.error('Error fetching website content:', error);
      return;
    }

    if (data) {
      const contentMap: WebsiteContent = {};
      data.forEach(item => {
        // Initialize empty sections with default structure
        if (!item.content || Object.keys(item.content).length === 0) {
          if (item.section === 'deals') {
            contentMap[item.section] = {
              title: { en: "", ar: "" },
              packages: []
            };
          } else {
            contentMap[item.section] = {
              title: { en: "", ar: "" },
              items: []
            };
          }
        } else {
          // Safely cast the content with type checking
          const content = item.content as { [key: string]: unknown };
          if (typeof content === 'object' && content !== null) {
            const safeContent: ContentSection = {
              title: {
                en: typeof content.title === 'object' && content.title !== null 
                  ? String((content.title as any).en || "") 
                  : "",
                ar: typeof content.title === 'object' && content.title !== null 
                  ? String((content.title as any).ar || "") 
                  : ""
              },
              packages: Array.isArray((content as any).packages) 
                ? (content as any).packages 
                : undefined,
              items: Array.isArray((content as any).items) 
                ? (content as any).items 
                : undefined
            };
            contentMap[item.section] = safeContent;
          } else {
            // Fallback to empty structure if content is invalid
            contentMap[item.section] = {
              title: { en: "", ar: "" },
              items: []
            };
          }
        }
      });
      setWebsiteContent(contentMap);
    }
  };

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

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold font-tajawal">
            {isEnglish ? "Admin Dashboard" : "لوحة التحكم"}
          </h1>
          <Button 
            variant="outline" 
            onClick={() => navigate(-1)}
            className="font-tajawal"
          >
            <ArrowLeft className="w-4 h-4 ml-2" />
            {isEnglish ? "Back" : "رجوع"}
          </Button>
        </div>

        <Tabs defaultValue="menu" className="space-y-4">
          <TabsList className="font-tajawal">
            <TabsTrigger value="menu">
              {isEnglish ? "Menu Settings" : "إعدادات القائمة"}
            </TabsTrigger>
            <TabsTrigger value="header">
              {isEnglish ? "Company Settings" : "إعدادات الشركة"}
            </TabsTrigger>
            <TabsTrigger value="news">
              {isEnglish ? "News Ticker" : "شريط الأخبار"}
            </TabsTrigger>
            <TabsTrigger value="content">
              {isEnglish ? "Homepage Content" : "محتوى الصفحة الرئيسية"}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="menu">
            <MenuSettings 
              menuItems={menuItems} 
              setMenuItems={setMenuItems} 
            />
          </TabsContent>

          <TabsContent value="header">
            <CompanySettings 
              headerSettings={headerSettings}
              setHeaderSettings={setHeaderSettings}
              newLogo={newLogo}
              setNewLogo={setNewLogo}
            />
          </TabsContent>

          <TabsContent value="news">
            <NewsSettings 
              newsItems={newsItems}
              setNewsItems={setNewsItems}
            />
          </TabsContent>

          <TabsContent value="content">
            <ContentSettings 
              websiteContent={websiteContent}
              setWebsiteContent={setWebsiteContent}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminHome;
