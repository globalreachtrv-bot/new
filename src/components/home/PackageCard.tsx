
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";

interface Package {
  title: string;
  description: string;
  price?: string;
  image: string;
}

interface PackageCardProps {
  package: Package;
  buttonText: string;
  onClick: () => void;
  showCornerLabel?: boolean;
  showSaleLabel?: boolean;
}

export const PackageCard = ({
  package: pkg,
  buttonText,
  onClick,
  showCornerLabel = false,
  showSaleLabel = false
}: PackageCardProps) => {
  const { isEnglish } = useContext(LanguageContext);
  
  // Parse description by new lines to support bullet points
  const descriptionLines = pkg.description.split('\n');
  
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
        <div className="h-[180px] overflow-hidden">
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            transition={{ duration: 0.5 }} 
            className="h-full"
          >
            <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
          </motion.div>
        </div>
        
        {showCornerLabel && (
          <div className="absolute top-5 left-0">
            <div className="relative h-8">
              <div className="absolute h-full bg-gradient-to-r from-red-600 to-red-500 pl-4 pr-6 flex items-center justify-center shadow-lg z-10">
                <span className="text-white font-bold text-sm whitespace-nowrap">
                  {isEnglish ? "In April" : "في أبريل"}
                </span>
              </div>
              <div className="absolute top-0 right-0 h-0 w-0 border-t-[16px] border-b-[16px] border-l-0 border-r-[12px] border-t-transparent border-b-transparent border-r-red-500"></div>
              <div className="absolute left-0 -bottom-1 h-2 w-2 bg-red-800 rounded-br-sm"></div>
            </div>
          </div>
        )}
        
        {showSaleLabel && (
          <div className="absolute top-0 left-0 w-28 h-28 overflow-hidden">
            <div className="absolute top-0 left-0 w-[150%] h-[26px] bg-[#ea384c] -rotate-45 origin-top-left transform translate-x-[-22%] translate-y-[55%] shadow-md z-20 flex items-center justify-center">
              <span className="text-white font-bold text-xs tracking-wider rotate-45">
                {isEnglish ? "SALE" : "تخفيض"}
              </span>
            </div>
          </div>
        )}
        
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-white text-lg font-tajawal tracking-tight line-clamp-1">
            {pkg.title}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="p-4 pt-0 pb-2 flex-grow">
          <ul className="text-gray-300 text-sm space-y-1.5 min-h-[120px] font-tajawal">
            {descriptionLines.map((line, index) => (
              <li key={index} className="flex items-start gap-1.5">
                <span className="text-[#33C3F0] font-bold">•</span>
                <span>{line.trim()}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        
        <CardFooter className="p-4 flex justify-between items-center mt-auto">
          {pkg.price && (
            <p className="text-white font-tajawal font-bold">
              {pkg.price}
            </p>
          )}
          
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              size="sm" 
              className="bg-gradient-to-r from-[#33C3F0]/80 to-[#33C3F0]/60 hover:from-[#33C3F0] hover:to-[#33C3F0]/80 text-white border-none font-tajawal"
            >
              {buttonText}
            </Button>
          </motion.div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};
