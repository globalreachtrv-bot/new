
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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12 px-4">
      {hotels.map((hotel, index) => (
        <div key={index} className="flex justify-center">
          <div className="w-full max-w-xl">
            <HotelCard
              {...hotel}
              onBookNow={onBookNow}
              bookNowText={bookNowText}
              index={index}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
