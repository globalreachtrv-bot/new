
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { RussiaHotelCard } from "./RussiaHotelCard";

interface RussiaHotelsSectionProps {
  hotels: any[];
  onBookNow: (hotel: any) => void;
}

export const RussiaHotelsSection = ({ hotels, onBookNow }: RussiaHotelsSectionProps) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <div className="max-w-6xl mx-auto my-12">
      <h2 className="text-3xl font-bold text-white mb-8 text-center font-tajawal">
        {isEnglish ? "Luxury Accommodations" : "الإقامات الفاخرة"}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {hotels.map((hotel, index) => (
          <RussiaHotelCard 
            key={index} 
            hotel={hotel} 
            index={index} 
            isEnglish={isEnglish} 
            onBookNow={onBookNow} 
          />
        ))}
      </div>
    </div>
  );
};
