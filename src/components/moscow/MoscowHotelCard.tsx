
import { motion } from "framer-motion";
import { Star, Calendar, BedDouble, Coffee, Receipt } from "lucide-react";
import { useContext, useState } from "react";
import { LanguageContext } from "../../App";

interface MoscowHotelCardProps {
  title: string;
  stars: number;
  description: string;
  image: string;
  index: number;
}

export const MoscowHotelCard = ({
  title,
  stars,
  description,
  image,
  index,
}: MoscowHotelCardProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    console.error("Failed to load hotel image:", title, image);
    setImageError(true);
  };

  const getPrice = (hotelTitle: string): string => {
    switch (hotelTitle) {
      case "Ritz-Carlton Moscow":
      case "ريتز كارلتون موسكو":
        return "10200";
      case "Four Seasons Hotel Moscow":
      case "فندق فور سيزونز موسكو":
        return "12300";
      case "Lotte Hotel Moscow":
      case "فندق لوت موسكو":
        return "8600";
      case "National Hotel Moscow":
      case "فندق ناشيونال موسكو":
        return "5685";
      case "Crowne Plaza Moscow":
      case "كراون بلازا موسكو":
        return "4562";
      case "Novotel Moscow Centre":
      case "نوفوتيل موسكو سنتر":
        return "2562";
      default:
        return "3200";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col"
    >
      <div className="h-[200px] overflow-hidden">
        <img
          src={imageError ? "/placeholder.svg" : image}
          alt={title}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
      </div>
      <div className="p-4 flex-1 flex flex-col">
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
            <span className="text-xs font-tajawal">
              {isEnglish ? "7 Nights" : "٧ ليالي"}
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
              {isEnglish ? "Breakfast Included" : "إفطار مجاني"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Receipt className="w-3 h-3" />
            <span className="text-xs font-tajawal">
              {isEnglish ? "Tax Included" : "شامل الضريبة"}
            </span>
          </div>
        </div>

        <div className="mt-auto text-right">
          <p className="text-[#ea384c] font-bold font-tajawal text-lg flex items-center justify-end">
            {getPrice(title)} 
            <img 
              src="/lovable-uploads/e7d609a9-45d2-4f8c-9b19-fbd47f2adec3.png" 
              alt="Currency" 
              className="inline-block h-4 w-4 mr-1 ml-1" 
            />
          </p>
        </div>
      </div>
    </motion.div>
  );
};
