
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { VisitorsChart } from "./VisitorsChart";
import { RevenueChart } from "./RevenueChart";
import { StatCard } from "./StatCard";
import { UserPlus, CreditCard, DollarSign, ShoppingCart } from "lucide-react";
import { useRecentBookings } from "@/hooks/useCRMData";

export const AnalyticsOverview = () => {
  const { isEnglish } = useContext(LanguageContext);
  const { recentBookings, isLoading } = useRecentBookings();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title={isEnglish ? "Total Visitors" : "إجمالي الزوار"}
          value="1,824"
          change="+12.5%"
          trend="up"
          icon={<UserPlus className="h-6 w-6" />}
          color="blue"
        />
        <StatCard 
          title={isEnglish ? "Total Bookings" : "إجمالي الحجوزات"}
          value={recentBookings?.length.toString() || "0"}
          change="+8.2%"
          trend="up"
          icon={<ShoppingCart className="h-6 w-6" />}
          color="green"
        />
        <StatCard 
          title={isEnglish ? "Invoices" : "الفواتير"}
          value="328"
          change="+6.8%"
          trend="up"
          icon={<CreditCard className="h-6 w-6" />}
          color="purple"
        />
        <StatCard 
          title={isEnglish ? "Revenue" : "الإيرادات"}
          value="$48,290"
          change="+14.5%"
          trend="up"
          icon={<DollarSign className="h-6 w-6" />}
          color="yellow"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 font-tajawal">
            {isEnglish ? "Visitor Traffic" : "حركة الزوار"}
          </h3>
          <VisitorsChart />
        </Card>
        
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 font-tajawal">
            {isEnglish ? "Revenue Overview" : "نظرة عامة على الإيرادات"}
          </h3>
          <RevenueChart />
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-bold mb-4 font-tajawal">
          {isEnglish ? "Recent Bookings" : "الحجوزات الأخيرة"}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-600 font-tajawal">
                  {isEnglish ? "Customer" : "العميل"}
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600 font-tajawal">
                  {isEnglish ? "Destination" : "الوجهة"}
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600 font-tajawal">
                  {isEnglish ? "Date" : "التاريخ"}
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600 font-tajawal">
                  {isEnglish ? "Price" : "السعر"}
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600 font-tajawal">
                  {isEnglish ? "Status" : "الحالة"}
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-4 text-center text-gray-500 font-tajawal">
                    {isEnglish ? "Loading..." : "جاري التحميل..."}
                  </td>
                </tr>
              ) : recentBookings && recentBookings.length > 0 ? (
                recentBookings.slice(0, 5).map((booking, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-tajawal">{booking.full_name}</td>
                    <td className="py-3 px-4 font-tajawal">{booking.destination}</td>
                    <td className="py-3 px-4 font-tajawal">
                      {new Date(booking.check_in_date).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 font-tajawal">{booking.price}</td>
                    <td className="py-3 px-4 font-tajawal">
                      <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                        {isEnglish ? "Confirmed" : "مؤكد"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-4 text-center text-gray-500 font-tajawal">
                    {isEnglish ? "No bookings found" : "لم يتم العثور على حجوزات"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
