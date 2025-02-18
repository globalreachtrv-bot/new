
import { Hotel } from "@/types/hotel";
import { motion } from "framer-motion";
import { Star, Calendar, BedDouble, Coffee, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CairoHotelCardProps extends Hotel {
  onBookNow: () => void;
  bookNowText: string;
  index: number;
}

export const CairoHotelCard = ({ 
  title, 
  stars, 
  description, 
  images, 
  onBookNow, 
  bookNowText, 
  index 
}: CairoHotelCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden"
    >
      <div className="h-[150px] overflow-hidden">
        <img 
          src={images[0]}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <div className="flex flex-wrap items-center gap-1 mb-2">
          <h2 className="text-base font-tajawal font-bold text-primary">
            {title}
          </h2>
          <div className="flex items-center gap-0.5">
            {[...Array(stars)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>

        <p className="text-gray-600 font-tajawal text-xs mb-3 line-clamp-3">
          {description}
        </p>

        <div className="space-y-1.5 mb-3">
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="w-3 h-3" />
            <span className="text-xs font-tajawal">5 Days</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <BedDouble className="w-3 h-3" />
            <span className="text-xs font-tajawal">Deluxe Room</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Coffee className="w-3 h-3" />
            <span className="text-xs font-tajawal">Breakfast Included</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Receipt className="w-3 h-3" />
            <span className="text-xs font-tajawal">Tax Included</span>
          </div>
        </div>

        <Button 
          onClick={onBookNow}
          className="w-full py-1.5 text-xs font-tajawal"
        >
          {bookNowText}
        </Button>
      </div>
    </motion.div>
  );
};
