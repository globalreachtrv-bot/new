
import { MoscowHotelCard } from "./MoscowHotelCard";
import { motion } from "framer-motion";

interface Hotel {
  title: string;
  stars: number;
  description: string;
  image: string;
  price?: string;
}

interface MoscowHotelsGridProps {
  hotels: Hotel[];
  onHotelSelect?: (hotel: { title: string; price: string }) => void;
  columns?: number;
}

export const MoscowHotelsGrid = ({ 
  hotels, 
  onHotelSelect,
  columns = 4
}: MoscowHotelsGridProps) => {
  
  // Define grid columns based on provided columns prop
  const getGridClass = () => {
    switch(columns) {
      case 2:
        return "grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2";
      case 3:
        return "grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3";
      case 4:
      default:
        return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
    }
  };

  return (
    <motion.div 
      className={`grid ${getGridClass()} gap-6`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {hotels.map((hotel, index) => (
        <MoscowHotelCard
          key={index}
          title={hotel.title}
          stars={hotel.stars}
          description={hotel.description}
          image={hotel.image}
          index={index}
          price={hotel.price?.replace(' SAR', '').replace(' ريال', '')}
          onBookNow={onHotelSelect}
        />
      ))}
    </motion.div>
  );
};
