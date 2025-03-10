
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Bell, Home, Moon, Settings, Sun } from "lucide-react";
import { useCRMContext } from "./CRMContext";

export const TopBar = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { activeView } = useCRMContext();

  const getTitle = () => {
    switch (activeView) {
      case "analytics":
        return isEnglish ? "Analytics Dashboard" : "لوحة التحليلات";
      case "customers":
        return isEnglish ? "Customer Profiles" : "ملفات العملاء";
      case "invoices":
        return isEnglish ? "Invoices Management" : "إدارة الفواتير";
      case "services":
        return isEnglish ? "Service Editor" : "محرر الخدمات";
      default:
        return isEnglish ? "CRM Dashboard" : "لوحة إدارة علاقات العملاء";
    }
  };

  return (
    <header className="bg-white shadow-sm border-b h-16 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold font-tajawal text-primary">{getTitle()}</h1>
      </div>
      
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Notifications"
          className="relative text-gray-500 hover:text-primary"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          aria-label="Dark mode toggle"
          className="text-gray-500 hover:text-primary"
        >
          <Sun className="h-5 w-5 dark:hidden" />
          <Moon className="h-5 w-5 hidden dark:block" />
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          aria-label="Settings"
          className="text-gray-500 hover:text-primary"
        >
          <Settings className="h-5 w-5" />
        </Button>
        
        <Button
          variant="outline"
          className="font-tajawal text-primary flex items-center gap-2"
          onClick={() => navigate("/admin")}
        >
          <Home className="h-4 w-4" />
          {isEnglish ? "Admin Home" : "الصفحة الرئيسية للإدارة"}
        </Button>
      </div>
    </header>
  );
};
