
import { MoscowHotelCard } from "./MoscowHotelCard";

interface Hotel {
  title: string;
  stars: number;
  description: string;
  price: string;
  nights: string;
  days: string;
  room: string;
  breakfast: string;
  tax: string;
  image: string;
}

interface MoscowHotelsGridProps {
  hotels: Hotel[];
  buttonText: string;
  onBookNow: () => void;
}

export const MoscowHotelsGrid = ({ hotels, buttonText, onBookNow }: MoscowHotelsGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {hotels.map((hotel, index) => (
        <MoscowHotelCard
          key={index}
          hotel={hotel}
          index={index}
          buttonText={buttonText}
          onBookNow={onBookNow}
        />
      ))}
    </div>
  );
};
