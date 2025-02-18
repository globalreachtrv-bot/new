
import { motion } from "framer-motion";
import { Star, Calendar, BedDouble, Coffee, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MoscowHotelCardProps {
  hotel: {
    title: string;
    stars: number;
    description: string;
    price: string;
    nights: string;
    days: string;
    room: string;
    breakfast: string;
    tax: string;
    image: string;
  };
  index: number;
  buttonText: string;
  onBookNow: () => void;
}

export const MoscowHotelCard = ({ hotel, index, buttonText, onBookNow }: MoscowHotelCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-2xl overflow-hidden shadow-xl"
    >
      <div className="h-[150px] overflow-hidden">
        <img 
          src={hotel.image}
          alt={hotel.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4">
        <div className="flex flex-wrap items-center gap-1 mb-2">
          <h2 className="text-base font-tajawal font-bold">
            {hotel.title}
          </h2>
          <div className="flex items-center gap-0.5">
            {[...Array(hotel.stars)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>

        <p className="text-gray-600 font-tajawal text-xs mb-3 line-clamp-3">
          {hotel.description}
        </p>

        <div className="space-y-1.5 mb-3">
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="w-3 h-3" />
            <span className="text-xs font-tajawal">{hotel.nights}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <BedDouble className="w-3 h-3" />
            <span className="text-xs font-tajawal">{hotel.room}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Coffee className="w-3 h-3" />
            <span className="text-xs font-tajawal">{hotel.breakfast}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Receipt className="w-3 h-3" />
            <span className="text-xs font-tajawal">{hotel.tax}</span>
          </div>
        </div>

        <div className="mb-3">
          <p className="text-[#ea384c] font-tajawal text-lg font-bold">
            {hotel.price}
          </p>
        </div>

        <Button 
          onClick={onBookNow}
          className="w-full py-1.5 text-xs font-tajawal"
        >
          {buttonText}
        </Button>
      </div>
    </motion.div>
  );
};
