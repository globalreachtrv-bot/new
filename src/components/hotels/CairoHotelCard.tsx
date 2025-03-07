
import { Hotel } from "@/types/hotel";
import { motion } from "framer-motion";
import { Star, Calendar, BedDouble, Coffee, Receipt } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../../App";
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

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden h-[400px] flex flex-col"
    >
      <div className="h-[150px] overflow-hidden flex-shrink-0">
        <img 
          src={images[0]}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4 flex flex-col h-[250px]"> 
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

        <div className="space-y-1.5 flex-grow">
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="w-3 h-3" />
            <span className="text-xs font-tajawal">
              {isEnglish ? "5 Days" : "٥ أيام"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <BedDouble className="w-3 h-3" />
            <span className="text-xs font-tajawal">
              {isEnglish ? "Deluxe Room" : "غرفة ديلوكس"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Coffee className="w-3 h-3" />
            <span className="text-xs font-tajawal">
              {isEnglish ? "All meals included" : "شامل جميع الوجبات"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Receipt className="w-3 h-3" />
            <span className="text-xs font-tajawal">
              {isEnglish ? "Tax Included" : "شامل الضريبة"}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-center h-[40px]">
          <p className="text-[#ea384c] font-bold font-tajawal text-lg">
            {price} {isEnglish ? "SAR" : "ريال"}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
