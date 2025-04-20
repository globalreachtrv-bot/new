
import { Navbar } from "@/components/Navbar";
import { useContext, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LanguageContext } from "../App";
import { LondonHotelBookingForm } from "@/components/london/LondonHotelBookingForm";
import { LondonHotelCard } from "@/components/london/LondonHotelCard";
import { londonHotelsEn, londonHotelsAr, LondonHotel } from "@/data/london";
import { MapPin, Calendar, Hotel, Info, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const LondonTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const displayHotels: LondonHotel[] = isEnglish ? londonHotelsEn : londonHotelsAr;
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.2]);

  const handleBookNow = (hotel: { title: string; price: string }) => {
    setSelectedHotel(hotel);
  };

  const filteredHotels = displayHotels.filter((hotel) => 
    hotel.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[500px] relative overflow-hidden">
        <img 
          src="/lovable-uploads/7d5957b5-05ba-46fe-abbd-896dafa33e82.png"
          alt="London Hotels Banner"
          className="w-full h-full object-cover"
        />
        <motion.div 
          style={{ opacity }}
          className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 flex items-center justify-center"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center px-4"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white font-tajawal mb-6">
              {isEnglish ? "Luxury Hotels in London" : "فنادق فاخرة في لندن"}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-tajawal mb-8">
              {isEnglish ? "Experience the magic of London" : "عش سحر لندن"}
            </p>
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder={isEnglish ? "Search hotels..." : "ابحث عن الفنادق..."}
                className="w-full pl-10 py-3 pr-4 rounded-full bg-white/90 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300 font-tajawal"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 -mt-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white/80 backdrop-blur-md p-5 rounded-xl shadow-lg mb-12 flex flex-wrap gap-6 justify-center"
        >
          <div className="flex items-center space-x-2 text-accent">
            <Hotel className="h-5 w-5" />
            <span className="font-tajawal">{isEnglish ? "Luxury Accommodations" : "إقامات فاخرة"}</span>
          </div>
          <div className="flex items-center space-x-2 text-accent">
            <MapPin className="h-5 w-5" />
            <span className="font-tajawal">{isEnglish ? "Prime Locations" : "مواقع متميزة"}</span>
          </div>
          <div className="flex items-center space-x-2 text-accent">
            <Calendar className="h-5 w-5" />
            <span className="font-tajawal">{isEnglish ? "Flexible Booking" : "حجز مرن"}</span>
          </div>
          <div className="flex items-center space-x-2 text-accent">
            <Info className="h-5 w-5" />
            <span className="font-tajawal">{isEnglish ? "24/7 Customer Service" : "خدمة عملاء على مدار الساعة"}</span>
          </div>
        </motion.div>
      </div>

      <main className="container mx-auto px-4 py-8">
        {filteredHotels.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-16">
            {filteredHotels.map((hotel, index) => (
              <LondonHotelCard
                key={index}
                {...hotel}
                index={index}
                onBookNow={handleBookNow}
              />
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-xl text-gray-500 font-tajawal">
              {isEnglish ? "No hotels found matching your search criteria." : "لم يتم العثور على فنادق تطابق معايير البحث الخاصة بك."}
            </p>
            <Button 
              onClick={() => setSearchTerm("")} 
              className="mt-4 bg-accent hover:bg-accent/90 font-tajawal"
            >
              {isEnglish ? "Clear Search" : "محو البحث"}
            </Button>
          </motion.div>
        )}

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-center mb-8 font-tajawal">
            {isEnglish ? "Book Your Stay" : "احجز إقامتك"}
          </h2>
          <LondonHotelBookingForm selectedHotel={selectedHotel} />
        </motion.div>
      </main>
    </div>
  );
};

export default LondonTour;
