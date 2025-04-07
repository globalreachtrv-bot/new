
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { SpainBookingForm } from "./SpainBookingForm";
import { BookingsTable } from "@/components/poland-tour/BookingsTable";
import { useContext } from "react";
import { LanguageContext } from "../../App";

interface BookingSectionProps {
  formLabels: any;
  isEnglish: boolean;
}

export const BookingSection = ({ formLabels, isEnglish }: BookingSectionProps) => {
  const [bookings, setBookings] = useState<any[]>([]);
  const { isEnglish: contextIsEnglish } = useContext(LanguageContext);

  const handleSubmit = (formData: any) => {
    setBookings([...bookings, formData]);
  };

  return (
    <>
      <div className="max-w-lg mx-auto mt-12" id="booking-form">
        <Card className="p-8 bg-white/5 backdrop-blur-lg border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-6 text-center font-tajawal">
            {isEnglish ? "Book Your Trip" : "احجز رحلتك"}
          </h3>
          <SpainBookingForm onSubmit={handleSubmit} />
        </Card>
      </div>

      <BookingsTable bookings={bookings} formLabels={formLabels} />
    </>
  );
};
