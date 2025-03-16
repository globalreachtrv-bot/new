
import { motion } from "framer-motion";
import { CairoHotelCard } from "@/components/hotels/CairoHotelCard";
import { Hotel } from "@/types/hotel";

interface HotelSectionProps {
  title: string;
  hotels: Hotel[];
  bookNowText: string;
  onBookNow: (hotel: { title: string; price: string }) => void;
  startIndex: number;
  filteredHotels?: Hotel[];
  isFiltering?: boolean;
}

export const HotelSection = ({ 
  title, 
  hotels, 
  bookNowText, 
  onBookNow,
  startIndex,
  filteredHotels,
  isFiltering = false
}: HotelSectionProps) => {
  const displayHotels = isFiltering ? filteredHotels || [] : hotels;
  
  if (isFiltering && displayHotels.length === 0) {
    return null; // Hide section when filtering and no results
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="mt-16 mb-20"
    >
      <h2 className="text-3xl font-bold text-center mb-10 font-tajawal">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {displayHotels.map((hotel, index) => (
          <CairoHotelCard
            key={`${title.toLowerCase().replace(/\s/g, '-')}-${index}`}
            title={hotel.title}
            images={hotel.images}
            stars={hotel.stars}
            description={hotel.description}
            onBookNow={onBookNow}
            bookNowText={bookNowText}
            index={index + startIndex}
          />
        ))}
      </div>
    </motion.div>
  );
};
