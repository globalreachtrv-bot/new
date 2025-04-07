
import { Star, Car, Hotel, Coffee, Train } from "lucide-react";
import { BookNowButton } from "@/components/moscow/BookNowButton";
import { useContext } from "react";
import { LanguageContext } from "../../App";

interface HotelCardProps {
  title: string;
  stars: number;
  description: string;
  images: string[];
  index: number;
  onBookNow?: () => void;
}

export const HotelCard = ({ 
  title,
  stars,
  description,
  images,
  index,
  onBookNow
}: HotelCardProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const paragraphs = description.split('\n');
  
  // Function to get the appropriate icon for each line
  const getIconForLine = (line: string) => {
    if (line.includes("استقبال") || line.includes("توصيل") || line.includes("سياره من المطار")) {
      return <Car className="w-4 h-4 text-blue-500" />;
    } else if (line.includes("فندق") || line.includes("Aqua Villa") || line.includes("Villa") || line.includes("غرفه") || line.includes("فيلا")) {
      return <Hotel className="w-4 h-4 text-blue-500" />;
    } else if (line.includes("افطار") || line.includes("وجبات") || line.includes("شامل كل شي")) {
      return <Coffee className="w-4 h-4 text-blue-500" />;
    } else if (line.includes("قطار")) {
      return <Train className="w-4 h-4 text-blue-500" />;
    }
    return null;
  };
  
  // Improved function to check if a text contains price information
  const isPriceLine = (text: string): boolean => {
    // Check for common patterns in price lines
    return (
      text.includes("ريال") || 
      text.includes("SAR") || 
      text.includes("$") ||
      text.includes("السعر") ||
      /\d+[.,]?\d*\s*(ريال|SAR|\$|riyal)/.test(text.toLowerCase())
    );
  };
  
  // Function to check if the text is a destination/location line or special feature
  const isDestinationLine = (text: string): boolean => {
    // Check if the text matches patterns like "city1 - city2 - city3"
    return (
      /[\u0600-\u06FF\s]+-[\u0600-\u06FF\s]+-[\u0600-\u06FF\s]+/.test(text) || // Arabic cities with dashes
      text.includes("شمال ايطاليا") ||
      text.includes("ايطاليا و سويسرا") ||
      /كومو -.*/.test(text) ||
      text.includes("ايطاليا") ||
      // Check for patterns with cities connected by dashes
      /كومو - وينجن - انترلاكن - ميلانو/.test(text) ||
      // Check for underwater/overwater features
      text.includes("تحت اماء + فوق الماء") ||
      text.includes("Underwater & overwater room") ||
      text.includes("ماربيا") // Special case for Marbella in Arabic
    );
  };
  
  // Function to check if the text contains important VIP information
  const isVipFeature = (text: string): boolean => {
    return (
      text.includes("تحت اماء + فوق الماء") ||
      text.includes("Underwater & overwater room") ||
      text.includes("Aqua Villa") ||
      text.includes("VIP") ||
      text.includes("فيلاا مائية") // Special case for VIP water villas in Arabic
    );
  };
  
  // Extract price from description
  const extractPrice = (): string | null => {
    const priceRegex = /(\d[\d,]+)\s*ريال/;
    for (const paragraph of paragraphs) {
      const match = paragraph.match(priceRegex);
      if (match) {
        return match[0];
      }
    }
    return null;
  };
  
  const handleBookNow = () => {
    // If there's an onBookNow prop, use it
    if (onBookNow) {
      onBookNow();
    } else {
      // Default behavior to scroll to booking form
      const bookingForm = document.querySelector("#booking-form");
      if (bookingForm) {
        bookingForm.scrollIntoView({ behavior: "smooth" });
      }
    }
  };
  
  // Filter out price lines from the description for the main content display
  const contentParagraphs = paragraphs.filter(p => !isPriceLine(p));
  const priceDisplay = extractPrice();
  
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col h-full">
      <div className="relative h-48">
        <img 
          src={images[0]} 
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-4 flex-grow">
        <div className="flex items-center mb-3">
          <h3 className="text-lg font-semibold font-tajawal">{title}</h3>
          <div className="flex mr-2">
            {[...Array(stars)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>
        
        <div className="space-y-2 text-sm text-gray-700 font-tajawal">
          {contentParagraphs.map((paragraph, i) => {
            const icon = getIconForLine(paragraph);
            if (paragraph.trim() === "") return null;
            
            // Check if this is a destination line or VIP feature
            const isDestination = isDestinationLine(paragraph);
            const isVip = isVipFeature(paragraph);
            
            return (
              <div key={i} className="flex items-center gap-2">
                {icon && <span className="flex-shrink-0">{icon}</span>}
                {isDestination ? (
                  <p className="text-red-600 font-bold text-base">{paragraph}</p>
                ) : isVip ? (
                  <p className="text-purple-600 font-bold text-base">{paragraph}</p>
                ) : (
                  <p>{paragraph}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="border-t border-gray-200 mt-auto">
        <div className="px-4 py-3 flex items-center justify-between bg-gray-50">
          {priceDisplay && (
            <p className="text-red-600 font-bold text-xl font-tajawal">{priceDisplay}</p>
          )}
          <BookNowButton onClick={handleBookNow} />
        </div>
      </div>
    </div>
  );
};
