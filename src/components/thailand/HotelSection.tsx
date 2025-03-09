
import { HotelCard } from "@/components/hotels/HotelCard";

interface Hotel {
  title: string;
  stars: number;
  description: string;
  price: string;
  images: string[];
}

interface HotelSectionProps {
  title: string;
  hotels: Hotel[];
  isEnglish: boolean;
}

export const HotelSection = ({
  title,
  hotels,
  isEnglish
}: HotelSectionProps) => {
  return (
    <div className="max-w-6xl mx-auto mt-12">
      <h2 className="text-2xl font-bold mb-6 text-white text-center font-tajawal">
        {title}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {hotels.map((hotel, index) => (
          <HotelCard 
            key={index} 
            title={hotel.title} 
            stars={hotel.stars} 
            description={hotel.description} 
            images={hotel.images} 
            index={index}
          />
        ))}
      </div>
    </div>
  );
};
