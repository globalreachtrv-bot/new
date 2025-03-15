
import { useContext, useState } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { RussiaBookingForm } from "@/components/russia/BookingForm";
import { Toaster } from "@/components/ui/sonner";
import { RussiaHeroSection } from "@/components/russia/RussiaHeroSection";
import { RussiaHotelsSection } from "@/components/russia/RussiaHotelsSection";
import { getRussiaContent } from "@/components/russia/RussiaContent";

const RussiaTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | null>(null);

  const content = getRussiaContent(isEnglish);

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

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-red-900 to-gray-900">
      <Navbar />
      <Toaster />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <RussiaHeroSection 
            title={content.title} 
            description={content.description} 
            features={content.features} 
          />
          
          <RussiaHotelsSection 
            hotels={content.hotels} 
            onBookNow={handleBookNow} 
          />

          <RussiaBookingForm 
            formLabels={content.formLabels}
            bookings={bookings}
            isEnglish={isEnglish}
            onSubmit={handleSubmit}
            hotels={content.hotels}
            selectedHotel={selectedHotel}
          />
        </div>
      </div>
    </div>
  );
};

export default RussiaTour;
