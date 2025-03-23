
import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "@/App";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";

type Booking = {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  hotel: string;
  destination: string;
  check_in_date: string;
  check_out_date: string;
  guests: string;
  price: string;
  form_type: string;
  created_at: string;
};

const AdminBookings = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBookings() {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from("bookings")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) {
          console.error("Error fetching bookings:", error);
          return;
        }

        setBookings(data || []);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchBookings();
  }, []);

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), "yyyy-MM-dd");
    } catch (error) {
      return dateString;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin" />
          <p className="text-lg font-tajawal">
            {isEnglish ? "Loading..." : "جاري التحميل..."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold font-tajawal">
            {isEnglish ? "Bookings Management" : "إدارة الحجوزات"}
          </h1>
          <Button
            variant="outline"
            onClick={() => navigate("/admin")}
            className="font-tajawal"
          >
            <ArrowLeft className="w-4 h-4 ml-2" />
            {isEnglish ? "Back" : "رجوع"}
          </Button>
        </div>

        <Card className="p-6">
          <h2 className="text-xl font-bold font-tajawal mb-6">
            {isEnglish ? "Recent Bookings" : "الحجوزات الأخيرة"}
          </h2>

          {bookings.length === 0 ? (
            <p className="text-center py-8 text-gray-500 font-tajawal">
              {isEnglish ? "No bookings found" : "لم يتم العثور على حجوزات"}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-tajawal">
                      {isEnglish ? "Name" : "الاسم"}
                    </TableHead>
                    <TableHead className="font-tajawal">
                      {isEnglish ? "Destination" : "الوجهة"}
                    </TableHead>
                    <TableHead className="font-tajawal">
                      {isEnglish ? "Hotel" : "الفندق"}
                    </TableHead>
                    <TableHead className="font-tajawal">
                      {isEnglish ? "Check-in" : "تاريخ الوصول"}
                    </TableHead>
                    <TableHead className="font-tajawal">
                      {isEnglish ? "Check-out" : "تاريخ المغادرة"}
                    </TableHead>
                    <TableHead className="font-tajawal">
                      {isEnglish ? "Guests" : "الضيوف"}
                    </TableHead>
                    <TableHead className="font-tajawal">
                      {isEnglish ? "Price" : "السعر"}
                    </TableHead>
                    <TableHead className="font-tajawal">
                      {isEnglish ? "Contact" : "معلومات الاتصال"}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell className="font-tajawal">
                        {booking.full_name}
                      </TableCell>
                      <TableCell className="font-tajawal">
                        {booking.destination || "-"}
                      </TableCell>
                      <TableCell className="font-tajawal">
                        {booking.hotel}
                      </TableCell>
                      <TableCell className="font-tajawal">
                        {formatDate(booking.check_in_date)}
                      </TableCell>
                      <TableCell className="font-tajawal">
                        {formatDate(booking.check_out_date)}
                      </TableCell>
                      <TableCell className="font-tajawal">
                        {booking.guests}
                      </TableCell>
                      <TableCell className="font-tajawal">
                        {booking.price} {isEnglish ? "SAR" : "ريال"}
                      </TableCell>
                      <TableCell className="font-tajawal">
                        <div className="text-sm">
                          <div>{booking.email}</div>
                          <div>{booking.phone}</div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </Card>
      </div>
    </Layout>
  );
};

export default AdminBookings;
