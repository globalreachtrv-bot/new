
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { motion } from "framer-motion";
import { BaliBookingForm } from "@/components/bali/BaliBookingForm";
import { Star } from "lucide-react";

const BaliMagic = () => {
  const { isEnglish } = useContext(LanguageContext);

  const hotels = [
    {
      title: isEnglish ? "Four Seasons Resort Bali at Jimbaran Bay" : "فور سيزونز ريزورت بالي في خليج جيمباران",
      stars: 5,
      description: isEnglish 
        ? "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program" 
        : "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png"],
      price: "5000"
    },
    {
      title: isEnglish ? "The Ritz-Carlton Bali, Nusa Dua" : "ريتز كارلتون بالي، نوسا دوا",
      stars: 5,
      description: isEnglish 
        ? "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program" 
        : "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png"],
      price: "7560"
    },
    {
      title: isEnglish ? "Mandapa, a Ritz-Carlton Reserve" : "ماندابا، ريتز كارلتون ريزيرف",
      stars: 5,
      description: isEnglish 
        ? "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program" 
        : "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png"],
      price: "8000"
    },
    {
      title: isEnglish ? "Amankila Luxury Resort" : "أمانكيلا المنتجع الفاخر",
      stars: 5,
      description: isEnglish 
        ? "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program" 
        : "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/e52fd395-0a47-46cb-bf81-9c2d1234512c.png"],
      price: "9000"
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src={hotels[0].images[0]}
          alt="Bali Hotels Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "Bali Magic: 10 Days of Relaxation" : "سحر بالي: 10 أيام من الاسترخاء"}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {isEnglish 
                ? "Luxury Accommodation in prestigious resorts" 
                : "إقامة فاخرة في منتجعات مرموقة"}
            </p>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto mb-12">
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
            <BaliBookingForm />
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default BaliMagic;
