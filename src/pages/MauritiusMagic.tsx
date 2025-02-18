
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { motion } from "framer-motion";

const MauritiusMagic = () => {
  const { isEnglish } = useContext(LanguageContext);

  const hotels = [
    {
      title: isEnglish ? "Four Seasons Resort Mauritius at Anahita" : "فور سيزونز ريزورت موريشيوس في أناهيتا",
      stars: 5,
      description: isEnglish 
        ? "4 Nights\nArrival and departure included\nDeluxe villa\nAll meals included\nComplete honeymoon program" 
        : "4 ليالي\nشامل الاستقبال والتوديع\nفيلا ديلوكس\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/9a3444c2-f6c4-4322-af4c-88f18f9c836d.png"],
    },
    {
      title: isEnglish ? "One&Only Le Saint Géran" : "ون آند أونلي لو سان جيران",
      stars: 5,
      description: isEnglish 
        ? "4 Nights\nArrival and departure included\nLagoon suite\nAll meals included\nComplete honeymoon program" 
        : "4 ليالي\nشامل الاستقبال والتوديع\nجناح يطل على البحيرة\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/616930b4-8c8f-4d4c-a5ba-83962c657cae.png"],
    },
    {
      title: isEnglish ? "The St. Regis Mauritius Resort" : "سانت ريجيس موريشيوس ريزورت",
      stars: 5,
      description: isEnglish 
        ? "4 Nights\nArrival and departure included\nOcean suite\nAll meals included\nComplete honeymoon program" 
        : "4 ليالي\nشامل الاستقبال والتوديع\nجناح يطل على المحيط\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/c32f7916-1d6e-4ce7-bc0c-8970a76a0f2d.png"],
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src={hotels[0].images[0]}
          alt="Mauritius Hotels Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "Mauritius Magic: 7 Days of Paradise" : "سحر موريشيوس: 7 أيام من النعيم"}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {isEnglish 
                ? "Experience the world's most beautiful islands" 
                : "استمتع بأجمل جزر العالم"}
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

export default MauritiusMagic;
