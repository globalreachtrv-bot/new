
import { motion } from "framer-motion";
import { MoscowHotelBookingForm } from "../MoscowHotelBookingForm";

interface MoscowBookingSectionProps {
  selectedHotel: { title: string; price: string } | null;
  isEnglish: boolean;
}

export const MoscowBookingSection = ({ 
  selectedHotel, 
  isEnglish 
}: MoscowBookingSectionProps) => {
  const sectionVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  };

  return (
    <motion.div 
      className="max-w-3xl mx-auto mt-16"
      variants={sectionVariants}
    >
      <h2 className="text-3xl font-bold text-center mb-8 font-tajawal">
        {isEnglish ? "Book Your Stay" : "احجز إقامتك"}
      </h2>
      <MoscowHotelBookingForm selectedHotel={selectedHotel} />
    </motion.div>
  );
};
