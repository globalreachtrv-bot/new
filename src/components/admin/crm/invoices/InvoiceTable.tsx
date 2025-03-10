
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { EyeIcon, Download, MoreHorizontal } from "lucide-react";

interface Invoice {
  id: string;
  customerId: string;
  customerName: string;
  date: string;
  amount: string;
  status: 'paid' | 'pending' | 'overdue';
  service: string;
  description: string;
}

interface InvoiceTableProps {
  invoices: Invoice[];
  isLoading: boolean;
  isEnglish: boolean;
}

export const InvoiceTable: React.FC<InvoiceTableProps> = ({
  invoices,
  isLoading,
  isEnglish,
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800 font-tajawal">
            {isEnglish ? "Paid" : "مدفوع"}
          </span>
        );
      case 'pending':
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800 font-tajawal">
            {isEnglish ? "Pending" : "قيد الانتظار"}
          </span>
        );
      case 'overdue':
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800 font-tajawal">
            {isEnglish ? "Overdue" : "متأخر"}
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-tajawal">{isEnglish ? "Invoice" : "الفاتورة"}</TableHead>
          <TableHead className="font-tajawal">{isEnglish ? "Customer" : "العميل"}</TableHead>
          <TableHead className="font-tajawal">{isEnglish ? "Date" : "التاريخ"}</TableHead>
          <TableHead className="font-tajawal">{isEnglish ? "Service" : "الخدمة"}</TableHead>
          <TableHead className="font-tajawal">{isEnglish ? "Amount" : "المبلغ"}</TableHead>
          <TableHead className="font-tajawal">{isEnglish ? "Status" : "الحالة"}</TableHead>
          <TableHead className="font-tajawal text-right">{isEnglish ? "Actions" : "الإجراءات"}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {isLoading ? (
          <TableRow>
            <TableCell colSpan={7} className="text-center py-8 font-tajawal">
              {isEnglish ? "Loading..." : "جاري التحميل..."}
            </TableCell>
          </TableRow>
        ) : invoices.length > 0 ? (
          invoices.map((invoice, index) => (
            <TableRow key={index} className="hover:bg-gray-50">
              <TableCell className="font-medium font-tajawal">{invoice.id}</TableCell>
              <TableCell className="font-tajawal">{invoice.customerName}</TableCell>
              <TableCell className="font-tajawal">{formatDate(invoice.date)}</TableCell>
              <TableCell className="font-tajawal">{invoice.service}</TableCell>
              <TableCell className="font-tajawal">{invoice.amount}</TableCell>
              <TableCell>{getStatusBadge(invoice.status)}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button variant="ghost" size="icon">
                    <EyeIcon className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={7} className="text-center py-8 text-gray-500 font-tajawal">
              {isEnglish 
                ? "No invoices found. Try adjusting your search." 
                : "لم يتم العثور على فواتير. حاول تعديل البحث الخاص بك."}
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};
