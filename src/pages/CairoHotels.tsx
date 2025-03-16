
import { Navbar } from "@/components/Navbar";
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { cairoHotelsContent } from "@/data/cairoHotelsContent";
import { getSharmResorts } from "@/data/cairo/sharmElSheikhResorts";
import { getNorthCoastHotels } from "@/data/cairo/northCoastHotels";
import { PageBanner } from "@/components/cairo/PageBanner";
import { HotelSection } from "@/components/cairo/HotelSection";
import { BookingFormSection } from "@/components/cairo/BookingFormSection";
import { CairoHotelsSection } from "@/components/cairo/CairoHotelsSection";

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
        {/* Cairo Hotels Section */}
        <CairoHotelsSection
          title={isEnglish ? "Cairo Luxury Hotels" : "فنادق القاهرة الفاخرة"}
          hotels={text.hotels}
          filteredHotels={text.hotels}
          isFiltering={false}
          bookNowText={text.bookNow}
          onBookNow={handleBookNow}
        />
        
        {/* Sharm El Sheikh Resorts Section */}
        <HotelSection 
          title={isEnglish ? "Sharm El Sheikh Resorts" : "منتجعات شرم الشيخ"}
          hotels={sharmResorts}
          filteredHotels={sharmResorts}
          isFiltering={false}
          bookNowText={text.bookNow}
          onBookNow={handleBookNow}
          startIndex={text.hotels.length}
        />

        {/* North Coast Hotels Section */}
        <HotelSection 
          title={isEnglish ? "North Coast Hotels" : "فنادق الساحل الشمالي"}
          hotels={northCoastHotels}
          filteredHotels={northCoastHotels}
          isFiltering={false}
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
