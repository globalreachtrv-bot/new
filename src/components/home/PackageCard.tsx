
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { LanguageContext } from "../../App";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Hotel, 
  Star, 
  Plane, 
  Coffee, 
  Car, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Compass,
  Building,
  Utensils
} from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

interface Package {
  title: string;
  price?: string;
  description: string;
  image: string;
  link?: string;
}

interface PackageCardProps {
  package: Package;
  onClick?: () => void;
  buttonText: string;
}

export const PackageCard = ({ package: pkg, onClick, buttonText }: PackageCardProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    console.log("Package clicked:", pkg.title);
    console.log("Package link:", pkg.link);
    
    if (pkg.link) {
      console.log("Navigating to:", pkg.link);
      navigate(pkg.link);
    } else if (onClick) {
      onClick();
    }
  };

  const handleImageError = () => {
    console.error("Failed to load image:", pkg.image);
    setImageError(true);
  };

  // Function to get appropriate icon based on text content
  const getDescriptionIcon = (text: string) => {
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes("أيام") || lowerText.includes("مدة") || lowerText.includes("days") || lowerText.includes("ليال")) {
      return <Calendar className="h-4 w-4 text-red-500" />;
    } else if (lowerText.includes("نجوم") || lowerText.includes("star")) {
      return <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />;
    } else if (lowerText.includes("إفطار") || lowerText.includes("breakfast") || lowerText.includes("الافطار")) {
      return <Coffee className="h-4 w-4 text-amber-700" />;
    } else if (lowerText.includes("سيارة") || lowerText.includes("استقبال") || lowerText.includes("توصيل") || lowerText.includes("airport") || lowerText.includes("transfer")) {
      return <Car className="h-4 w-4 text-green-500" />;
    } else if (lowerText.includes("فندق") || lowerText.includes("hotel") || lowerText.includes("منتجع")) {
      return <Hotel className="h-4 w-4 text-purple-500" />;
    } else if (lowerText.includes("سياحية") || lowerText.includes("جولات") || lowerText.includes("tour")) {
      return <MapPin className="h-4 w-4 text-blue-500" />;
    } else if (lowerText.includes("ضريبة") || lowerText.includes("tax")) {
      return <DollarSign className="h-4 w-4 text-blue-500" />;
    } else if (lowerText.includes("مطعم") || lowerText.includes("وجبات") || lowerText.includes("restaurant") || lowerText.includes("meals")) {
      return <Utensils className="h-4 w-4 text-blue-500" />;
    } else if (lowerText.includes("مباني") || lowerText.includes("building")) {
      return <Building className="h-4 w-4 text-blue-500" />;
    } else {
      return <Compass className="h-4 w-4 text-blue-500" />;
    }
  };

  // Function to render description lines with appropriate icons
  const renderDescription = () => {
    const descLines = pkg.description.split('\n');
    
    return descLines.map((line, index) => {
      const icon = getDescriptionIcon(line);
      
      return (
        <motion.div 
          key={index} 
          className="flex items-center gap-2 mb-2 rtl:text-right ltr:text-left"
          initial={{ opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          {icon && (
            <span className={`flex-shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full ${index === 0 ? 'bg-red-500/10' : 'bg-blue-500/10'}`}>
              {icon}
            </span>
          )}
          <span className={`text-gray-600 font-tajawal text-sm font-medium whitespace-normal ${index === 0 ? 'text-red-500 underline font-semibold' : ''}`}>
            {line.replace(/- أيقونة [^:]*/g, '').trim()}
          </span>
        </motion.div>
      );
    });
  };

  const imageVariants = {
    hover: {
      scale: 1.1,
      transition: { duration: 0.5 }
    },
    initial: {
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <Card className="bg-white/90 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col overflow-hidden">
      <div className="h-48 overflow-hidden relative">
        <motion.img 
          variants={imageVariants}
          initial="initial"
          animate={isHovered ? "hover" : "initial"}
          src={imageError ? "/placeholder.svg" : pkg.image} 
          alt={pkg.title}
          className="w-full h-full object-cover transition-transform duration-500"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent hover:opacity-100 transition-opacity duration-300" />
        
        {pkg.price && (
          <div className="absolute bottom-2 right-2 bg-[#ea384c] text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
            {pkg.price}
          </div>
        )}
        
        <div className="absolute top-2 left-2 bg-white/80 backdrop-blur-sm text-[#ea384c] px-2 py-1 rounded-full text-xs font-medium shadow-sm flex items-center gap-1">
          <Plane className="h-3 w-3" />
          <span>{isEnglish ? "Travel Package" : "باقة سفر"}</span>
        </div>
      </div>
      
      <CardHeader className="pb-2 pt-4">
        <h3 className="text-xl font-bold font-tajawal flex items-center gap-2">
          {pkg.title}
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3 w-3 text-yellow-500 fill-yellow-500" />
            ))}
          </div>
        </h3>
      </CardHeader>
      
      <CardContent className="space-y-1 flex-grow">
        {renderDescription()}
      </CardContent>
      
      <CardFooter className="pt-3 mt-auto border-t border-gray-200">
        <Button 
          onClick={handleClick}
          className="w-full font-tajawal bg-[#ea384c] hover:bg-[#ea384c]/90 text-white border-transparent"
        >
          {buttonText}
        </Button>
      </CardFooter>
    </Card>
  );
};
