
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
      title: isEnglish ? "Hilton Bali Resort" : "منتجع هيلتون بالي",
      stars: 5,
      description: isEnglish 
        ? "9 Nights\nArrival and departure included\nOverwater villa\nBreakfast for two included\nComplete honeymoon program" 
        : "9 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل الافطار لشخصين\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/df7f90b3-6970-4eb8-b187-144cc2e4ffd5.png"],
      price: "5614"
    },
    {
      title: isEnglish ? "Inaya Putri Bali Resort" : "منتجع إنايا بوتري بالي",
      stars: 5,
      description: isEnglish 
        ? "9 Nights\nArrival and departure included\nOverwater villa\nBreakfast for two included\nComplete honeymoon program" 
        : "9 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل الافطار لشخصين\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/164ce71a-576c-47e7-a001-64dfaf9cbbd1.png"],
      price: "7560"
    },
    {
      title: isEnglish ? "The Westin Nusa Dua Bali Resort" : "منتجع ذا ويستن نوسا دوا بالي",
      stars: 5,
      description: isEnglish 
        ? "9 Nights\nArrival and departure included\nOverwater villa\nBreakfast for two included\nComplete honeymoon program" 
        : "9 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل الافطار لشخصين\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/88220613-a6a9-416a-ab88-64b97d84282c.png"],
      price: "7293"
    },
    {
      title: isEnglish ? "The Seminyak Beach Resort & Spa" : "منتجع وسبا ذا سيمينياك بيتش",
      stars: 5,
      description: isEnglish 
        ? "9 Nights\nArrival and departure included\nOverwater villa\nBreakfast for two included\nComplete honeymoon program" 
        : "9 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل الافطار لشخصين\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/151694bc-05b8-41ed-81e3-8605eb262c78.png"],
      price: "10257"
    },
    {
      title: isEnglish ? "Dwaraka Royal Villas" : "دواراكا الفيلات الملكية",
      stars: 5,
      description: isEnglish 
        ? "Family-friendly\n9 Nights\nArrival and departure included\nOverwater villa\nBreakfast for two included\nComplete honeymoon program" 
        : "عائلي\n9 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل الافطار لشخصين\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/b3aeabb0-479c-4be5-bf83-cdea744f3152.png"],
      price: "11725"
    },
    {
      title: isEnglish ? "Kajane Mua" : "كاجاني موا",
      stars: 5,
      description: isEnglish 
        ? "Family-friendly\n9 Nights\nArrival and departure included\nOverwater villa\nBreakfast for two included\nComplete honeymoon program" 
        : "عائلي\n9 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل الافطار لشخصين\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/594926a6-6cef-49b4-bc0a-cf5d9b4b3019.png"],
      price: "8500"
    },
    {
      title: isEnglish ? "Dwaraka Royal Villas (Premium)" : "دواراكا الفيلات الملكية (بريميوم)",
      stars: 5,
      description: isEnglish 
        ? "Family-friendly\n9 Nights\nArrival and departure included\nOverwater villa\nBreakfast for two included\nComplete honeymoon program" 
        : "عائلي\n9 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل الافطار لشخصين\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/b3aeabb0-479c-4be5-bf83-cdea744f3152.png"],
      price: "9000"
    },
    {
      title: isEnglish ? "Maya Ubud Resort & Spa" : "منتجع وسبا مايا أوبود",
      stars: 5,
      description: isEnglish 
        ? "Family-friendly\n9 Nights\nArrival and departure included\nOverwater villa\nBreakfast for two included\nComplete honeymoon program" 
        : "عائلي\n9 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل الافطار لشخصين\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/0eba50c3-24f0-4416-94b9-d2f2b6678dd3.png"],
      price: "9500"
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
