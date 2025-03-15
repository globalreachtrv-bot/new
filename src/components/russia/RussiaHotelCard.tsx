
import { useState } from "react";
import { Car, Hotel, Coffee, Train, Star } from "lucide-react";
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

  // Function to extract price from description
  const extractPriceFromDesc = (description: string): string | null => {
    const priceLines = description.split('\n').filter(line => 
      line.includes("ريال") || line.includes("SAR")
    );
    return priceLines.length > 0 ? priceLines[0] : null;
  }

  // Function to render stars based on hotel stars count
  const renderStars = (count: number) => {
    const stars = [];
    for (let i = 0; i < count; i++) {
      stars.push(<Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />);
    }
    return stars;
  };

  const handleBookNow = () => {
    onBookNow(hotel);
  };

  // Extract description without price line for main content
  const descriptionWithoutPrice = hotel.description.split('\n').filter(line => 
    !(line.includes("ريال") || line.includes("SAR"))
  ).join('\n');

  // Check if the title is a program number to apply red color
  const isProgramTitle = hotel.title.includes("برنامج") || hotel.title.includes("باكج");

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
        <div className="flex items-center mb-3">
          <h3 className={`text-lg font-semibold font-tajawal ${isProgramTitle ? 'text-red-600' : ''}`}>
            {hotel.title}
          </h3>
          <div className="flex ml-2">
            {renderStars(hotel.stars)}
          </div>
        </div>
        
        <div className="space-y-2 text-sm text-gray-700 font-tajawal">
          {descriptionWithoutPrice.split('\n').map((paragraph, i) => {
            if (paragraph.trim() === "") return null;
            
            // Get the appropriate icon for this line
            const icon = getIconForLine(paragraph);
            
            return (
              <div key={i} className="flex items-start gap-2">
                {icon && <span className="flex-shrink-0 mt-0.5">{icon}</span>}
                <p>{paragraph}</p>
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="px-4 pb-4 mt-auto border-t pt-3">
        <div className="flex justify-between items-center mb-3">
          <p className="text-red-600 font-bold text-lg">{hotel.price}</p>
        </div>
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
