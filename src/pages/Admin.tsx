
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { HomeIcon, Users, FileText, Settings, BarChart } from "lucide-react";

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
          {/* CRM Dashboard Card */}
          <Card className="p-6 border-accent border-2 shadow-lg">
            <h2 className="text-xl font-bold text-accent font-tajawal mb-4">
              {isEnglish ? "CRM Dashboard" : "لوحة إدارة علاقات العملاء"}
            </h2>
            <p className="text-gray-600 mb-4 font-tajawal">
              {isEnglish 
                ? "Complete customer relationship management system" 
                : "نظام متكامل لإدارة علاقات العملاء"}
            </p>
            <Button 
              className="w-full font-tajawal flex items-center gap-2 bg-accent hover:bg-accent/90"
              onClick={() => navigate("/admin/crm")}
            >
              <BarChart className="w-5 h-5" />
              {isEnglish ? "Open CRM Dashboard" : "فتح لوحة إدارة العملاء"}
            </Button>
          </Card>

          {/* Homepage Management Card */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-primary font-tajawal mb-4">
              {isEnglish ? "Homepage Management" : "إدارة الصفحة الرئيسية"}
            </h2>
            <p className="text-gray-600 mb-4 font-tajawal">
              {isEnglish 
                ? "Manage content and sections of the homepage" 
                : "إدارة محتوى وأقسام الصفحة الرئيسية"}
            </p>
            <Button 
              className="w-full font-tajawal flex items-center gap-2"
              onClick={() => navigate("/admin/home")}
            >
              <HomeIcon className="w-5 h-5" />
              {isEnglish ? "Manage Homepage" : "إدارة الصفحة الرئيسية"}
            </Button>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold text-primary font-tajawal mb-4">
              {isEnglish ? "Bookings Management" : "إدارة الحجوزات"}
            </h2>
            <p className="text-gray-600 mb-4 font-tajawal">
              {isEnglish 
                ? "View and manage all booking requests" 
                : "عرض وإدارة جميع طلبات الحجز"}
            </p>
            <Button 
              className="w-full font-tajawal"
              onClick={() => navigate("/admin/bookings")}
            >
              {isEnglish ? "View Bookings" : "عرض الحجوزات"}
            </Button>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold text-primary font-tajawal mb-4">
              {isEnglish ? "User Management" : "إدارة المستخدمين"}
            </h2>
            <p className="text-gray-600 mb-4 font-tajawal">
              {isEnglish 
                ? "Manage user accounts and permissions" 
                : "إدارة حسابات وصلاحيات المستخدمين"}
            </p>
            <Button 
              className="w-full font-tajawal flex items-center gap-2"
              onClick={() => navigate("/admin/users")}
            >
              <Users className="w-5 h-5" />
              {isEnglish ? "Manage Users" : "إدارة المستخدمين"}
            </Button>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold text-primary font-tajawal mb-4">
              {isEnglish ? "Content Management" : "إدارة المحتوى"}
            </h2>
            <p className="text-gray-600 mb-4 font-tajawal">
              {isEnglish 
                ? "Update website content and offers" 
                : "تحديث محتوى الموقع والعروض"}
            </p>
            <Button 
              className="w-full font-tajawal flex items-center gap-2"
              onClick={() => navigate("/admin/content")}
            >
              <FileText className="w-5 h-5" />
              {isEnglish ? "Manage Content" : "إدارة المحتوى"}
            </Button>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold text-primary font-tajawal mb-4">
              {isEnglish ? "Settings" : "الإعدادات"}
            </h2>
            <p className="text-gray-600 mb-4 font-tajawal">
              {isEnglish 
                ? "Configure site-wide settings and preferences" 
                : "تكوين إعدادات وتفضيلات الموقع"}
            </p>
            <Button 
              className="w-full font-tajawal flex items-center gap-2"
              onClick={() => navigate("/admin/settings")}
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
