
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { Car, Hotel, Coffee, Train } from "lucide-react";

interface HotelCardProps {
  title: string;
  description: string;
  images: string[];
  onBookNow: () => void;
}

export function RussiaHotelCard({ title, description, images, onBookNow }: HotelCardProps) {
  const { isEnglish } = useContext(LanguageContext);

  // Helper function to determine which icon to show for each line
  const getIconForLine = (line: string) => {
    if (line.includes("استقبال") || line.includes("توصيل") || line.includes("Airport pickup")) {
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

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden h-full flex flex-col">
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
        </div>
        
        <div className="space-y-2 text-sm text-gray-700 font-tajawal">
          {description.split('\n').map((paragraph, i) => {
            if (paragraph.trim() === "") return null;
            
            // Check if this is the price line
            const isPrice = paragraph.includes('ريال') || paragraph.includes('SAR');
            // Get the appropriate icon for this line
            const icon = getIconForLine(paragraph);
            
            return (
              <div key={i} className="flex items-start gap-2">
                {icon && <span className="flex-shrink-0 mt-0.5">{icon}</span>}
                {isPrice ? (
                  <p className="text-red-600 font-bold text-lg">{paragraph}</p>
                ) : (
                  <p>{paragraph}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="px-4 pb-4 mt-auto">
        <button 
          onClick={onBookNow}
          className="w-full bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition-colors font-tajawal"
        >
          {isEnglish ? "Book Now" : "احجز الآن"}
        </button>
      </div>
    </div>
  );
}
