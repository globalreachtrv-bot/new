
import { HotelCard } from "./HotelCard";

interface Hotel {
  title: string;
  stars: number;
  description: string;
  price: string;
  images: string[];
}

interface HotelGridProps {
  hotels: Hotel[];
}

export const HotelGrid = ({ hotels }: HotelGridProps) => {
  return (
    <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto">
      {hotels.slice(0, 3).map((hotel, index) => (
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
  );
};
