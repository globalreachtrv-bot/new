
import { motion } from "framer-motion";
import { Star, Calendar, BedDouble, Coffee, Receipt } from "lucide-react";
import { useContext, useState } from "react";
import { LanguageContext } from "../../App";
import { Button } from "@/components/ui/button";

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
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    console.error("Failed to load hotel image:", title, image);
    setImageError(true);
  };

  const getPrice = (hotelTitle: string): string => {
    // If price is provided directly, use it
    if (price) {
      return price;
    }
    
    // Otherwise use the mapping for existing hotels
    switch (hotelTitle) {
      case "Marriott Royal Aurora Moscow":
      case "فندق ماريوت رويال أورورا موسكو":
        return "8252";
      case "Hyatt Regency Moscow Petrovsky Park":
      case "حياة ريجنسي موسكو بتروفسكي بارك":
        return "7159";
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
      case "Penta Hotel Moscow, Arbat":
      case "فندق بنتا موسكو، أربات":
        return "3210";
      case "Boutique Hotel Arbat":
      case "فندق بوتيك أربات":
        return "3511";
      case "Hotel Prosko Moscow":
      case "فندق بروسكو موسكو":
        return "3264";
      case "Hotel Mercure Arbat Moskva":
      case "فندق ميركيور أربات موسكفا":
        return "4737";
      case "Intermark Residence Hotel & Resort":
      case "فندق ومنتجع إنترمارك ريزيدنس":
        return "6359";
      // Maldives resorts
      case "Hideaway Beach Resort & Spa":
      case "منتجع وسبا هيداوي بيتش":
        return "17300";
      case "Hard Rock Hotel Maldives":
      case "منتجع هارد روك المالديف":
        return "23380";
      case "Velassaru Maldives Resort":
      case "منتجع فيلاسارو المالديف":
        return "19400";
      case "Dusit Thani Maldives Resort":
      case "منتجع دوسيت ثاني المالديف":
        return "16760";
      case "Nooe Maldives Resort":
      case "منتجع Nooe Maldives":
        return "18322";
      case "Joy Island Resort":
      case "منتجع Joy Island":
        return "20000";
      case "Kandima Maldives Resort":
      case "منتجع Kandima Maldives":
        return "20375";
      case "Madifushi Resort":
      case "منتجع Madifushi Resort":
        return "20525";
      default:
        return "3200";
    }
  };

  const handleBookNow = () => {
    if (onBookNow) {
      onBookNow({ 
        title, 
        price: getPrice(title) 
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
      className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300"
      whileHover={{ y: -5 }}
    >
      <div className="h-[200px] overflow-hidden">
        <img
          src={imageError ? "/placeholder.svg" : image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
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
              {isEnglish ? "5 Nights" : "٥ ليالي"}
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

        <div className="mt-auto flex items-center justify-between">
          <p className="text-[#ea384c] font-bold font-tajawal text-lg">
            {getPrice(title)} {isEnglish ? "SAR" : "ريال"}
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
