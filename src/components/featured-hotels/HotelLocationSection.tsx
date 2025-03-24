
import { FeaturedHotel } from "@/types/featuredHotel";
import { FeaturedHotelSection } from "@/components/cairo/FeaturedHotelSection";

interface HotelLocationSectionProps {
  title: string;
  hotels: FeaturedHotel[];
  bookNowText: string;
  onBookNow: (hotel: { title: string; price: string }) => void;
  startIndex: number;
  hidePrice?: boolean;
}

export const HotelLocationSection = ({
  title,
  hotels,
  bookNowText,
  onBookNow,
  startIndex,
  hidePrice = true
}: HotelLocationSectionProps) => {
  return (
    <FeaturedHotelSection 
      title={title}
      hotels={hotels.map(hotel => ({
        ...hotel,
        price: hidePrice ? "" : hotel.price
      }))}
      filteredHotels={hotels.map(hotel => ({
        ...hotel,
        price: hidePrice ? "" : hotel.price
      }))}
      isFiltering={false}
      bookNowText={bookNowText}
      onBookNow={onBookNow}
      startIndex={startIndex}
    />
  );
};
