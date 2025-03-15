
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { BookNowButton } from "./BookNowButton";
import { HotelFeatures } from "./HotelFeatures";
import { HotelPriceDisplay } from "./HotelPriceDisplay";
import { HotelImage } from "./HotelImage";
import { HotelRating } from "./HotelRating";

interface MoscowHotelCardProps {
  title: string;
  stars: number;
  description: string;
  images: string[];
  index: number;
  onBookNow?: (hotel: { title: string; price: string }) => void;
}

export const MoscowHotelCard = ({ 
  title, 
  stars, 
  description, 
  images, 
  index,
  onBookNow 
}: MoscowHotelCardProps) => {
  const { isEnglish } = useContext(LanguageContext);

  // Extract price from description
  const extractPriceFromDescription = (description: string) => {
    // Look for patterns like "1,234 SAR" or "1,234 ريال"
    const priceMatch = description.match(/(\d+,\d+)\s*(SAR|ريال)/);
    return priceMatch ? priceMatch[1] : "";
  };

  const price = extractPriceFromDescription(description);

  // Handle book now button click
  const handleBookNow = () => {
    if (onBookNow) {
      onBookNow({ title, price });
    }
    
    // Scroll to booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full"
      whileHover={{ y: -5 }}
    >
      <div className="h-48 overflow-hidden relative">
        <HotelImage image={images[0]} title={title} />
        <div className="absolute top-2 left-2 bg-white/80 backdrop-blur-sm rounded-full py-1 px-2 flex items-center">
          <HotelRating stars={stars} />
        </div>
      </div>
      
      <div className="p-4 flex-grow">
        <h3 className="text-lg font-bold mb-2 font-tajawal">{title}</h3>
        <p className="text-gray-600 text-sm mb-4 font-tajawal">{description}</p>
        
        <HotelFeatures />
      </div>
      
      <div className="p-4 pt-2 mt-auto border-t border-gray-100 flex items-center justify-between">
        <HotelPriceDisplay price={price} />
        <BookNowButton onClick={handleBookNow} />
      </div>
    </motion.div>
  );
};
