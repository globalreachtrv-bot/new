
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell
} from "@/components/ui/table";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

interface Booking {
  name: string;
  people: string;
  date: string;
  mobile: string;
  email: string;
}

interface BookingsTableProps {
  bookings: Booking[];
  formLabels: {
    name: string;
    people: string;
    date: string;
    mobile: string;
    email: string;
  };
}

export const BookingsTable = ({ bookings, formLabels }: BookingsTableProps) => {
  if (bookings.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-16"
    >
      <Card className="p-8 bg-white/5 backdrop-blur-lg border border-white/10">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-white font-semibold font-tajawal">{formLabels.name}</TableHead>
                <TableHead className="text-white font-semibold font-tajawal">{formLabels.people}</TableHead>
                <TableHead className="text-white font-semibold font-tajawal">{formLabels.date}</TableHead>
                <TableHead className="text-white font-semibold font-tajawal">{formLabels.mobile}</TableHead>
                <TableHead className="text-white font-semibold font-tajawal">{formLabels.email}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking, index) => (
                <TableRow key={index} className="hover:bg-white/5 transition-colors">
                  <TableCell className="text-gray-300 font-tajawal">{booking.name}</TableCell>
                  <TableCell className="text-gray-300 font-tajawal">{booking.people}</TableCell>
                  <TableCell className="text-gray-300 font-tajawal">{booking.date}</TableCell>
                  <TableCell className="text-gray-300 font-tajawal">{booking.mobile}</TableCell>
                  <TableCell className="text-gray-300 font-tajawal">{booking.email}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </motion.div>
  );
};
