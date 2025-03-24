
import { motion } from "framer-motion";
import { FeaturedHotel } from "@/types/featuredHotel";
import { CairoHotelCard } from "@/components/hotels/CairoHotelCard";
import { useContext } from "react";
import { LanguageContext } from "../../App";

interface FeaturedHotelSectionProps {
  title: string;
  hotels: FeaturedHotel[];
  bookNowText: string;
  onBookNow: (hotel: {
    title: string;
    price: string;
  }) => void;
  startIndex: number;
  filteredHotels?: FeaturedHotel[];
  isFiltering?: boolean;
  location?: string; // Add location prop to identify the city
}
export const FeaturedHotelSection = ({
  title,
  hotels,
  bookNowText,
  onBookNow,
  startIndex,
  filteredHotels,
  isFiltering = false,
  location = "" // Default to empty string
}: FeaturedHotelSectionProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const displayHotels = isFiltering ? filteredHotels || [] : hotels;
  
  // List of featured hotel titles (English versions)
  const featuredHotelsEn = [
    "Tryp by Wyndham Istanbul Sisli",
    "Holmark Hotel & Spa Istanbul",
    "Wyndham Istanbul Old City Hotel",
    "Istanbul Marriott Hotel - Sisli",
    "Radisson Blu - Bosphorus",
    "Novotel Trabzon"
  ];
  
  // List of featured hotel titles (Arabic versions)
  const featuredHotelsAr = [
    "تريب باي ويندام إسطنبول شيشلي",
    "هولمارك هوتيل آند سبا إسطنبول",
    "ويندام إسطنبول أولد سيتي هوتل",
    "فندق ماريوت إسطنبول - شيشلي",
    "راديسون بلو - البوسفور",
    "نوفوتيل طرابزون"
  ];
  
  // Combined list for checking
  const featuredHotels = [...featuredHotelsEn, ...featuredHotelsAr];
  
  const isFeatured = (title: string) => featuredHotels.includes(title);
  
  if (isFiltering && displayHotels.length === 0) {
    return null; // Hide section when filtering and no results
  }
  
  // Set background color based on location
  let bgColorClass = "bg-white";
  if (location === "istanbul") {
    bgColorClass = "bg-gradient-to-r from-blue-50 to-white";
  } else if (location === "bursa") {
    bgColorClass = "bg-gradient-to-r from-green-50 to-white";
  } else if (location === "trabzon") {
    bgColorClass = "bg-gradient-to-r from-teal-50 to-white";
  }
  
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} whileInView={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.5
  }} viewport={{
    once: true
  }} className="mt-16 mb-20">
      
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto p-6 rounded-lg ${bgColorClass}`}>
        {displayHotels.map((hotel, index) => <div key={`${hotel.id}-${index}`} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-48 overflow-hidden relative">
              <img src={hotel.image} alt={hotel.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
              
              {/* Add featured badge for specified hotels */}
              {isFeatured(hotel.title) && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-[#ea384c] to-[#ea384c]/80 text-white px-3 py-1 rounded-bl-lg shadow-md">
                  <span className="font-bold text-sm">
                    {isEnglish ? "Most Popular" : "الأكثر طلباً"}
                  </span>
                </div>
              )}
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold mb-2">{hotel.title}</h3>
              <div className="flex items-center mb-2">
                {Array.from({
              length: hotel.rating
            }, (_, i) => <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>)}
              </div>
              <p className="text-gray-600 mb-4">{hotel.description}</p>
              <div className="mb-4">
                <ul className="space-y-1">
                  {hotel.features.slice(0, 4).map((feature, idx) => <li key={idx} className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>)}
                </ul>
              </div>
              <div className="flex justify-between items-center">
                <div className="font-bold text-lg text-green-700">{hotel.price}</div>
                <button onClick={() => onBookNow({
              title: hotel.title,
              price: hotel.price
            })} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors">
                  {bookNowText}
                </button>
              </div>
            </div>
          </div>)}
      </div>
    </motion.div>;
};
