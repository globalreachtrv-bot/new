
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { EyeIcon, Edit, MoreHorizontal } from "lucide-react";
import { Booking } from "@/hooks/useCRMData";

interface CustomerTableProps {
  customers: Booking[];
  isLoading: boolean;
  isEnglish: boolean;
}

export const CustomerTable: React.FC<CustomerTableProps> = ({
  customers,
  isLoading,
  isEnglish,
}) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-tajawal">{isEnglish ? "Customer" : "العميل"}</TableHead>
          <TableHead className="font-tajawal">{isEnglish ? "Email" : "البريد الإلكتروني"}</TableHead>
          <TableHead className="font-tajawal">{isEnglish ? "Phone" : "الهاتف"}</TableHead>
          <TableHead className="font-tajawal">{isEnglish ? "Last Booking" : "آخر حجز"}</TableHead>
          <TableHead className="font-tajawal">{isEnglish ? "Status" : "الحالة"}</TableHead>
          <TableHead className="font-tajawal text-right">{isEnglish ? "Actions" : "الإجراءات"}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {isLoading ? (
          <TableRow>
            <TableCell colSpan={6} className="text-center py-8 font-tajawal">
              {isEnglish ? "Loading..." : "جاري التحميل..."}
            </TableCell>
          </TableRow>
        ) : customers.length > 0 ? (
          customers.map((customer, index) => (
            <TableRow key={index} className="hover:bg-gray-50">
              <TableCell className="font-medium font-tajawal">{customer.full_name}</TableCell>
              <TableCell className="font-tajawal">{customer.email}</TableCell>
              <TableCell className="font-tajawal">{customer.phone}</TableCell>
              <TableCell className="font-tajawal">
                {new Date(customer.check_in_date).toLocaleDateString()} - {customer.destination}
              </TableCell>
              <TableCell>
                <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800 font-tajawal">
                  {isEnglish ? "Active" : "نشط"}
                </span>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button variant="ghost" size="icon">
                    <EyeIcon className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Edit className="h-4 w-4" />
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
            <TableCell colSpan={6} className="text-center py-8 text-gray-500 font-tajawal">
              {isEnglish 
                ? "No customers found. Try adjusting your search." 
                : "لم يتم العثور على عملاء. حاول تعديل البحث الخاص بك."}
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};
