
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
      className="bg-white/95 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
    >
      <div className="relative h-64">
        <img 
          src={images[0]}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 flex items-center gap-0.5 bg-white/90 rounded-full px-3 py-1">
          {[...Array(stars)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold font-tajawal text-primary mb-3 text-center">{title}</h3>
        <div className="text-sm text-gray-600 font-tajawal space-y-2">
          {description.split('\n').map((line, i) => (
            <p key={i} className="text-center">{line}</p>
          ))}
          <p className="text-[#ea384c] font-bold text-xl mt-4 text-center">{price}</p>
        </div>
        <motion.button
          onClick={onBookNow}
          className="mt-6 w-full bg-[#ea384c] hover:bg-[#ea384c]/90 text-white font-bold py-3 px-6 rounded-md transition duration-300 text-lg"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {bookNowText}
        </motion.button>
      </div>
    </motion.div>
  );
};
