
import { FeaturedHotel } from "@/types/featuredHotel";
import { FeaturedHotelSection } from "@/components/cairo/FeaturedHotelSection";

interface HotelLocationSectionProps {
  title: string;
  hotels: FeaturedHotel[];
  bookNowText: string;
  onBookNow: (hotel: { title: string; price: string }) => void;
  startIndex: number;
}

export const HotelLocationSection = ({
  title,
  hotels,
  bookNowText,
  onBookNow,
  startIndex
}: HotelLocationSectionProps) => {
  return (
    <FeaturedHotelSection 
      title={title}
      hotels={hotels}
      filteredHotels={hotels}
      isFiltering={false}
      bookNowText={bookNowText}
      onBookNow={onBookNow}
      startIndex={startIndex}
    />
  );
};
