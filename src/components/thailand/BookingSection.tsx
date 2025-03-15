
import { motion } from "framer-motion";
import { BookingSectionProps } from "./booking-form/types";
import { FormContainer } from "./booking-form/FormContainer";

export const BookingSection = ({ isEnglish, bookings, onSubmit, formLabels, selectedHotel }: BookingSectionProps) => {
  return (
    <motion.div 
      className="booking-form-section max-w-4xl mx-auto bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-2xl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-3">
          {isEnglish ? "Book Your Trip" : "نموذج الحجز"}
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-[#33C3F0] mx-auto rounded-full"></div>
      </div>
      
      <FormContainer 
        isEnglish={isEnglish} 
        onSubmit={onSubmit} 
        formLabels={formLabels}
        selectedHotel={selectedHotel}
      />
    </motion.div>
  );
};
