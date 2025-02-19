
import { Navbar } from "@/components/Navbar";
import { MoscowHeader } from "@/components/moscow/MoscowHeader";
import { MoscowHotelsGrid } from "@/components/moscow/MoscowHotelsGrid";
import { MoscowHotelBookingForm } from "@/components/moscow/MoscowHotelBookingForm";
import { useContext } from "react";
import { LanguageContext } from "../App";

const MoscowOffers = () => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <MoscowHeader />
      <main className="container mx-auto px-4 py-12">
        <MoscowHotelsGrid />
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
