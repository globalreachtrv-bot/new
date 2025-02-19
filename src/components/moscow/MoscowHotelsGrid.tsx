
import { MoscowHotelCard } from "./MoscowHotelCard";

interface Hotel {
  title: string;
  stars: number;
  description: string;
  image: string;
}

interface MoscowHotelsGridProps {
  hotels: Hotel[];
}

export const MoscowHotelsGrid = ({ hotels }: MoscowHotelsGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {hotels.map((hotel, index) => (
        <MoscowHotelCard
          key={index}
          {...hotel}
          index={index}
        />
      ))}
    </div>
  );
};
