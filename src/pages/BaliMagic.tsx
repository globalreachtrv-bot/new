
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { motion } from "framer-motion";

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
    },
    {
      title: isEnglish ? "The Ritz-Carlton Bali, Nusa Dua" : "ريتز كارلتون بالي، نوسا دوا",
      stars: 5,
      description: isEnglish 
        ? "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program" 
        : "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png"],
    },
    {
      title: isEnglish ? "Mandapa, a Ritz-Carlton Reserve" : "ماندابا، ريتز كارلتون ريزيرف",
      stars: 5,
      description: isEnglish 
        ? "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program" 
        : "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png"],
    },
    {
      title: isEnglish ? "Amankila Luxury Resort" : "أمانكيلا المنتجع الفاخر",
      stars: 5,
      description: isEnglish 
        ? "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program" 
        : "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/e52fd395-0a47-46cb-bf81-9c2d1234512c.png"],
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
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

export default BaliMagic;
