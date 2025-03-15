import { useContext } from "react";
import { LanguageContext } from "../../../context/LanguageContext";
import { SingaporeBookingForm } from "@/components/singapore/SingaporeBookingForm";
import { motion } from "framer-motion";

interface Package {
  title: string;
  description: string;
  price: string;
  image: string;
}

interface BookingSectionProps {
  selectedPackage: Package | null;
}

export const BookingSection = ({ selectedPackage }: BookingSectionProps) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <motion.div 
      id="booking-form" 
      className="max-w-4xl mx-auto mt-12 scroll-mt-20 bg-white p-8 rounded-2xl shadow-xl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-tajawal mb-6 text-center">
        {isEnglish ? "Book Your Singapore Adventure" : "احجز مغامرتك في سنغافورة"}
      </h2>
      <div className="w-16 h-1 bg-gradient-to-r from-[#33C3F0] to-[#6366F1] mx-auto mb-8 rounded-full"></div>
      <SingaporeBookingForm selectedPackage={selectedPackage} />
    </motion.div>
  );
};
