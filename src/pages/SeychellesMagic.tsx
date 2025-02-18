
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { motion } from "framer-motion";

const SeychellesMagic = () => {
  const { isEnglish } = useContext(LanguageContext);

  const hotels = [
    {
      title: isEnglish ? "Four Seasons Resort Seychelles" : "فور سيزونز ريزورت سيشل",
      stars: 5,
      description: isEnglish 
        ? "4 Nights\nArrival and departure included\nPrivate villa with pool\nAll meals included\nComplete honeymoon program" 
        : "4 ليالي\nشامل الاستقبال والتوديع\nفيلا خاصة مع مسبح\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/506cc06c-e816-4c16-92c4-b5b76af8135e.png"],
    },
    {
      title: isEnglish ? "Six Senses Zil Pasyon" : "سيكس سينسز زيل باسيون",
      stars: 5,
      description: isEnglish 
        ? "4 Nights\nArrival and departure included\nOcean view villa\nAll meals included\nComplete honeymoon program" 
        : "4 ليالي\nشامل الاستقبال والتوديع\nفيلا تطل على المحيط\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/9f6bca0e-1f06-440f-bdb4-6c96af346d0b.png"],
    },
    {
      title: isEnglish ? "Banyan Tree Seychelles" : "بانيان تري سيشل",
      stars: 5,
      description: isEnglish 
        ? "4 Nights\nArrival and departure included\nColonial villa\nAll meals included\nComplete honeymoon program" 
        : "4 ليالي\nشامل الاستقبال والتوديع\nفيلا على الطراز الاستعماري\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/40f4f7bb-8b61-4726-b9a2-c754d617f8ba.png"],
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src={hotels[0].images[0]}
          alt="Seychelles Hotels Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "Seychelles Wonder: 8 Days" : "روعة السيشل: 8 أيام"}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {isEnglish 
                ? "Dream archipelago in the Indian Ocean" 
                : "أرخبيل الأحلام في المحيط الهندي"}
            </p>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto">
          {hotels.map((hotel, index) => (
            <HotelCard
              key={index}
              title={hotel.title}
              stars={hotel.stars}
              description={hotel.description}
              images={hotel.images}
              index={index}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default SeychellesMagic;
