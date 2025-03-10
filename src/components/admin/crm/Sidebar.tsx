
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { 
  BarChart3, 
  Users, 
  FileText, 
  Palette, 
  CreditCard, 
  Calendar, 
  Settings, 
  LogOut 
} from "lucide-react";
import { NavbarLogo } from "@/components/navbar/NavbarLogo";
import { useCRMContext } from "./CRMContext";

export const Sidebar = () => {
  const { isEnglish } = useContext(LanguageContext);
  const { activeView, setActiveView } = useCRMContext();

  const menuItems = [
    {
      id: "analytics",
      label: isEnglish ? "Analytics" : "التحليلات",
      icon: <BarChart3 className="w-5 h-5" />,
    },
    {
      id: "customers",
      label: isEnglish ? "Customer Profiles" : "ملفات العملاء",
      icon: <Users className="w-5 h-5" />,
    },
    {
      id: "invoices",
      label: isEnglish ? "Invoices" : "الفواتير",
      icon: <FileText className="w-5 h-5" />,
    },
    {
      id: "services",
      label: isEnglish ? "Service Editor" : "محرر الخدمات",
      icon: <Palette className="w-5 h-5" />,
    },
  ];

  const secondaryMenuItems = [
    {
      id: "bookings",
      label: isEnglish ? "Bookings" : "الحجوزات",
      icon: <Calendar className="w-5 h-5" />,
    },
    {
      id: "payments",
      label: isEnglish ? "Payments" : "المدفوعات",
      icon: <CreditCard className="w-5 h-5" />,
    },
    {
      id: "settings",
      label: isEnglish ? "Settings" : "الإعدادات",
      icon: <Settings className="w-5 h-5" />,
    },
  ];

  return (
    <aside className="w-64 bg-primary text-white border-r overflow-y-auto flex-shrink-0">
      <div className="p-4 border-b border-primary-foreground/20 flex justify-center items-center h-16">
        {/* Fixed: NavbarLogo expects a string text prop, not an object */}
        <span className="text-white font-bold text-xl">
          {isEnglish ? "CRM Dashboard" : "لوحة إدارة العملاء"}
        </span>
      </div>
      
      <nav className="p-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveView(item.id as any)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors font-tajawal ${
                  activeView === item.id
                    ? "bg-white/10 text-white"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-8 pt-4 border-t border-primary-foreground/20">
          <p className="px-3 mb-2 text-xs uppercase text-white/50 font-semibold">
            {isEnglish ? "Administration" : "الإدارة"}
          </p>
          <ul className="space-y-1">
            {secondaryMenuItems.map((item) => (
              <li key={item.id}>
                <button
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-white/70 hover:bg-white/5 hover:text-white font-tajawal"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      
      <div className="mt-auto p-4 border-t border-primary-foreground/20">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-white/70 hover:bg-white/5 hover:text-white font-tajawal">
          <LogOut className="w-5 h-5" />
          <span>{isEnglish ? "Logout" : "تسجيل الخروج"}</span>
        </button>
      </div>
    </aside>
  );
};
