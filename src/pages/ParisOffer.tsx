
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { ParisHotelCard } from "@/components/hotels/ParisHotelCard";
import { ParisHotelBookingForm } from "@/components/paris/ParisHotelBookingForm";

const ParisOffer = () => {
  const { isEnglish } = useContext(LanguageContext);

  const hotels = [
    {
      title: isEnglish ? "Royal Saint Michel Hotel" : "فندق رويال سانت ميشيل",
      stars: 5,
      description: isEnglish 
        ? "Luxury hotel in the heart of Paris with panoramic views" 
        : "فندق فاخر في قلب باريس مع إطلالات بانورامية",
      images: ["/lovable-uploads/4e7942ac-5065-4881-b956-5efbc6888516.png"]
    },
    {
      title: isEnglish ? "Dame des Arts Hotel" : "فندق دام ديس آرتس",
      stars: 5,
      description: isEnglish 
        ? "Elegant boutique hotel with artistic flair" 
        : "فندق بوتيك أنيق بلمسة فنية",
      images: ["/lovable-uploads/2c8f36e4-336d-4fe1-9671-0a1a3a5e3649.png"]
    },
    {
      title: isEnglish ? "Elysee Secret Hotel" : "فندق إيليزي سيكريت",
      stars: 5,
      description: isEnglish 
        ? "A hidden gem near the famous Champs-Élysées" 
        : "جوهرة مخفية بالقرب من جادة الشانزليزيه الشهيرة",
      images: ["/lovable-uploads/9ae963bc-9450-457f-883b-2bd6d4316b48.png"]
    },
    {
      title: isEnglish ? "NH Paris Champs-Élysées" : "فندق إن إتش باريس شانز إليزيه",
      stars: 5,
      description: isEnglish 
        ? "Modern comfort with a perfect location" 
        : "راحة عصرية مع موقع مثالي",
      images: ["/lovable-uploads/ebb54ae2-f4ec-4d4f-adc0-131225c87cbe.png"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[400px] relative overflow-hidden">
        <img 
          src="/lovable-uploads/c357a4aa-a8bf-4f89-8acd-85fb50675b29.png"
          alt="Paris Hotels Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "Luxury Hotels in Paris" : "فنادق فاخرة في باريس"}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-tajawal">
              {isEnglish ? "Experience the magic of Paris" : "عش سحر باريس"}
            </p>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto mb-12">
          {hotels.map((hotel, index) => (
            <ParisHotelCard
              key={index}
              {...hotel}
              index={index}
            />
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 font-tajawal">
            {isEnglish ? "Book Your 5 Days Stay" : "احجز إقامتك 5 أيام"}
          </h2>
          <ParisHotelBookingForm />
        </div>
      </main>
    </div>
  );
};

export default ParisOffer;
