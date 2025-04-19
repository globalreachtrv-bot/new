
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { PackageItem } from "@/data/packages2/types";
import { motion } from "framer-motion";
import { CalendarDays, Hotel, Users, Car, MapPin, Check, DollarSign, Info } from "lucide-react";

interface PackageCardProps {
  package: PackageItem;
  onClick: () => void;
  isSelected?: boolean;
}

export const PackageCard = ({ package: pkg, onClick, isSelected = false }: PackageCardProps) => {
  // Format image path to remove 'public/' prefix if it exists
  const formatImagePath = (path: string) => {
    return path.startsWith('public/') ? path.replace('public/', '/') : path;
  };

  // Determine which icon to use based on description content
  const getIconForDescription = (desc: string) => {
    const lowerDesc = desc.toLowerCase();
    
    if (lowerDesc.includes("أيام") || lowerDesc.includes("ليالي") || lowerDesc.includes("يوم")) {
      return <CalendarDays className="h-4 w-4 text-[#33C3F0] flex-shrink-0" />;
    } else if (lowerDesc.includes("فندق") || lowerDesc.includes("حياة") || lowerDesc.includes("ريجنس")) {
      return <Hotel className="h-4 w-4 text-[#33C3F0] flex-shrink-0" />;
    } else if (lowerDesc.includes("إفطار") || lowerDesc.includes("شخص")) {
      return <Users className="h-4 w-4 text-[#33C3F0] flex-shrink-0" />;
    } else if (lowerDesc.includes("سيارة") || lowerDesc.includes("استقبال") || lowerDesc.includes("توصيل") || lowerDesc.includes("المطار")) {
      return <Car className="h-4 w-4 text-[#33C3F0] flex-shrink-0" />;
    } else if (lowerDesc.includes("ضريبة")) {
      return <DollarSign className="h-4 w-4 text-[#33C3F0] flex-shrink-0" />;
    } else if (pkg.destinations && pkg.destinations.some(dest => lowerDesc.includes(dest.toLowerCase()))) {
      return <MapPin className="h-4 w-4 text-[#33C3F0] flex-shrink-0" />;
    } else {
      return <Check className="h-4 w-4 text-[#33C3F0] flex-shrink-0" />;
    }
  };

  return (
    <Card 
      className={`w-full h-full flex flex-col overflow-hidden ${
        isSelected 
          ? 'ring-2 ring-[#33C3F0] bg-white/10' 
          : 'bg-white/5'
      } backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-300 cursor-pointer`}
      onClick={onClick}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={formatImagePath(pkg.image)} 
          alt={pkg.title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
          onError={(e) => {
            // Fallback for broken images
            (e.target as HTMLImageElement).src = "/placeholder.svg";
          }}
        />
        <div className="absolute top-2 right-2 bg-[#33C3F0]/80 backdrop-blur-sm text-white text-xs font-medium py-1 px-3 rounded-full">
          {pkg.duration}
        </div>
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-3">
          <h3 className="text-xl font-bold text-white font-tajawal line-clamp-1">{pkg.title}</h3>
          <div className="flex flex-wrap gap-1 mt-1">
            {pkg.destinations && pkg.destinations.map((dest, i) => (
              <span key={i} className="text-xs bg-white/20 rounded-full px-2 py-0.5 flex items-center gap-1">
                <MapPin className="h-2.5 w-2.5" /> {dest}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <CardHeader className="p-3 pb-0">
        <div className="flex items-center gap-1.5 text-[#33C3F0]">
          <Info className="h-4 w-4" />
          <h4 className="text-sm font-medium">تفاصيل الباقة</h4>
        </div>
      </CardHeader>
      
      <CardContent className="p-3 flex-grow space-y-2">
        <ul className="space-y-1.5">
          {Array.isArray(pkg.description) && pkg.description.map((desc, index) => (
            <li key={index} className="flex items-start gap-1.5 text-xs text-gray-300">
              {getIconForDescription(desc)}
              <span className="flex-1">{desc}</span>
            </li>
          ))}
        </ul>
        
        {Array.isArray(pkg.highlights) && pkg.highlights.length > 0 && (
          <div className="pt-2 mt-1 border-t border-white/10">
            <h5 className="text-xs font-medium mb-1.5 flex items-center gap-1 text-[#33C3F0]">
              <Check className="h-3.5 w-3.5" /> أبرز المعالم
            </h5>
            <div className="flex flex-wrap gap-1.5">
              {pkg.highlights.map((highlight, i) => (
                <span key={i} className="text-[10px] bg-[#33C3F0]/10 rounded-full px-2 py-0.5 text-gray-300">
                  {highlight}
                </span>
              ))}
            </div>
          </div>
        )}
      </CardContent>
      
      <CardFooter className="p-3 border-t border-white/10 flex justify-between items-center mt-auto">
        <div className="text-lg font-bold text-[#33C3F0]">
          {pkg.price}
        </div>
        
        <Button 
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className={`${
            isSelected 
              ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700' 
              : 'bg-gradient-to-r from-[#33C3F0] to-[#33C3F0]/70 hover:from-[#33C3F0]/90 hover:to-[#33C3F0]'
          } text-white border-0 transition-all`}
        >
          {isSelected ? 'تم الاختيار' : 'احجز الآن'}
        </Button>
      </CardFooter>
    </Card>
  );
};
