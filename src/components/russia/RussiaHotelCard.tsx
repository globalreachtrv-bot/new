
import { useState } from "react";
import { Car, Hotel, Coffee, Train } from "lucide-react";
import { BookNowButton } from "@/components/moscow/BookNowButton";

interface RussiaHotelCardProps {
  hotel: {
    title: string;
    stars: number;
    description: string;
    price: string;
    images: string[];
  };
  index: number;
  isEnglish: boolean;
  onBookNow: (hotel: any) => void;
}

export const RussiaHotelCard = ({ hotel, index, isEnglish, onBookNow }: RussiaHotelCardProps) => {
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

  const handleBookNow = () => {
    onBookNow(hotel);
  };

  const renderStars = () => {
    return Array(hotel.stars).fill(0).map((_, i) => (
      <span key={i} className="text-yellow-400">★</span>
    ));
  };

  // Split description into lines and filter out empty lines
  const descriptionLines = hotel.description.split('\n').filter(line => line.trim() !== '');

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden h-full flex flex-col">
      <div className="relative h-48">
        <img 
          src={hotel.images[0]} 
          alt={hotel.title}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-4 flex-grow">
        <div className="flex items-center gap-2 mb-3">
          <h3 className="text-lg font-semibold font-tajawal">{hotel.title}</h3>
          <div className="flex">{renderStars()}</div>
        </div>
        
        <div className="space-y-2 text-sm text-gray-700 font-tajawal">
          {descriptionLines.map((line, i) => {
            // Check if this line contains the price
            const isPrice = line.includes('ريال') || line.includes('SAR');
            // Get the appropriate icon for this line
            const icon = getIconForLine(line);
            
            // Check if this is a destination line
            const isDestination = i === 0 && (line.includes('موسكو') || line.includes('Moscow'));
            
            return (
              <div key={i} className="flex items-start gap-2">
                {icon && <span className="flex-shrink-0 mt-0.5">{icon}</span>}
                {isDestination ? (
                  <p className="text-blue-600 font-semibold">{line}</p>
                ) : isPrice ? (
                  <p className="text-red-600 font-bold text-lg">{line}</p>
                ) : (
                  <p>{line}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="px-4 pb-4 mt-auto">
        <button 
          onClick={handleBookNow}
          className="w-full bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition-colors font-tajawal"
        >
          {isEnglish ? "Book Now" : "احجز الآن"}
        </button>
      </div>
    </div>
  );
};
