
import { motion } from "framer-motion";
import { CairoHotelCard } from "@/components/hotels/CairoHotelCard";
import { Hotel } from "@/types/hotel";

interface CairoHotelsSectionProps {
  title: string;
  hotels: Hotel[];
  filteredHotels?: Hotel[];
  isFiltering: boolean;
  bookNowText: string;
  onBookNow: (hotel: { title: string; price: string }) => void;
}

export const CairoHotelsSection = ({
  title,
  hotels,
  filteredHotels = [],
  isFiltering,
  bookNowText,
  onBookNow
}: CairoHotelsSectionProps) => {
  if (isFiltering && filteredHotels.length === 0) {
    return null; // Hide section when filtering and no results
  }

  const displayHotels = isFiltering ? filteredHotels : hotels;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mb-20"
    >
      <h2 className="text-3xl font-bold text-center mb-10 font-tajawal">
        {title}
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {displayHotels.map((hotel, index) => (
          <CairoHotelCard
            key={index}
            {...hotel}
            onBookNow={onBookNow}
            bookNowText={bookNowText}
            index={index}
          />
        ))}
      </div>
    </motion.div>
  );
};
