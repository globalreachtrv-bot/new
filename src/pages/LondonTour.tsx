
import { Navbar } from "@/components/Navbar";
import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../App";
import { LondonHotelBookingForm } from "@/components/london/LondonHotelBookingForm";
import { LondonHotelCard } from "@/components/london/LondonHotelCard";
import { hotels, hotelsAr } from "@/components/london/booking-form/types";

const LondonTour = () => {
  const { isEnglish } = useContext(LanguageContext);

  const displayHotels = isEnglish 
    ? [
        {
          title: "The Royal Garden Hotel",
          description: "Experience luxury and elegance in the heart of London",
          image: "/lovable-uploads/44acd96b-913a-4691-a346-47b6d1335c43.png",
          price: "7963",
          stars: 5
        },
        {
          title: "The Cumberland London",
          description: "Iconic luxury hotel with unparalleled service",
          image: "/lovable-uploads/114ccd3c-9609-465a-81da-62bc830b0b67.png",
          price: "7963",
          stars: 5
        },
        {
          title: "DoubleTree by Hilton London Marble Arch",
          description: "Art Deco glamour in Mayfair",
          image: "/lovable-uploads/5541304b-644f-4803-9f63-05d3a01fc49a.png",
          price: "6817",
          stars: 5
        },
        {
          title: "The Mandeville Hotel",
          description: "Luxury by the royal parks of London",
          image: "/lovable-uploads/fb837b05-6fdc-4802-a754-ff71b467d337.png",
          price: "7518",
          stars: 5
        }
      ]
    : [
        {
          title: "فندق رويال جاردن",
          description: "استمتع بالفخامة والأناقة في قلب لندن",
          image: "/lovable-uploads/44acd96b-913a-4691-a346-47b6d1335c43.png",
          price: "7963",
          stars: 5
        },
        {
          title: "فندق كمبرلاند لندن",
          description: "فندق فاخر مميز مع خدمة لا مثيل لها",
          image: "/lovable-uploads/114ccd3c-9609-465a-81da-62bc830b0b67.png",
          price: "7963",
          stars: 5
        },
        {
          title: "دبلتري باي هيلتون لندن ماربل آرتش",
          description: "فخامة الآرت ديكو في مايفير",
          image: "/lovable-uploads/5541304b-644f-4803-9f63-05d3a01fc49a.png",
          price: "6817",
          stars: 5
        },
        {
          title: "فندق ذا ماندفيل أوتيل",
          description: "فخامة بجوار الحدائق الملكية في لندن",
          image: "/lovable-uploads/fb837b05-6fdc-4802-a754-ff71b467d337.png",
          price: "7518",
          stars: 5
        }
      ];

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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto mb-12">
          {displayHotels.map((hotel, index) => (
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
