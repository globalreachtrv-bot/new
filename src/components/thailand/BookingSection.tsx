
import { Card } from "@/components/ui/card";
import { BookingForm } from "@/components/poland-tour/BookingForm";
import { BookingsTable } from "@/components/poland-tour/BookingsTable";

interface FormLabels {
  name: string;
  people: string;
  date: string;
  mobile: string;
  email: string;
  submit: string;
}

interface BookingSectionProps {
  formLabels: FormLabels;
  bookings: any[];
  isEnglish: boolean;
  onSubmit: (formData: any) => void;
}

export const BookingSection = ({ formLabels, bookings, isEnglish, onSubmit }: BookingSectionProps) => {
  return (
    <>
      <div className="max-w-lg mx-auto mt-12">
        <Card className="p-8 bg-white/5 backdrop-blur-lg border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-6 text-center font-tajawal">
            {isEnglish ? "Book Your Trip" : "احجز رحلتك"}
          </h3>
          <BookingForm formLabels={formLabels} onSubmit={onSubmit} />
        </Card>
      </div>

      <BookingsTable bookings={bookings} formLabels={formLabels} />
    </>
  );
};
