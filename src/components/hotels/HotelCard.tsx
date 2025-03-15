
import { Star, Car, Hotel, Coffee, Train, DollarSign } from "lucide-react";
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
    if (line.includes("استقبال") || line.includes("توصيل") || line.includes("Airport pickup") || line.includes("سياره من المطار")) {
      return <Car className="w-4 h-4 text-blue-500" />;
    } else if (line.includes("فندق") || line.includes("Hotel")) {
      return <Hotel className="w-4 h-4 text-blue-500" />;
    } else if (line.includes("افطار") || line.includes("Breakfast")) {
      return <Coffee className="w-4 h-4 text-blue-500" />;
    } else if (line.includes("قطار") || line.includes("train")) {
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
      text.includes("price") ||
      /\d+[.,]?\d*\s*(ريال|SAR|\$)/.test(text) ||
      // Match numbers followed by price indicators with optional spaces
      /\d+[.,]?\d*\s*(ريال|SAR|\$|riyal)/.test(text.toLowerCase())
    );
  };
  
  // Function to check if the text is a destination/location line
  const isDestinationLine = (text: string): boolean => {
    // Check if the text matches patterns like "city1 - city2 - city3"
    return (
      /[\u0600-\u06FF\s]+-[\u0600-\u06FF\s]+-[\u0600-\u06FF\s]+/.test(text) || // Arabic cities with dashes
      text.includes("شمال ايطاليا") ||
      text.includes("ايطاليا و سويسرا") ||
      /كومو -.*/.test(text) ||
      /Como -.*/.test(text) ||
      text.includes("ايطاليا") ||
      // Check for patterns with cities connected by dashes
      /كومو - وينجن - انترلاكن - ميلانو/.test(text)
    );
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
  
  // Extract the price from description if it contains one
  const extractPrice = () => {
    for (const paragraph of paragraphs) {
      if (isPriceLine(paragraph)) {
        return paragraph;
      }
    }
    return null;
  };
  
  const priceFromDescription = extractPrice();
  
  // Add price to package 1 if title is "برنامج 1"
  const appendPriceToDescription = () => {
    if (title === "برنامج 1" && !description.includes("12600 ريال")) {
      return [...paragraphs, "12600 ريال"];
    }
    return paragraphs;
  };
  
  const displayParagraphs = appendPriceToDescription();
  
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
          <div className="flex ml-2">
            {[...Array(stars)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>
        
        <div className="space-y-2 text-sm text-gray-700 font-tajawal">
          {displayParagraphs.map((paragraph, i) => {
            const icon = getIconForLine(paragraph);
            if (paragraph.trim() === "") return null;
            
            // Check if this is the price line
            const isPrice = isPriceLine(paragraph);
            // Check if this is a destination line
            const isDestination = isDestinationLine(paragraph);
            
            return (
              <div key={i} className="flex items-center gap-2">
                {icon && <span className="flex-shrink-0">{icon}</span>}
                {isPrice ? (
                  <p className="text-green-600 font-bold text-lg">{paragraph}</p>
                ) : isDestination ? (
                  <p className="text-red-600 font-bold text-base">{paragraph}</p>
                ) : (
                  <p>{paragraph}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Display price prominently if available */}
      {priceFromDescription && (
        <div className="bg-green-50 border-t border-green-200 py-2 px-4">
          <p className="text-green-600 font-bold text-xl text-center">{priceFromDescription}</p>
        </div>
      )}
      
      <div className="px-4 pb-4 mt-auto">
        <BookNowButton onClick={handleBookNow} />
      </div>
    </div>
  );
};
