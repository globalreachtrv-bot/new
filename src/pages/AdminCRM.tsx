
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/admin/crm/DashboardLayout";
import { AnalyticsOverview } from "@/components/admin/crm/analytics/AnalyticsOverview";
import { CustomersOverview } from "@/components/admin/crm/customers/CustomersOverview";
import { InvoicesOverview } from "@/components/admin/crm/invoices/InvoicesOverview";
import { ServicesOverview } from "@/components/admin/crm/services/ServicesOverview";
import { useCRMContext } from "@/components/admin/crm/CRMContext";

const AdminCRM = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { activeView } = useCRMContext();

  const renderContent = () => {
    switch (activeView) {
      case "analytics":
        return <AnalyticsOverview />;
      case "customers":
        return <CustomersOverview />;
      case "invoices":
        return <InvoicesOverview />;
      case "services":
        return <ServicesOverview />;
      default:
        return <AnalyticsOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardLayout>{renderContent()}</DashboardLayout>
    </div>
  );
};

export default AdminCRM;
