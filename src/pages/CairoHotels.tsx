
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { CairoHotelCard } from "@/components/hotels/CairoHotelCard";
import { useNavigate } from "react-router-dom";
import { cairoHotelsContent } from "@/data/cairoHotelsContent";
import { HotelBookingForm } from "@/components/hotels/HotelBookingForm";

const CairoHotels = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = cairoHotelsContent[currentLang];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src="/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
          alt="Cairo Hotels Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {text.title}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {text.subtitle}
            </p>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto mb-12">
          {text.hotels.map((hotel, index) => (
            <CairoHotelCard
              key={index}
              {...hotel}
              onBookNow={() => navigate('/contact')}
              bookNowText={text.bookNow}
              index={index}
            />
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 font-tajawal">
            {isEnglish ? "Book Your Stay" : "احجز إقامتك"}
          </h2>
          <HotelBookingForm />
        </div>
      </main>
    </div>
  );
};

export default CairoHotels;
