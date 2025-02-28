
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useState } from "react";

interface HotelCardProps {
  title: string;
  stars: number;
  description: string;
  images: string[];
  index: number;
}

export const HotelCard = ({ 
  title, 
  stars, 
  description, 
  images, 
  index 
}: HotelCardProps) => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    console.error("Failed to load hotel image:", title, images[0]);
    setImageError(true);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <div className="h-[200px] relative">
        <img 
          src={imageError ? "/placeholder.svg" : images[0]}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          onError={handleImageError}
        />
        <div className="absolute top-2 right-2 flex items-center gap-0.5 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
          {[...Array(stars)].map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold font-tajawal text-gray-900 mb-2 line-clamp-1">{title}</h3>
        <p className="text-sm text-gray-600 font-tajawal whitespace-pre-line leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};
