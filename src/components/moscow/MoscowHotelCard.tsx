
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { motion } from "framer-motion";
import { HotelRating } from "./HotelRating";
import { HotelFeatures } from "./HotelFeatures";
import { BookNowButton } from "./BookNowButton";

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
  
  // التأكد من أن السعر موجود وليس undefined
  const safePrice = price ? price : "";
  
  const handleBookNow = () => {
    if (onBookNow) {
      onBookNow({ 
        title, 
        price: safePrice 
      });
    }
  };
  
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5,
        delay: index * 0.1
      } 
    }
  };

  return (
    <motion.div 
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />
      </div>
      
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold text-lg text-gray-800">{title}</h3>
          <HotelRating rating={stars} />
        </div>
        
        <HotelFeatures description={description} />
        
        {safePrice && (
          <div className="mt-4 mb-2">
            <p className="text-[#33C3F0] font-bold text-lg">
              {safePrice && safePrice.includes("SAR") ? safePrice : (safePrice && safePrice.includes("ريال") ? safePrice : `${safePrice} ${isEnglish ? "SAR" : "ريال"}`)}
            </p>
          </div>
        )}
        
        <div className="mt-auto pt-4">
          <BookNowButton onClick={handleBookNow} />
        </div>
      </div>
    </motion.div>
  );
};
