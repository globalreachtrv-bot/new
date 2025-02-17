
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto mb-12">
      {hotels.map((hotel, index) => (
        <div key={index} className="flex justify-center">
          <HotelCard
            {...hotel}
            onBookNow={onBookNow}
            bookNowText={bookNowText}
            index={index}
          />
        </div>
      ))}
    </div>
  );
};
