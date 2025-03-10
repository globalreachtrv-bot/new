
import { ReactNode, useContext } from "react";
import { LanguageContext } from "@/App";
import { Sidebar } from "@/components/admin/crm/Sidebar";
import { TopBar } from "@/components/admin/crm/TopBar";
import { CRMProvider } from "./CRMContext";

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <CRMProvider>
      <div className={`min-h-screen flex flex-col ${isEnglish ? 'ltr' : 'rtl'}`}>
        <TopBar />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
            {children}
          </main>
        </div>
      </div>
    </CRMProvider>
  );
};
