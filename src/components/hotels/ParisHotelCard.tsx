
import { motion } from "framer-motion";
import { Star, Calendar, BedDouble, Coffee, Receipt } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../../App";

interface ParisHotelCardProps {
  title: string;
  stars: number;
  description: string;
  images: string[];
  index: number;
}

export const ParisHotelCard = ({ 
  title, 
  stars, 
  description, 
  images, 
  index 
}: ParisHotelCardProps) => {
  const { isEnglish } = useContext(LanguageContext);

  // قائمة الأسعار للفنادق
  const hotelPrices: { [key: string]: number } = {
    "Warwick Paris Hotel": 4953,
    "فندق وارويك باريس": 4953,
    "Grand Hotel Champs-Élysées Paris": 4414,
    "جراند أوتيل شانز إليزيه باريس": 4414,
    "Maison Albar Hotels Le Champs-Élysées": 5266,
    "ميزون ألبار أوتيلز لو شانز إليزيه": 5266,
    "Sofitel Paris Baltimore Tour Eiffel": 6625,
    "سوفيتيل باريس بالتيمور تور إيفل": 6625,
    "Hotel Royal Saint Michel": 4473,
    "فندق رويال سانت ميشيل": 4473,
    "Hotel Dame des Arts": 7229,
    "فندق دام ديس آرتس": 7229,
    "Hotel Elysee Secret": 5378,
    "فندق إيليزي سيكريت": 5378,
    "NH Paris Champs-Élysées Hotel": 5119,
    "فندق إن إتش باريس شانز إليزيه": 5119
  };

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
      <div className="p-4 flex flex-col flex-grow">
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
              {isEnglish ? "Breakfast Included" : "شامل الإفطار"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Receipt className="w-3 h-3" />
            <span className="text-xs font-tajawal">
              {isEnglish ? "Tax Included" : "شامل الضريبة"}
            </span>
          </div>
        </div>

        <div className="mt-auto pt-2 border-t">
          <p className="text-[#ea384c] font-bold font-tajawal text-lg text-center">
            {hotelPrices[title]} {isEnglish ? "SAR" : "ريال"}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
