
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { MapPin, Star, Gift, Calendar } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";

interface DealCardProps {
  title: string;
  description: string;
  price: string;
  bookNowText: string;
  image: string;
  index: number;
  onClick: () => void;
  onBookNow?: (deal: { title: string; price: string }) => void;
  showCornerLabel?: boolean;
  showSaleLabel?: boolean;
}

export const DealCard = ({
  title,
  description,
  price,
  bookNowText,
  image,
  index,
  onClick,
  onBookNow,
  showCornerLabel = false,
  showSaleLabel = false
}: DealCardProps) => {
  const { isEnglish } = useContext(LanguageContext);

  const handleBookNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (onBookNow) {
      const cleanPrice = price
        .replace('Starting from ', '')
        .replace('ابتداء من ', '')
        .replace('SAR', '')
        .replace('ريال', '')
        .trim();
        
      onBookNow({ title, price: cleanPrice });
    }

    // Scroll to booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Extract days from description if possible
  const extractDays = () => {
    const daysRegex = /(\d+)\s+(days|day|أيام|يوم)/i;
    const match = description.match(daysRegex);
    return match ? match[1] : null;
  };

  const days = extractDays();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="h-full"
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <Card 
        className="overflow-hidden h-full flex flex-col bg-white/90 backdrop-blur-sm cursor-pointer hover:shadow-xl transition-shadow duration-300 border border-gray-100 relative"
        onClick={onClick}
      >
        <div className="h-[200px] overflow-hidden relative">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full py-1 px-3 flex items-center gap-1">
            <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
            <span className="text-xs font-semibold text-gray-800 font-tajawal">{isEnglish ? "Featured" : "مميز"}</span>
          </div>
          
          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-full py-1 px-3 flex items-center gap-1">
            <MapPin className="h-3 w-3 text-accent" />
            <span className="text-xs font-medium text-gray-800 font-tajawal">
              {isEnglish ? title.split(' ')[0] : title.split(' ')[0]}
            </span>
          </div>
          
          {days && (
            <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm rounded-full py-1 px-3 flex items-center gap-1">
              <Calendar className="h-3 w-3 text-primary" />
              <span className="text-xs font-medium text-gray-800 font-tajawal">
                {isEnglish ? `${days} Days` : `${days} أيام`}
              </span>
            </div>
          )}
        </div>
        
        {showCornerLabel && (
          <div className="absolute top-5 left-0">
            <div className="relative h-8">
              <div className="absolute h-full bg-gradient-to-r from-red-600 to-red-500 pl-4 pr-6 flex items-center justify-center shadow-lg z-10">
                <span className="text-white font-bold text-sm whitespace-nowrap">
                  {isEnglish ? "In April" : "في أبريل"}
                </span>
              </div>
              <div className="absolute top-0 right-0 h-0 w-0 border-t-[16px] border-b-[16px] border-l-0 border-r-[12px] border-t-transparent border-b-transparent border-r-red-500"></div>
              <div className="absolute left-0 -bottom-1 h-2 w-2 bg-red-800 rounded-br-sm"></div>
            </div>
          </div>
        )}
        
        {showSaleLabel && (
          <div className="absolute top-0 left-0 w-28 h-28 overflow-hidden">
            <div className="absolute top-0 left-0 w-[150%] h-[26px] bg-[#ea384c] -rotate-45 origin-top-left transform translate-x-[-22%] translate-y-[55%] shadow-md z-20 flex items-center justify-center">
              <span className="text-white font-bold text-xs tracking-wider rotate-45">
                {isEnglish ? "SALE" : "تخفيض"}
              </span>
            </div>
          </div>
        )}
        
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-lg tracking-tight font-tajawal line-clamp-1">{title}</CardTitle>
        </CardHeader>
        
        <CardContent className="p-4 pt-0 pb-2 flex-grow">
          <p 
            className="text-sm text-gray-600 font-tajawal line-clamp-3"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        </CardContent>
        
        <CardFooter className="p-4 pt-2 mt-auto border-t border-gray-100">
          <div className="w-full flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Gift className="h-4 w-4 text-accent" />
              <p className="font-tajawal font-bold text-accent">
                {price}
              </p>
            </div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBookNow}
            >
              <Button 
                size="sm" 
                className="font-tajawal bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent hover:from-purple-600 hover:to-pink-600 hover:text-white"
              >
                {bookNowText}
              </Button>
            </motion.div>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};
