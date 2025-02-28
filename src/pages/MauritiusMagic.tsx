
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import { MauritiusBookingForm } from "@/components/mauritius/MauritiusBookingForm";

const MauritiusMagic = () => {
  const { isEnglish } = useContext(LanguageContext);

  const hotels = [
    {
      title: isEnglish ? "The Westin Turtle Bay Resort & Spa, Mauritius" : "منتجع وسبا ويستين تورتل باي، موريشيوس",
      stars: 5,
      description: isEnglish 
        ? "6 Nights\nArrival and departure included\nDeluxe villa\nAll meals included\nComplete honeymoon program" 
        : "6 ليالي\nشامل الاستقبال والتوديع\nفيلا ديلوكس\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/9a3444c2-f6c4-4322-af4c-88f18f9c836d.png"],
      price: "13000"
    },
    {
      title: isEnglish ? "InterContinental Mauritius Resort" : "منتجع إنتركونتيننتال موريشيوس",
      stars: 5,
      description: isEnglish 
        ? "6 Nights\nArrival and departure included\nLagoon suite\nAll meals included\nComplete honeymoon program" 
        : "6 ليالي\nشامل الاستقبال والتوديع\nجناح يطل على البحيرة\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/616930b4-8c8f-4d4c-a5ba-83962c657cae.png"],
      price: "12000"
    },
    {
      title: isEnglish ? "Veranda Pointe aux Biches, Mauritius" : "فيراندا بوينت أوكس بيشيز، موريشيوس",
      stars: 5,
      description: isEnglish 
        ? "6 Nights\nArrival and departure included\nOcean suite\nAll meals included\nComplete honeymoon program" 
        : "6 ليالي\nشامل الاستقبال والتوديع\nجناح يطل على المحيط\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/c32f7916-1d6e-4ce7-bc0c-8970a76a0f2d.png"],
      price: "19200"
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto mb-12">
          {hotels.map((hotel, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="h-[200px] relative">
                <img 
                  src={hotel.images[0]}
                  alt={hotel.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 flex items-center gap-0.5 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                  {[...Array(hotel.stars)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-bold font-tajawal text-gray-900 mb-2 line-clamp-1">
                  {hotel.title}
                </h3>
                <p className="text-sm text-gray-600 font-tajawal whitespace-pre-line leading-relaxed flex-grow">
                  {hotel.description}
                </p>
                <p className="text-[#ea384c] font-bold font-tajawal text-xl mt-4">
                  {hotel.price} {isEnglish ? "SAR" : "ريال"}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <MauritiusBookingForm />
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default MauritiusMagic;
