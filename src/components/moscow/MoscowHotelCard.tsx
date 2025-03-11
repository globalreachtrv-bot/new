
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { HotelImage } from "./HotelImage";
import { HotelRating } from "./HotelRating";
import { HotelFeatures } from "./HotelFeatures";
import { HotelPriceDisplay } from "./HotelPriceDisplay";
import { BookNowButton } from "./BookNowButton";
import { getHotelPrice } from "./utils/hotelPricing";

interface MoscowHotelCardProps {
  title: string;
  stars: number;
  description: string;
  image: string;
  index: number;
  price?: string;
  onBookNow?: (hotel: { title: string; price: string }) => void;
}

export const MoscowHotelCard = ({
  title,
  stars,
  description,
  image,
  index,
  price,
  onBookNow
}: MoscowHotelCardProps) => {
  const { isEnglish } = useContext(LanguageContext);

  const handleBookNow = () => {
    if (onBookNow) {
      onBookNow({ 
        title, 
        price: getHotelPrice(title, price) 
      });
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
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300"
      whileHover={{ y: -5 }}
    >
      <HotelImage image={image} title={title} />
      
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center gap-1 mb-2">
          <h2 className="text-base font-tajawal font-bold text-primary">
            {title}
          </h2>
          <HotelRating stars={stars} />
        </div>

        <p className="text-gray-600 font-tajawal text-xs mb-3 whitespace-pre-line line-clamp-3">
          {description}
        </p>

        <HotelFeatures />

        <div className="mt-auto flex items-center justify-between">
          <HotelPriceDisplay price={getHotelPrice(title, price)} />
          <BookNowButton onClick={handleBookNow} />
        </div>
      </div>
    </motion.div>
  );
}
