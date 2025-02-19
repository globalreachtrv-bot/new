
import { Navbar } from "@/components/Navbar";
import { MoscowHeader } from "@/components/moscow/MoscowHeader";
import { MoscowHotelsGrid } from "@/components/moscow/MoscowHotelsGrid";
import { MoscowHotelBookingForm } from "@/components/moscow/MoscowHotelBookingForm";
import { useContext } from "react";
import { LanguageContext } from "../App";

const MoscowOffers = () => {
  const { isEnglish } = useContext(LanguageContext);

  const hotels = [
    {
      title: isEnglish ? "Marriott Royal Aurora Moscow" : "فندق ماريوت رويال أورورا موسكو",
      stars: 5,
      description: isEnglish 
        ? "Experience luxury in the heart of Moscow" 
        : "استمتع بالفخامة في قلب موسكو",
      image: "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png"
    },
    // ... Add more hotels here
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <MoscowHeader 
        title={isEnglish ? "Luxury Hotels in Moscow" : "فنادق فاخرة في موسكو"}
        description={isEnglish ? "Experience the magic of Moscow" : "عش سحر موسكو"}
      />
      <main className="container mx-auto px-4 py-12">
        <MoscowHotelsGrid hotels={hotels} />
        <div className="max-w-3xl mx-auto mt-16">
          <h2 className="text-3xl font-bold text-center mb-8 font-tajawal">
            {isEnglish ? "Book Your 4 Nights Stay" : "احجز إقامتك 4 ليالي"}
          </h2>
          <MoscowHotelBookingForm />
        </div>
      </main>
    </div>
  );
};

export default MoscowOffers;
