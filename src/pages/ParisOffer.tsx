
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { ParisHotelCard } from "@/components/hotels/ParisHotelCard";
import { ParisHotelBookingForm } from "@/components/paris/ParisHotelBookingForm";

const ParisOffer = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | null>(null);

  const hotels = [
    {
      title: isEnglish ? "Warwick Paris Hotel" : "فندق وارويك باريس",
      stars: 5,
      description: isEnglish 
        ? "Experience luxury and elegance in the heart of Paris - Champs-Elysées" 
        : "استمتع بالفخامة والأناقة في قلب باريس - الشانزليزيه",
      images: ["/lovable-uploads/4e7942ac-5065-4881-b956-5efbc6888516.png"]
    },
    {
      title: isEnglish ? "Grand Hotel Champs-Élysées Paris" : "جراند أوتيل شانز إليزيه باريس",
      stars: 5,
      description: isEnglish 
        ? "Modern comfort meets Parisian charm" 
        : "الراحة العصرية تلتقي مع سحر باريس",
      images: ["/lovable-uploads/2c8f36e4-336d-4fe1-9671-0a1a3a5e3649.png"]
    },
    {
      title: isEnglish ? "Maison Albar Hotels Le Champs-Élysées" : "ميزون ألبار أوتيلز لو شانز إليزيه",
      stars: 5,
      description: isEnglish 
        ? "Unparalleled luxury in a historic setting" 
        : "رفاهية لا مثيل لها في موقع تاريخي",
      images: ["/lovable-uploads/9ae963bc-9450-457f-883b-2bd6d4316b48.png"]
    },
    {
      title: isEnglish ? "Sofitel Paris Baltimore Tour Eiffel" : "سوفيتيل باريس بالتيمور تور إيفل",
      stars: 5,
      description: isEnglish 
        ? "Asian hospitality meets French art de vivre" 
        : "الضيافة الآسيوية تلتقي مع فن الحياة الفرنسي",
      images: ["/lovable-uploads/ebb54ae2-f4ec-4d4f-adc0-131225c87cbe.png"]
    },
    {
      title: isEnglish ? "Hotel Royal Saint Michel" : "فندق رويال سانت ميشيل",
      stars: 5,
      description: isEnglish 
        ? "Elegant boutique hotel in the heart of the Latin Quarter" 
        : "فندق بوتيك أنيق في قلب الحي اللاتيني",
      images: ["/lovable-uploads/6e18dabb-1687-497a-bcdb-cce8e4f7a140.png"]
    },
    {
      title: isEnglish ? "Hotel Dame des Arts" : "فندق دام ديس آرتس",
      stars: 5,
      description: isEnglish 
        ? "Contemporary luxury with panoramic rooftop views of Paris" 
        : "فخامة معاصرة مع إطلالات بانورامية من السطح على باريس",
      images: ["/lovable-uploads/0e33c37e-10fd-4fba-81d2-79066fa72d08.png"]
    },
    {
      title: isEnglish ? "Hotel Elysee Secret" : "فندق إيليزي سيكريت",
      stars: 5,
      description: isEnglish 
        ? "Intimate boutique hotel steps away from Champs-Élysées" 
        : "فندق بوتيك حميمي على بعد خطوات من الشانز إليزيه",
      images: ["/lovable-uploads/a1d3df5a-3224-464e-ba8f-54fb31b617b7.png"]
    },
    {
      title: isEnglish ? "NH Paris Champs-Élysées Hotel" : "فندق إن إتش باريس شانز إليزيه",
      stars: 5,
      description: isEnglish 
        ? "Modern comfort in the prestigious 8th arrondissement" 
        : "راحة عصرية في الدائرة الثامنة المرموقة",
      images: ["/lovable-uploads/b76534f9-d157-4c57-a036-d419f590d711.png"]
    }
  ];

  const handleBookNow = (hotel: { title: string; price: string }) => {
    setSelectedHotel(hotel);
  };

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
              onBookNow={handleBookNow}
            />
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 font-tajawal">
            {isEnglish ? "Book Your 5 Nights Stay" : "احجز إقامتك 5 ليالي"}
          </h2>
          <ParisHotelBookingForm selectedHotel={selectedHotel} />
        </div>
      </main>
    </div>
  );
};

export default ParisOffer;
