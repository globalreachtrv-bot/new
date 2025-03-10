
import { HotelCard } from "../hotels/HotelCard";

interface HotelSectionProps {
  title: string;
  hotels: {
    title: string;
    stars: number;
    description: string;
    price?: string;
    images: string[];
  }[];
  isEnglish: boolean;
  onBookNow?: (hotel: any) => void;
}

export const HotelSection = ({ title, hotels, isEnglish, onBookNow }: HotelSectionProps) => {
  return (
    <section className="py-10">
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-white text-center font-tajawal">
        {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {hotels.map((hotel, index) => (
          <HotelCard
            key={hotel.title}
            title={hotel.title}
            stars={hotel.stars}
            description={hotel.description}
            images={hotel.images}
            index={index}
            onBookNow={onBookNow ? () => onBookNow(hotel) : undefined}
          />
        ))}
      </div>
    </section>
  );
};
