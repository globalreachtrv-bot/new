
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { HomeIcon, FileText, Settings, Database } from "lucide-react";

const Admin = () => {
  const navigate = useNavigate();
  const { isEnglish } = useContext(LanguageContext);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary font-tajawal mb-4">
            {isEnglish ? "Admin Dashboard" : "لوحة التحكم"}
          </h1>
          <p className="text-gray-600 font-tajawal">
            {isEnglish ? "Manage your website content and settings" : "إدارة محتوى وإعدادات موقعك"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Homepage Management Card */}
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-bold text-primary font-tajawal mb-4">
              {isEnglish ? "Homepage Management" : "إدارة الصفحة الرئيسية"}
            </h2>
            <p className="text-gray-600 mb-4 font-tajawal">
              {isEnglish 
                ? "Manage content and sections of the homepage" 
                : "إدارة محتوى وأقسام الصفحة الرئيسية"}
            </p>
            <Button 
              className="w-full font-tajawal flex items-center gap-2 justify-center"
              onClick={() => navigate("/admin/home")}
            >
              <HomeIcon className="w-5 h-5" />
              {isEnglish ? "Manage Homepage" : "إدارة الصفحة الرئيسية"}
            </Button>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-bold text-primary font-tajawal mb-4">
              {isEnglish ? "News Ticker Settings" : "إعدادات شريط الأخبار"}
            </h2>
            <p className="text-gray-600 mb-4 font-tajawal">
              {isEnglish 
                ? "Update news ticker content and settings" 
                : "تحديث محتوى وإعدادات شريط الأخبار"}
            </p>
            <Button 
              className="w-full font-tajawal flex items-center gap-2 justify-center"
              onClick={() => {
                navigate("/admin/home", { state: { defaultTab: "news" } });
              }}
            >
              <Database className="w-5 h-5" />
              {isEnglish ? "News Ticker Settings" : "إعدادات شريط الأخبار"}
            </Button>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-bold text-primary font-tajawal mb-4">
              {isEnglish ? "Content Management" : "إدارة المحتوى"}
            </h2>
            <p className="text-gray-600 mb-4 font-tajawal">
              {isEnglish 
                ? "Update website content and offers" 
                : "تحديث محتوى الموقع والعروض"}
            </p>
            <Button 
              className="w-full font-tajawal flex items-center gap-2 justify-center"
              onClick={() => {
                navigate("/admin/home", { state: { defaultTab: "content" } });
              }}
            >
              <FileText className="w-5 h-5" />
              {isEnglish ? "Manage Content" : "إدارة المحتوى"}
            </Button>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-bold text-primary font-tajawal mb-4">
              {isEnglish ? "Settings" : "الإعدادات"}
            </h2>
            <p className="text-gray-600 mb-4 font-tajawal">
              {isEnglish 
                ? "Configure site-wide settings and preferences" 
                : "تكوين إعدادات وتفضيلات الموقع"}
            </p>
            <Button 
              className="w-full font-tajawal flex items-center gap-2 justify-center"
              onClick={() => {
                navigate("/admin/home", { state: { defaultTab: "header" } });
              }}
            >
              <Settings className="w-5 h-5" />
              {isEnglish ? "Site Settings" : "إعدادات الموقع"}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Admin;
