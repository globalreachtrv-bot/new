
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
  onBookNow: () => void;
  bookNowText: string;
}

export const HotelGrid = ({ hotels, onBookNow, bookNowText }: HotelGridProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4 mb-12">
      {hotels.slice(0, 3).map((hotel, index) => (
        <HotelCard
          key={index}
          {...hotel}
          onBookNow={onBookNow}
          bookNowText={bookNowText}
          index={index}
        />
      ))}
    </div>
  );
};
