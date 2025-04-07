
import { motion } from "framer-motion";
import { MaldivesBookingForm } from "./MaldivesBookingForm";

interface MaldivesBookingSectionProps {
  selectedResort: { title: string; price: string } | null;
}

export const MaldivesBookingSection = ({ selectedResort }: MaldivesBookingSectionProps) => {
  return (
    <div className="max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        id="booking-form" 
        className="bg-white rounded-xl shadow-lg p-8 mb-8"
      >
        <MaldivesBookingForm selectedResort={selectedResort} />
      </motion.div>
    </div>
  );
};
