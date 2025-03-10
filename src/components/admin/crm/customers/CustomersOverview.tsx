
import { useContext, useState } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CustomerTable } from "./CustomerTable";
import { Search, UserPlus, Filter } from "lucide-react";
import { useRecentBookings } from "@/hooks/useCRMData";

export const CustomersOverview = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [searchTerm, setSearchTerm] = useState("");
  const { recentBookings, isLoading } = useRecentBookings();

  // Process bookings to create unique customer profiles
  const customers = recentBookings 
    ? [...new Map(recentBookings.map(item => [item.email, item])).values()]
    : [];

  // Filter customers based on search term
  const filteredCustomers = customers.filter(customer => 
    customer.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold font-tajawal">
          {isEnglish ? "Customer Profiles" : "ملفات العملاء"}
        </h2>
        
        <div className="flex gap-3">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder={isEnglish ? "Search customers..." : "البحث عن العملاء..."}
              className="pl-10 font-tajawal"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <Button variant="outline" className="font-tajawal gap-2">
            <Filter className="h-4 w-4" />
            {isEnglish ? "Filter" : "تصفية"}
          </Button>
          
          <Button className="font-tajawal gap-2">
            <UserPlus className="h-4 w-4" />
            {isEnglish ? "Add Customer" : "إضافة عميل"}
          </Button>
        </div>
      </div>
      
      <Card className="overflow-hidden">
        <CustomerTable 
          customers={filteredCustomers}
          isLoading={isLoading}
          isEnglish={isEnglish}
        />
      </Card>
    </div>
  );
};
