
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { MenuSettings } from "@/components/admin/MenuSettings";
import { CompanySettings } from "@/components/admin/CompanySettings";
import { NewsSettings } from "@/components/admin/NewsSettings";
import { ContentSettings } from "@/components/admin/ContentSettings";
import { ExternalLinksSettings } from "@/components/admin/ExternalLinksSettings";
import { ServiceEditor } from "@/components/admin/ServiceEditor";
import { useAdminData } from "@/hooks/useAdminData";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

const AdminHome = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  
  const {
    loading,
    error,
    menuItems,
    setMenuItems,
    headerSettings,
    setHeaderSettings,
    newLogo,
    setNewLogo,
    newsItems,
    setNewsItems,
    websiteContent,
    setWebsiteContent,
    externalLinks,
    setExternalLinks,
    saveContentSection
  } = useAdminData(isEnglish);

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

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-xl">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>{isEnglish ? "Error" : "خطأ"}</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => window.location.reload()}
          >
            {isEnglish ? "Reload Page" : "إعادة تحميل الصفحة"}
          </Button>
        </Alert>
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

        <Tabs defaultValue="content" className="space-y-4">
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
            <TabsTrigger value="links">
              {isEnglish ? "External Links" : "الروابط الخارجية"}
            </TabsTrigger>
            <TabsTrigger value="services">
              {isEnglish ? "Service Editor" : "محرر الخدمات"}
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
              saveContentSection={saveContentSection}
              loading={loading}
              error={error}
            />
          </TabsContent>

          <TabsContent value="links">
            <ExternalLinksSettings 
              links={externalLinks}
              setLinks={setExternalLinks}
            />
          </TabsContent>
          
          <TabsContent value="services">
            <ServiceEditor />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminHome;
