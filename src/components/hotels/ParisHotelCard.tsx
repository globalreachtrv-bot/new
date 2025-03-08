
import { motion } from "framer-motion";
import { Star, Calendar, BedDouble, Coffee, Receipt } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { Button } from "@/components/ui/button";

interface ParisHotelCardProps {
  title: string;
  stars: number;
  description: string;
  images: string[];
  index: number;
  onBookNow?: (hotel: { title: string; price: string }) => void;
}

export const ParisHotelCard = ({ 
  title, 
  stars, 
  description, 
  images, 
  index,
  onBookNow
}: ParisHotelCardProps) => {
  const { isEnglish } = useContext(LanguageContext);

  // List of hotel prices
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

  const handleBookNow = () => {
    if (onBookNow) {
      onBookNow({ 
        title: title, 
        price: hotelPrices[title].toString() 
      });
    }
    
    // Scroll to booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-300 h-[400px]"
      whileHover={{ y: -5 }}
    >
      <div className="h-[150px] overflow-hidden flex-shrink-0 relative group">
        <img 
          src={images[0]}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-2 left-2 bg-white/80 backdrop-blur-sm rounded-full py-1 px-2 flex items-center">
          {[...Array(stars)].map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow"> 
        <div className="flex flex-wrap items-center gap-1 mb-2">
          <h2 className="text-base font-tajawal font-bold text-primary">
            {title}
          </h2>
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

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
          <p className="text-accent font-bold font-tajawal text-lg">
            {hotelPrices[title]} {isEnglish ? "SAR" : "ريال"}
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              onClick={handleBookNow}
              variant="outline" 
              size="sm" 
              className="font-tajawal bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent hover:from-purple-600 hover:to-pink-600 hover:text-white"
            >
              {isEnglish ? "Book Now" : "احجز الآن"}
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
