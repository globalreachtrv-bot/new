
import { motion } from "framer-motion";
import { CairoHotelBookingForm } from "@/components/cairo/CairoHotelBookingForm";

interface BookingFormSectionProps {
  selectedHotel: { title: string; price: string } | null;
  title: string;
}

export const BookingFormSection = ({ 
  selectedHotel, 
  title 
}: BookingFormSectionProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md"
      id="booking-form"
    >
      <h2 className="text-3xl font-bold text-center mb-8 font-tajawal">
        {title}
      </h2>
      <CairoHotelBookingForm selectedHotel={selectedHotel} />
    </motion.div>
  );
};
