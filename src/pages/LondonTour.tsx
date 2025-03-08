
import { Navbar } from "@/components/Navbar";
import { useContext, useState } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../App";
import { LondonHotelBookingForm } from "@/components/london/LondonHotelBookingForm";
import { LondonHotelCard } from "@/components/london/LondonHotelCard";
import { londonHotelsEn, londonHotelsAr, LondonHotel } from "@/data/london";

const LondonTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | undefined>(undefined);
  const displayHotels: LondonHotel[] = isEnglish ? londonHotelsEn : londonHotelsAr;

  const handleBookNow = (hotel: { title: string; price: string }) => {
    setSelectedHotel(hotel);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[400px] relative overflow-hidden">
        <img 
          src="/lovable-uploads/7d5957b5-05ba-46fe-abbd-896dafa33e82.png"
          alt="London Hotels Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "Luxury Hotels in London" : "فنادق فاخرة في لندن"}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-tajawal">
              {isEnglish ? "Experience the magic of London" : "عش سحر لندن"}
            </p>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto mb-12">
          {displayHotels.map((hotel, index) => (
            <LondonHotelCard
              key={index}
              {...hotel}
              index={index}
              onBookNow={handleBookNow}
            />
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 font-tajawal">
            {isEnglish ? "Book Your Stay" : "احجز إقامتك"}
          </h2>
          <LondonHotelBookingForm selectedHotel={selectedHotel} />
        </div>
      </main>
    </div>
  );
};

export default LondonTour;
