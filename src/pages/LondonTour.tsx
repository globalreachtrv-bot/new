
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
        },
        {
          title: "Radisson Blu Edwardian Bond Street, London",
          description: "Contemporary luxury in the heart of Mayfair",
          image: "/lovable-uploads/aee5b3a3-0917-4cd7-a1fc-67c2e225c556.png",
          price: "6813",
          stars: 5
        },
        {
          title: "The Franklin London - Starhotels Collezione",
          description: "Elegant boutique hotel in Knightsbridge",
          image: "/lovable-uploads/95472127-29a4-4561-97bd-2b160d70a083.png",
          price: "8612",
          stars: 5
        },
        {
          title: "The Gore London - Starhotels Collezione",
          description: "Historic charm near Royal Albert Hall",
          image: "/lovable-uploads/73247845-519c-431d-be29-ff0e33c302ef.png",
          price: "6697",
          stars: 5
        },
        {
          title: "Sanderson London",
          description: "Contemporary design hotel in trendy Fitzrovia",
          image: "/lovable-uploads/32862693-2dfe-4a52-9d07-6dea6c30f24d.png",
          price: "8837",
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
        },
        {
          title: "فندق راديسون بلو إدوارديان بوند ستريت، لندن",
          description: "فخامة معاصرة في قلب مايفير",
          image: "/lovable-uploads/aee5b3a3-0917-4cd7-a1fc-67c2e225c556.png",
          price: "6813",
          stars: 5
        },
        {
          title: "فندق فرانكلين لندن - ستارهوتيلز كوليزيوني",
          description: "فندق بوتيك أنيق في نايتسبريدج",
          image: "/lovable-uploads/95472127-29a4-4561-97bd-2b160d70a083.png",
          price: "8612",
          stars: 5
        },
        {
          title: "فندق ذا غور لندن – ستارهوتيلز كوليزيوني",
          description: "سحر تاريخي بالقرب من قاعة ألبرت الملكية",
          image: "/lovable-uploads/73247845-519c-431d-be29-ff0e33c302ef.png",
          price: "6697",
          stars: 5
        },
        {
          title: "فندق ساندرسون لندن",
          description: "فندق تصميم معاصر في منطقة فيتزروفيا العصرية",
          image: "/lovable-uploads/32862693-2dfe-4a52-9d07-6dea6c30f24d.png",
          price: "8837",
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
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto mb-12">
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
