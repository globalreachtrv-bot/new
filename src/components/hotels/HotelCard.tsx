
import { motion } from "framer-motion";
import { Star } from "lucide-react";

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
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white/95 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      <div className="relative h-48">
        <img 
          src={images[0]}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 flex items-center gap-0.5 bg-white/90 rounded-full px-2 py-0.5">
          {[...Array(stars)].map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold font-tajawal text-primary mb-2">{title}</h3>
        <div className="text-sm text-gray-600 font-tajawal space-y-1">
          {description.split('\n').map((line, i) => (
            <p key={i}>{line}</p>
          ))}
          <p className="text-[#ea384c] font-bold text-lg mt-2">{price}</p>
        </div>
        <motion.button
          onClick={onBookNow}
          className="mt-4 w-full bg-[#ea384c] hover:bg-[#ea384c]/90 text-white font-bold py-2 px-4 rounded-md transition duration-300"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {bookNowText}
        </motion.button>
      </div>
    </motion.div>
  );
};
