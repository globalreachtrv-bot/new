
import { HotelCard } from "@/components/hotels/HotelCard";

interface Hotel {
  title: string;
  stars: number;
  description: string;
  price: string;
  images: string[];
}

interface HotelsGridProps {
  hotels: Hotel[];
}

export const HotelsGrid = ({ hotels }: HotelsGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {hotels.map((hotel, index) => (
        <div key={index} className="h-full">
          <HotelCard 
            title={hotel.title} 
            stars={hotel.stars} 
            description={hotel.description} 
            images={hotel.images} 
            index={index} 
          />
        </div>
      ))}
    </div>
  );
};
