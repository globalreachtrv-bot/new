
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HotelCardProps {
  title: string;
  stars: number;
  description: string;
  price: string;
  images: string[];
  onBookNow: () => void;
  bookNowText: string;
  index: number;
}

export const HotelCard = ({ 
  title, 
  stars, 
  description, 
  price, 
  images, 
  onBookNow, 
  bookNowText,
  index 
}: HotelCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white/10 backdrop-blur-md rounded-xl overflow-hidden border border-white/20 hover:bg-white/20 transition-all duration-300 w-full"
    >
      <div className="relative h-40">
        <img 
          src={images[0]}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 flex items-center gap-0.5 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
          {[...Array(stars)].map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold font-tajawal text-white mb-2">{title}</h3>
        <p className="text-sm text-gray-300 font-tajawal mb-3">{description}</p>
        <div className="flex justify-between items-center">
          <p className="text-lg font-bold text-purple-400">{price}</p>
          <Button
            onClick={onBookNow}
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-tajawal transition-colors duration-300"
          >
            {bookNowText}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
