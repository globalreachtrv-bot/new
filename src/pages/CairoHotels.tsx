
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { cairoHotelsContent } from "@/data/cairoHotelsContent";
import { getSharmResorts } from "@/data/cairo/sharmElSheikhResorts";
import { getNorthCoastHotels } from "@/data/cairo/northCoastHotels";
import { PageBanner } from "@/components/cairo/PageBanner";
import { HotelSection } from "@/components/cairo/HotelSection";
import { BookingFormSection } from "@/components/cairo/BookingFormSection";
import { CairoHotelCard } from "@/components/hotels/CairoHotelCard";

const CairoHotels = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | null>(null);

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = cairoHotelsContent[currentLang];
  
  // Get hotel data
  const sharmResorts = getSharmResorts(isEnglish);
  const northCoastHotels = getNorthCoastHotels(isEnglish);

  const handleBookNow = (hotel: { title: string; price: string }) => {
    setSelectedHotel(hotel);
    
    // Scroll to booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <PageBanner 
        title={text.title}
        subtitle={text.subtitle}
        imageUrl="/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
      />

      <main className="container mx-auto px-4 py-16">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-10 font-tajawal">
            {isEnglish ? "Cairo Luxury Hotels" : "فنادق القاهرة الفاخرة"}
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {text.hotels.map((hotel, index) => (
              <CairoHotelCard
                key={index}
                {...hotel}
                onBookNow={handleBookNow}
                bookNowText={text.bookNow}
                index={index}
              />
            ))}
          </div>
        </motion.div>
        
        {/* Sharm El Sheikh Resorts Section */}
        <HotelSection 
          title={isEnglish ? "Sharm El Sheikh Resorts" : "منتجعات شرم الشيخ"}
          hotels={sharmResorts}
          bookNowText={text.bookNow}
          onBookNow={handleBookNow}
          startIndex={text.hotels.length}
        />

        {/* North Coast Hotels Section */}
        <HotelSection 
          title={isEnglish ? "North Coast Hotels" : "فنادق الساحل الشمالي"}
          hotels={northCoastHotels}
          bookNowText={text.bookNow}
          onBookNow={handleBookNow}
          startIndex={text.hotels.length + sharmResorts.length}
        />

        <BookingFormSection 
          selectedHotel={selectedHotel}
          title={isEnglish ? "Book Your 5 Days Stay" : "احجز إقامتك ٥ أيام"}
        />
      </main>
    </div>
  );
};

export default CairoHotels;
