
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/cairo/PageBanner";
import { BookingFormSection } from "@/components/cairo/BookingFormSection";
import { FooterSection } from "@/components/home/FooterSection";
import { HotelLocationSection } from "@/components/featured-hotels/HotelLocationSection";
import { getIstanbulHotels } from "@/data/istanbul/hotelData";
import { getDubaiHotels } from "@/data/dubai/hotelData";
import { getTrabzonHotels } from "@/data/trabzon/hotelData";
import { getBursaHotels } from "@/data/bursa/hotelData";
import { Separator } from "@/components/ui/separator";

const FeaturedHotels = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | null>(null);

  const handleBookNow = (hotel: { title: string; price: string }) => {
    setSelectedHotel(hotel);
    
    // Scroll to booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const title = isEnglish ? "Featured Hotels" : "فنادق مميزة";
  const subtitle = isEnglish 
    ? "Turkey Hotels - Istanbul - Bursa - Trabzon"
    : "فنادق تركيا - اسطنبول - بورصة - طرابزون";

  // Get hotel data
  const istanbulHotels = getIstanbulHotels(isEnglish);
  const dubaiHotels = getDubaiHotels(isEnglish);
  const trabzonHotels = getTrabzonHotels(isEnglish);
  const bursaHotels = getBursaHotels(isEnglish);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <PageBanner 
        title={title}
        subtitle={subtitle}
        imageUrl="/lovable-uploads/d4b55e14-75ea-4967-aa62-40d520deb5ae.png"
      />

      <main className="container mx-auto px-4 py-16">
        {/* Istanbul Section Header */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-blue-300"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-gradient-to-r from-blue-100 to-blue-50 px-6 py-3 text-2xl font-bold text-blue-800 rounded-xl shadow-sm">
              {isEnglish ? "Istanbul Hotels" : "فنادق اسطنبول"}
            </span>
          </div>
        </div>
        
        {/* Istanbul Hotels Section */}
        <HotelLocationSection 
          title={isEnglish ? "Istanbul Hotels" : "فنادق اسطنبول"}
          hotels={istanbulHotels}
          bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
          onBookNow={handleBookNow}
          startIndex={0}
          hidePrice={true}
          location="istanbul"
        />

        {/* Trabzon Section Header */}
        <div className="relative my-12">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-teal-300"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-gradient-to-r from-teal-100 to-teal-50 px-6 py-3 text-2xl font-bold text-teal-800 rounded-xl shadow-sm">
              {isEnglish ? "Trabzon Hotels" : "فنادق طرابزون"}
            </span>
          </div>
        </div>
        
        {/* Trabzon Hotels Section */}
        <HotelLocationSection 
          title={isEnglish ? "Trabzon Hotels" : "فنادق طرابزون"}
          hotels={trabzonHotels}
          bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
          onBookNow={handleBookNow}
          startIndex={istanbulHotels.length + dubaiHotels.length}
          hidePrice={true}
          location="trabzon"
        />

        {/* Bursa Section Header */}
        <div className="relative my-12">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-green-300"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-gradient-to-r from-green-100 to-green-50 px-6 py-3 text-2xl font-bold text-green-800 rounded-xl shadow-sm">
              {isEnglish ? "Bursa Hotels" : "فنادق بورصة"}
            </span>
          </div>
        </div>
        
        {/* Bursa Hotels Section */}
        <HotelLocationSection 
          title={isEnglish ? "Bursa Hotels" : "فنادق بورصة"}
          hotels={bursaHotels}
          bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
          onBookNow={handleBookNow}
          startIndex={istanbulHotels.length + dubaiHotels.length + trabzonHotels.length}
          hidePrice={true}
          location="bursa"
        />
        
        {/* Removed Dubai Hotels Section as it wasn't requested */}

        <BookingFormSection 
          selectedHotel={selectedHotel}
          title={isEnglish ? "Book Your 5 Days Stay" : "احجز إقامتك ٥ أيام"}
        />
      </main>
      
      <FooterSection />
    </div>
  );
};

export default FeaturedHotels;
