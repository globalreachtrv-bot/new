
import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";

interface Booking {
  name: string;
  pickupAirport: string;
  returnAirport: string;
  pickupDate: Date;
  returnDate: Date;
  passengers: string;
  mobile: string;
  email: string;
}

interface BookingsTableProps {
  bookings: Booking[];
  tableTexts: {
    title: string;
    form: {
      name: string;
      pickupAirport: string;
      returnAirport: string;
      pickupDate: string;
      returnDate: string;
      passengers: string;
      mobile: string;
      email: string;
    }
  };
}

export const BookingsTable: React.FC<BookingsTableProps> = ({ bookings, tableTexts }) => {
  const { isEnglish } = useContext(LanguageContext);
  
  if (bookings.length === 0) return null;

  return (
    <div className="max-w-6xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-tajawal text-2xl">
            {isEnglish ? "Booking Requests" : "طلبات الحجز"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-tajawal">{tableTexts.form.name}</TableHead>
                <TableHead className="font-tajawal">{tableTexts.form.pickupAirport}</TableHead>
                <TableHead className="font-tajawal">{tableTexts.form.returnAirport}</TableHead>
                <TableHead className="font-tajawal">{tableTexts.form.pickupDate}</TableHead>
                <TableHead className="font-tajawal">{tableTexts.form.returnDate}</TableHead>
                <TableHead className="font-tajawal">{tableTexts.form.passengers}</TableHead>
                <TableHead className="font-tajawal">{tableTexts.form.mobile}</TableHead>
                <TableHead className="font-tajawal">{tableTexts.form.email}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking, index) => (
                <TableRow key={index}>
                  <TableCell className="font-tajawal">{booking.name}</TableCell>
                  <TableCell className="font-tajawal">{booking.pickupAirport}</TableCell>
                  <TableCell className="font-tajawal">{booking.returnAirport}</TableCell>
                  <TableCell className="font-tajawal">
                    {format(booking.pickupDate, "PPP", { locale: !isEnglish ? ar : undefined })}
                  </TableCell>
                  <TableCell className="font-tajawal">
                    {format(booking.returnDate, "PPP", { locale: !isEnglish ? ar : undefined })}
                  </TableCell>
                  <TableCell className="font-tajawal">{booking.passengers}</TableCell>
                  <TableCell className="font-tajawal">{booking.mobile}</TableCell>
                  <TableCell className="font-tajawal">{booking.email}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
