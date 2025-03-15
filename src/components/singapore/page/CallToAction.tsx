import { useContext } from "react";
import { LanguageContext } from "../../../context/LanguageContext";
import { Button } from "@/components/ui/button";

export const CallToAction = () => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <div className="bg-gradient-to-b from-[#2c3e50] to-[#1a202c] text-white py-12 mt-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 font-tajawal">
          {isEnglish ? "Ready for an Unforgettable Singapore Experience?" : "هل أنت مستعد لتجربة لا تنسى في سنغافورة؟"}
        </h2>
        <p className="text-lg max-w-3xl mx-auto mb-8 text-gray-300 font-tajawal">
          {isEnglish 
            ? "Book your dream vacation today and discover why Singapore is one of the most exciting destinations in Asia."
            : "احجز عطلة أحلامك اليوم واكتشف لماذا تعتبر سنغافورة واحدة من أكثر الوجهات إثارة في آسيا."}
        </p>
        <Button 
          onClick={() => document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-gradient-to-r from-[#33C3F0] to-[#6366F1] hover:from-[#2BB3E0] hover:to-[#5354E1] text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105"
        >
          {isEnglish ? "Book Now" : "احجز الآن"}
        </Button>
      </div>
    </div>
  );
};
