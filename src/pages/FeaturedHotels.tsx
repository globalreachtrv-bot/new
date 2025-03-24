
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
    ? "Discover our selection of premium hotels in Istanbul, Dubai, Trabzon and Bursa"
    : "اكتشف مجموعتنا من الفنادق الفاخرة في اسطنبول ودبي وطرابزون وبورصة";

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
        {/* Istanbul Hotels Section */}
        <HotelLocationSection 
          title={isEnglish ? "Istanbul Hotels" : "فنادق اسطنبول"}
          hotels={istanbulHotels}
          bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
          onBookNow={handleBookNow}
          startIndex={0}
          hidePrice={true}
        />

        {/* Dubai Hotels Section */}
        <HotelLocationSection 
          title={isEnglish ? "Dubai Hotels" : "فنادق دبي"}
          hotels={dubaiHotels}
          bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
          onBookNow={handleBookNow}
          startIndex={istanbulHotels.length}
          hidePrice={true}
        />
        
        {/* Separator between Dubai and Trabzon hotels */}
        <div className="my-12">
          <Separator className="h-1 bg-gradient-to-r from-[#33C3F0]/20 via-[#33C3F0] to-[#33C3F0]/20 rounded-full" />
        </div>
        
        {/* Trabzon Hotels Section */}
        <HotelLocationSection 
          title={isEnglish ? "Trabzon Hotels" : "فنادق طرابزون"}
          hotels={trabzonHotels}
          bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
          onBookNow={handleBookNow}
          startIndex={istanbulHotels.length + dubaiHotels.length}
          hidePrice={true}
        />

        {/* Separator between Trabzon and Bursa hotels */}
        <div className="my-12">
          <Separator className="h-1 bg-gradient-to-r from-[#33C3F0]/20 via-[#33C3F0] to-[#33C3F0]/20 rounded-full" />
        </div>
        
        {/* Bursa Hotels Section */}
        <HotelLocationSection 
          title={isEnglish ? "Bursa Hotels" : "فنادق بورصة"}
          hotels={bursaHotels}
          bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
          onBookNow={handleBookNow}
          startIndex={istanbulHotels.length + dubaiHotels.length + trabzonHotels.length}
          hidePrice={true}
        />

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
