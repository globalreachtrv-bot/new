
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { motion } from "framer-motion";

interface FormLabels {
  name: string;
  people: string;
  date: string;
  mobile: string;
  email: string;
}

interface BookingsTableProps {
  bookings: any[];
  formLabels: FormLabels;
}

export const BookingsTable = ({ bookings, formLabels }: BookingsTableProps) => {
  const { isEnglish } = useContext(LanguageContext);
  
  if (bookings.length === 0) {
    return null;
  }

  // Animation variants
  const tableVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <motion.div 
      className="mt-12"
      initial="hidden"
      animate="visible"
      variants={tableVariants}
    >
      <Card className="bg-white/10 backdrop-blur-lg border border-white/10 shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl text-white font-tajawal">
            {isEnglish ? "Your Bookings" : "حجوزاتك"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md overflow-hidden">
            <Table>
              <TableHeader className="bg-black/20">
                <TableRow>
                  {Object.values(formLabels).map((label, index) => (
                    <TableHead key={index} className="text-white font-medium font-tajawal h-10">
                      {label}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.map((booking, bookingIndex) => (
                  <TableRow key={bookingIndex} className="border-b border-white/10">
                    {Object.keys(formLabels).map((key, cellIndex) => (
                      <TableCell key={cellIndex} className="text-white/90 font-tajawal py-3">
                        {booking[key]}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
