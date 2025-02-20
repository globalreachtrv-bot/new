
import { Navbar } from "@/components/Navbar";
import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../App";
import { LondonHotelBookingForm } from "@/components/london/LondonHotelBookingForm";
import { LondonHotelCard } from "@/components/london/LondonHotelCard";

const LondonTour = () => {
  const { isEnglish } = useContext(LanguageContext);

  const hotels = [
    {
      title: isEnglish ? "The Savoy" : "ذا سافوي",
      description: isEnglish 
        ? "Experience luxury and elegance in the heart of London"
        : "استمتع بالفخامة والأناقة في قلب لندن",
      image: "/lovable-uploads/54cd758a-9fe8-4d1f-b2ff-11679f61fc83.png",
      price: "2,500",
      rating: 5
    },
    {
      title: isEnglish ? "The Ritz London" : "ذا ريتز لندن",
      description: isEnglish 
        ? "Iconic luxury hotel with unparalleled service"
        : "فندق فاخر مميز مع خدمة لا مثيل لها",
      image: "/lovable-uploads/54cd758a-9fe8-4d1f-b2ff-11679f61fc83.png",
      price: "3,000",
      rating: 5
    },
    {
      title: isEnglish ? "Claridge's" : "كلاريدجز",
      description: isEnglish 
        ? "Art Deco glamour in Mayfair"
        : "فخامة الآرت ديكو في مايفير",
      image: "/lovable-uploads/54cd758a-9fe8-4d1f-b2ff-11679f61fc83.png",
      price: "2,800",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[400px] relative overflow-hidden">
        <img 
          src="/lovable-uploads/54cd758a-9fe8-4d1f-b2ff-11679f61fc83.png"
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto mb-12">
          {hotels.map((hotel, index) => (
            <LondonHotelCard
              key={index}
              {...hotel}
              index={index}
            />
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 font-tajawal">
            {isEnglish ? "Book Your Stay" : "احجز إقامتك"}
          </h2>
          <LondonHotelBookingForm />
        </div>
      </main>
    </div>
  );
};

export default LondonTour;
