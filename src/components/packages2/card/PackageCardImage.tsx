
import { PackageItem } from "@/data/packages2/types";
import { MapPin } from "lucide-react";

export const PackageCardImage = ({ package: pkg, isHighlighted }: PackageCardImageProps) => {
  return (
    <div className="relative h-52 overflow-hidden">
      <img 
        src={pkg.image} 
        alt={pkg.title} 
        className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
      />
      
      {/* Duration tag */}
      {pkg.duration && (
        <div className="absolute top-3 right-3 bg-[#33C3F0] text-white text-sm font-medium py-1 px-3 rounded-full shadow-md">
          {pkg.duration}
        </div>
      )}
      
      {/* Featured package badge */}
      {isHighlighted && (
        <div className="absolute top-3 left-3 bg-gradient-to-r from-yellow-500 to-amber-500 text-white text-xs font-bold py-1 px-3 rounded-full flex items-center shadow-lg">
          <span className="animate-pulse mr-1">★</span> منتج مميز
        </div>
      )}
      
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
        <h3 className={`text-xl font-bold font-tajawal ${isHighlighted ? 'text-yellow-300' : 'text-white'} drop-shadow-md`}>
          {pkg.title}
        </h3>
        {pkg.destinations && pkg.destinations.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-1">
            {pkg.destinations.map((dest, i) => (
              <span key={i} className={`text-xs ${isHighlighted ? 'bg-yellow-600/50' : 'bg-white/30'} backdrop-blur-sm rounded-full px-2 py-0.5 text-white font-medium flex items-center gap-1 shadow-sm`}>
                <MapPin className="h-3 w-3" /> {dest}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

interface PackageCardImageProps {
  package: PackageItem;
  isHighlighted: boolean;
}
