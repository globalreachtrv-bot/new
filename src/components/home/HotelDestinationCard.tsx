
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

interface HotelDestinationCardProps {
  destination: string;
  image: string;
  hotelCount: string;
  onClick: () => void;
}

export const HotelDestinationCard = ({
  destination,
  image,
  hotelCount,
  onClick
}: HotelDestinationCardProps) => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <motion.div 
      whileHover={{
        y: -5,
        transition: { duration: 0.2 }
      }} 
      className="h-full"
    >
      <Card 
        className="overflow-hidden h-full flex flex-col bg-white/5 border-white/20 backdrop-blur-sm cursor-pointer hover:bg-white/10 transition-all duration-300 relative" 
        onClick={onClick}
      >
        <div className="h-[180px] overflow-hidden relative">
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            transition={{ duration: 0.5 }} 
            className="h-full"
          >
            <img 
              src={image} 
              alt={destination} 
              className="w-full h-full object-cover" 
              onError={(e) => {
                e.currentTarget.src = "/placeholder.svg";
              }}
            />
          </motion.div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <div className="absolute bottom-0 w-full p-3">
            <h3 className="text-white font-bold text-lg font-tajawal line-clamp-1">
              {destination}
            </h3>
            
            <div className="flex items-center gap-1 text-white/80 mt-1">
              <MapPin size={14} />
              <span className="text-sm">{hotelCount}</span>
            </div>
          </div>
        </div>
        
        <CardContent className="p-4 pt-4 flex-grow">
          {/* Empty content area */}
        </CardContent>
        
        <CardFooter className="p-4 flex justify-center items-center mt-auto">
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
            className="w-full"
          >
            <Button 
              size="sm" 
              className="bg-gradient-to-r from-[#33C3F0]/80 to-[#33C3F0]/60 hover:from-[#33C3F0] hover:to-[#33C3F0]/80 text-white border-none font-tajawal w-full"
              onClick={(e) => {
                e.stopPropagation(); // Prevent double firing with card click
                onClick();
              }}
            >
              {isEnglish ? "Explore Hotels" : "استكشف الفنادق"}
            </Button>
          </motion.div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};
