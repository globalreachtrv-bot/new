
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { SeychellesBookingForm } from "@/components/seychelles/SeychellesBookingForm";

const SeychellesMagic = () => {
  const { isEnglish } = useContext(LanguageContext);

  const hotels = [
    {
      title: isEnglish ? "Four Seasons Resort Seychelles" : "فور سيزونز ريزورت سيشل",
      stars: 5,
      description: isEnglish 
        ? "7 Nights\nArrival and departure included\nPrivate villa with pool\nAll meals included\nComplete honeymoon program" 
        : "7 ليالي\nشامل الاستقبال والتوديع\nفيلا خاصة مع مسبح\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/506cc06c-e816-4c16-92c4-b5b76af8135e.png"],
      price: "15000"
    },
    {
      title: isEnglish ? "Six Senses Zil Pasyon" : "سيكس سينسز زيل باسيون",
      stars: 5,
      description: isEnglish 
        ? "7 Nights\nArrival and departure included\nOcean view villa\nAll meals included\nComplete honeymoon program" 
        : "7 ليالي\nشامل الاستقبال والتوديع\nفيلا تطل على المحيط\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/9f6bca0e-1f06-440f-bdb4-6c96af346d0b.png"],
      price: "17500"
    },
    {
      title: isEnglish ? "Banyan Tree Seychelles" : "بانيان تري سيشل",
      stars: 5,
      description: isEnglish 
        ? "7 Nights\nArrival and departure included\nColonial villa\nAll meals included\nComplete honeymoon program" 
        : "7 ليالي\nشامل الاستقبال والتوديع\nفيلا على الطراز الاستعماري\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/40f4f7bb-8b61-4726-b9a2-c754d617f8ba.png"],
      price: "18000"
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
            <SeychellesBookingForm />
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default SeychellesMagic;
