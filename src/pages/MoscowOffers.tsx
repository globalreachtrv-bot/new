
import { Navbar } from "@/components/Navbar";
import { MoscowHeader } from "@/components/moscow/MoscowHeader";
import { useContext, useState } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { motion } from "framer-motion";
import { MoscowOffersList } from "@/components/moscow/offers/MoscowOffersList";
import { MoscowBookingSection } from "@/components/moscow/offers/MoscowBookingSection";
import { getMoscowHotels } from "@/components/moscow/offers/hotelData";

const MoscowOffers = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | null>(null);

  const hotels = getMoscowHotels(isEnglish);

  const handleHotelSelect = (hotel: { title: string; price: string }) => {
    setSelectedHotel(hotel);
  };

  const pageVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { 
        duration: 0.5,
        staggerChildren: 0.2
      } 
    }
  };

  return (
    <motion.div 
      className="min-h-screen bg-gray-50"
      initial="initial"
      animate="animate"
      variants={pageVariants}
    >
      <Navbar />
      <MoscowHeader 
        title={isEnglish ? "Luxury Hotels in Moscow" : "فنادق فاخرة في موسكو"}
        description={isEnglish ? "Experience the magic of Moscow" : "عش سحر موسكو"}
      />
      <main className="container mx-auto px-4 py-12">
        <MoscowOffersList 
          hotels={hotels} 
          isEnglish={isEnglish} 
          onHotelSelect={handleHotelSelect} 
        />
        
        <MoscowBookingSection 
          selectedHotel={selectedHotel} 
          isEnglish={isEnglish} 
        />
      </main>
    </motion.div>
  );
};

export default MoscowOffers;
