
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Booking } from "./types";

interface BookingsTableProps {
  bookings: Booking[];
  text: {
    form: {
      name: string;
      pickupAirport: string;
      returnAirport: string;
      pickupDate: string;
      returnDate: string;
      passengers: string;
      mobile: string;
      email: string;
    };
  };
  isEnglish: boolean;
}

export const BookingsTable = ({ bookings, text, isEnglish }: BookingsTableProps) => {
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
                <TableHead className="font-tajawal">{text.form.name}</TableHead>
                <TableHead className="font-tajawal">{text.form.pickupAirport}</TableHead>
                <TableHead className="font-tajawal">{text.form.returnAirport}</TableHead>
                <TableHead className="font-tajawal">{text.form.pickupDate}</TableHead>
                <TableHead className="font-tajawal">{text.form.returnDate}</TableHead>
                <TableHead className="font-tajawal">{text.form.passengers}</TableHead>
                <TableHead className="font-tajawal">{text.form.mobile}</TableHead>
                <TableHead className="font-tajawal">{text.form.email}</TableHead>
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
