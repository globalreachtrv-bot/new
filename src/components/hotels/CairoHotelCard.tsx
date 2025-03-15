
import { Hotel } from "@/types/hotel";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { Button } from "@/components/ui/button";
import { HotelImage } from "../moscow/HotelImage";
import { HotelRating } from "../moscow/HotelRating";
import { HotelFeatures } from "../moscow/HotelFeatures";
import { HotelPriceDisplay } from "../moscow/HotelPriceDisplay";
import { BookNowButton } from "../moscow/BookNowButton";
import { Card, CardContent } from "@/components/ui/card";

interface CairoHotelCardProps extends Hotel {
  onBookNow: (hotel: { title: string; price: string }) => void;
  bookNowText: string;
  index: number;
}

export const CairoHotelCard = ({ 
  title, 
  stars, 
  description, 
  images, 
  index,
  bookNowText,
  onBookNow
}: CairoHotelCardProps) => {
  const { isEnglish } = useContext(LanguageContext);

  // Extract price directly from the price property instead of from description
  const extractPriceFromDescription = (description: string) => {
    const priceMatch = description.match(/(\d+,\d+)/);
    return priceMatch ? priceMatch[0] : "";
  };

  const price = extractPriceFromDescription(description);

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
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="h-full"
      whileHover={{ y: -5 }}
    >
      <Card className="h-full bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border-0">
        <div className="h-[180px] overflow-hidden relative group">
          <HotelImage image={images[0]} title={title} />
          <div className="absolute top-2 left-2 bg-white/80 backdrop-blur-sm rounded-full py-1 px-2 flex items-center">
            <HotelRating stars={stars} />
          </div>
        </div>
        <CardContent className="p-4 flex flex-col h-[calc(100%-180px)]">
          <div className="flex flex-wrap items-center gap-1 mb-2">
            <h2 className="text-lg font-tajawal font-bold text-primary w-full">
              {title}
            </h2>
          </div>

          <p className="text-gray-600 font-tajawal text-sm mb-4 whitespace-pre-line line-clamp-4">
            {description}
          </p>

          <HotelFeatures />

          <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
            <HotelPriceDisplay price={price} />
            <div onClick={handleBookNow}>
              <BookNowButton onClick={handleBookNow} />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
