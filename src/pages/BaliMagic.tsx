
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { BaliBookingForm } from "@/components/bali/BaliBookingForm";
import { Star, Calendar, BedDouble, Coffee, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";

const BaliMagic = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedResort, setSelectedResort] = useState<{ title: string; price: string } | null>(null);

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
      title: isEnglish ? "Kayumanis Ubud Resort" : "منتجع كايون أوبود",
      stars: 5,
      description: isEnglish 
        ? "Family-friendly\n9 Nights\nArrival and departure included\nOverwater villa\nBreakfast for two included\nComplete honeymoon program" 
        : "عائلي\n9 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل الافطار لشخصين\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/d3017742-e9cb-4f03-afd0-020f623a04d4.png"],
      price: "9385"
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
      title: isEnglish ? "Pita Maha Resort & Spa" : "منتجع وسبا بيتا مها",
      stars: 5,
      description: isEnglish 
        ? "Family-friendly\n9 Nights\nArrival and departure included\nOverwater villa\nBreakfast for two included\nComplete honeymoon program" 
        : "عائلي\n9 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل الافطار لشخصين\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/0e320fd9-dd52-4fb3-abe6-952e759e01e1.png"],
      price: "6677"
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

  const handleBookNow = (hotel: { title: string; price: string }) => {
    setSelectedResort(hotel);
    
    // Scroll to booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {hotels.map((hotel, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col"
              whileHover={{ y: -5 }}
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
                
                <div className="space-y-1.5 mb-3">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-3 h-3" />
                    <span className="text-xs font-tajawal">
                      {isEnglish ? "9 Nights" : "٩ ليالي"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <BedDouble className="w-3 h-3" />
                    <span className="text-xs font-tajawal">
                      {isEnglish ? "Luxury Room" : "غرفة فاخرة"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Coffee className="w-3 h-3" />
                    <span className="text-xs font-tajawal">
                      {isEnglish ? "Breakfast Included" : "إفطار مجاني"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Receipt className="w-3 h-3" />
                    <span className="text-xs font-tajawal">
                      {isEnglish ? "Tax Included" : "شامل الضريبة"}
                    </span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 font-tajawal whitespace-pre-line leading-relaxed flex-grow mt-1">
                  {hotel.description}
                </p>
                
                <div className="mt-auto pt-4 flex items-center justify-between">
                  <p className="text-[#ea384c] font-bold font-tajawal text-xl">
                    {hotel.price} {isEnglish ? "SAR" : "ريال"}
                  </p>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button 
                      onClick={() => handleBookNow({ title: hotel.title, price: hotel.price })}
                      variant="outline" 
                      size="sm" 
                      className="font-tajawal bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent hover:from-purple-600 hover:to-pink-600 hover:text-white"
                    >
                      {isEnglish ? "Book Now" : "احجز الآن"}
                    </Button>
                  </motion.div>
                </div>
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
            <h2 className="text-2xl font-bold font-tajawal text-center mb-6 text-gray-800">
              {isEnglish ? "Book Your Bali Experience" : "احجز تجربتك في بالي"}
            </h2>
            <BaliBookingForm selectedResort={selectedResort} />
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default BaliMagic;
