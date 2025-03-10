
import { useContext, useState } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, Plus, Download } from "lucide-react";
import { InvoiceTable } from "./InvoiceTable";
import { useRecentBookings } from "@/hooks/useCRMData";

export const InvoicesOverview = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [searchTerm, setSearchTerm] = useState("");
  const { recentBookings, isLoading } = useRecentBookings();

  // Transform bookings to invoices with correct typing for status
  const invoices = recentBookings ? recentBookings.map((booking, index) => {
    // Fix: make sure status is one of the allowed values
    const randomValue = Math.random();
    let status: 'paid' | 'pending' | 'overdue';
    
    if (randomValue > 0.6) {
      status = 'paid';
    } else if (randomValue > 0.3) {
      status = 'pending';
    } else {
      status = 'overdue';
    }
    
    return {
      id: `INV-${2023000 + index}`,
      customerId: index.toString(),
      customerName: booking.full_name,
      date: new Date(booking.created_at || new Date()).toISOString(),
      amount: booking.price,
      status: status, // Now correctly typed
      service: booking.form_type,
      description: `${booking.destination} - ${booking.hotel}`,
    };
  }) : [];

  // Filter invoices based on search term
  const filteredInvoices = invoices.filter(invoice => 
    invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold font-tajawal">
          {isEnglish ? "Invoices" : "الفواتير"}
        </h2>
        
        <div className="flex gap-3">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder={isEnglish ? "Search invoices..." : "البحث عن الفواتير..."}
              className="pl-10 font-tajawal"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <Button variant="outline" className="font-tajawal gap-2">
            <Filter className="h-4 w-4" />
            {isEnglish ? "Filter" : "تصفية"}
          </Button>
          
          <Button variant="outline" className="font-tajawal gap-2">
            <Download className="h-4 w-4" />
            {isEnglish ? "Export" : "تصدير"}
          </Button>
          
          <Button className="font-tajawal gap-2">
            <Plus className="h-4 w-4" />
            {isEnglish ? "New Invoice" : "فاتورة جديدة"}
          </Button>
        </div>
      </div>
      
      <Card className="overflow-hidden">
        <InvoiceTable 
          invoices={filteredInvoices}
          isLoading={isLoading}
          isEnglish={isEnglish}
        />
      </Card>
    </div>
  );
};
