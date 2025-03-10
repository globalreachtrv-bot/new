
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { RussiaBookingForm } from "@/components/russia/BookingForm";
import { HotelsSection } from "@/components/russia/HotelsSection";
import { russiaContent } from "@/data/russia/russiaContent";

const RussiaTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | null>(null);

  const handleSubmit = (formData: any) => {
    setBookings([...bookings, formData]);
  };

  const handleBookNow = (hotel: any) => {
    setSelectedHotel({
      title: hotel.title,
      price: hotel.description.split('\n').find((line: string) => 
        (line.includes('SAR') || line.includes('ريال'))) || ""
    });
    
    // Scroll to booking form
    const bookingForm = document.querySelector("#booking-form");
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: "smooth" });
    }
  };

  const content = russiaContent;
  const text = isEnglish ? content.en : content.ar;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-red-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          <FeaturesGrid features={text.features} />

          <HotelsSection 
            title={isEnglish ? "Luxury Accommodations" : "الإقامات الفاخرة"}
            hotels={text.hotels}
            onBookNow={handleBookNow}
            isEnglish={isEnglish}
          />

          <RussiaBookingForm 
            formLabels={text.formLabels}
            bookings={bookings}
            isEnglish={isEnglish}
            onSubmit={handleSubmit}
            hotels={text.hotels}
            selectedHotel={selectedHotel}
          />
        </div>
      </div>
    </div>
  );
};

export default RussiaTour;
