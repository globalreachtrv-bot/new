
import { useState } from "react";
import { MoscowHotelsGrid } from "../MoscowHotelsGrid";
import { motion } from "framer-motion";

interface MoscowOffersListProps {
  hotels: Array<{
    title: string;
    stars: number;
    description: string;
    image: string;
    price?: string;
  }>;
  isEnglish: boolean;
  onHotelSelect: (hotel: { title: string; price: string }) => void;
}

export const MoscowOffersList = ({ 
  hotels, 
  isEnglish, 
  onHotelSelect 
}: MoscowOffersListProps) => {
  const sectionVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  };

  return (
    <motion.div variants={sectionVariants}>
      <MoscowHotelsGrid hotels={hotels} onHotelSelect={onHotelSelect} />
    </motion.div>
  );
};
