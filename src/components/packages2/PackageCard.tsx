
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { PackageItem } from "@/data/packages2/types";
import { motion } from "framer-motion";
import { CalendarDays, Hotel, Users, Car, MapPin, Check, DollarSign, Info } from "lucide-react";

interface PackageCardProps {
  package: PackageItem;
  onClick: () => void;
  isSelected?: boolean;
  isHighlighted?: boolean;
}

export const PackageCard = ({ 
  package: pkg, 
  onClick, 
  isSelected = false,
  isHighlighted = false 
}: PackageCardProps) => {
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
    <motion.div
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      className="h-full"
    >
      <Card className={`h-full flex flex-col overflow-hidden ${
        isHighlighted 
          ? 'bg-yellow-900/20 border-yellow-400/50 shadow-lg shadow-yellow-500/20' 
          : isSelected 
            ? 'bg-white/20 ring-2 ring-[#33C3F0]' 
            : 'bg-white/10'
        } backdrop-blur-sm border-white/20 text-white hover:bg-white/15 transition duration-300`}>
        <div className="relative h-48 overflow-hidden">
          <img 
            src={formatImagePath(pkg.image)} 
            alt={pkg.title} 
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
          />
          {pkg.duration && (
            <div className="absolute top-3 right-3 bg-[#33C3F0]/80 backdrop-blur-sm text-white text-xs font-medium py-1 px-3 rounded-full">
              {pkg.duration}
            </div>
          )}
          
          {/* إظهار شارة "منتج مميز" للباقة المبرزة */}
          {isHighlighted && (
            <div className="absolute top-3 left-3 bg-gradient-to-r from-yellow-500 to-amber-500 text-white text-xs font-bold py-1 px-3 rounded-full flex items-center">
              <span className="animate-pulse mr-1">★</span> منتج مميز
            </div>
          )}
          
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
            <h3 className={`text-xl font-bold font-tajawal ${isHighlighted ? 'text-yellow-300' : 'text-white'}`}>{pkg.title}</h3>
            {pkg.destinations && pkg.destinations.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-1">
                {pkg.destinations.map((dest, i) => (
                  <span key={i} className={`text-xs ${isHighlighted ? 'bg-yellow-600/30' : 'bg-white/20'} backdrop-blur-sm rounded-full px-2 py-0.5 text-white/90 flex items-center gap-1`}>
                    <MapPin className="h-3 w-3" /> {dest}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <CardHeader className="p-4 pb-2">
          <div className="flex items-center gap-2">
            <Info className={`h-4 w-4 ${isHighlighted ? 'text-yellow-400' : 'text-[#33C3F0]'}`} />
            <h4 className="text-lg font-semibold font-tajawal">تفاصيل الباقة</h4>
          </div>
        </CardHeader>
        
        <CardContent className="p-4 pt-0 flex-grow space-y-3">
          <ul className="space-y-2">
            {pkg.description && pkg.description.map((desc, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-gray-200">
                {getIconForDescription(desc)}
                <span>{desc}</span>
              </li>
            ))}
          </ul>
          
          {pkg.highlights && pkg.highlights.length > 0 && (
            <div className="pt-3 mt-3 border-t border-white/10">
              <h5 className="text-sm font-medium mb-2 flex items-center gap-1">
                <Check className={`h-4 w-4 ${isHighlighted ? 'text-yellow-400' : 'text-[#33C3F0]'}`} /> أبرز المعالم
              </h5>
              <div className="flex flex-wrap gap-2">
                {pkg.highlights.map((highlight, i) => (
                  <span key={i} className={`text-xs ${isHighlighted ? 'bg-yellow-600/30' : 'bg-[#33C3F0]/20'} rounded-full px-2 py-0.5`}>
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          )}
        </CardContent>
        
        <CardFooter className="p-4 border-t border-white/10 flex justify-between items-center mt-auto">
          <div className={`text-xl font-bold ${isHighlighted ? 'text-yellow-400' : 'text-[#33C3F0]'}`}>
            {pkg.price}
          </div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              onClick={onClick}
              className={`
                ${isSelected 
                  ? 'bg-gradient-to-r from-green-500 to-green-600' 
                  : isHighlighted 
                    ? 'bg-gradient-to-r from-yellow-500 to-amber-500' 
                    : 'bg-gradient-to-r from-[#33C3F0] to-[#33C3F0]/70'
                } hover:from-[#33C3F0]/90 hover:to-[#33C3F0]/60 text-white border-none font-tajawal
              `}
            >
              {isSelected ? "تم الاختيار" : "احجز الآن"}
            </Button>
          </motion.div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};
